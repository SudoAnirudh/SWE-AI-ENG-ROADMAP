# Authentication & Authorization

## Overview

DevForge AI uses **JWT-based authentication** with short-lived access tokens and rotating refresh tokens. Authorization follows **RBAC** with two roles: `learner` (default) and `admin`. This mirrors the TaskForge Day 19 capstone so learners implement the same patterns twice — once in their project, once understood via platform docs.

See also [34_SECURITY.md](34_SECURITY.md) and [08_API_SPECIFICATION.md](08_API_SPECIFICATION.md).

---

## Auth Flow

### Registration

```
POST /auth/register
{ "email", "password", "display_name", "target_role" }

1. Validate email format, password strength (≥8 chars, mixed case + digit)
2. Hash password with bcrypt (cost factor 12)
3. Insert user, assign role=learner
4. Return tokens (auto-login) or require email verification (future)
```

### Login

```
POST /auth/login
{ "email", "password" }

1. Lookup user by email
2. Verify bcrypt hash (constant-time compare)
3. Issue access token (15 min) + refresh token (7 days)
4. Store hashed refresh token in refresh_tokens table
```

### Token Refresh

```
POST /auth/refresh
{ "refresh_token" }

1. Validate refresh token signature and expiry
2. Check token hash exists in DB (not revoked)
3. Rotate: revoke old, issue new pair
4. Return new access + refresh tokens
```

### Request Authentication

```
Authorization: Bearer <access_token>

Middleware (deps.get_current_user):
1. Decode JWT with python-jose
2. Verify signature, expiry, issuer
3. Load user from DB; reject if deleted_at set
4. Attach user to request context
```

---

## Token Structure

**Access Token Claims:**
```json
{
  "sub": "user-uuid",
  "role": "learner",
  "email": "user@example.com",
  "exp": 1719600000,
  "iat": 1719599100,
  "type": "access"
}
```

**Refresh Token:** Opaque UUID stored hashed in DB; JWT wrapper optional for stateless validation.

| Token | TTL | Storage (Client) |
|---|---|---|
| Access | 15 minutes | Memory (Zustand); never localStorage |
| Refresh | 7 days | HttpOnly secure cookie (preferred) or encrypted storage |

---

## Authorization (RBAC)

| Role | Permissions |
|---|---|
| `learner` | Own progress, lessons, quizzes, flashcards, mentor chat |
| `admin` | All learner permissions + content management, cohort analytics, roadmap override |

**Enforcement:**
- Route-level: `@require_role("admin")` decorator
- Resource-level: `user_id` match on all progress/quiz/flashcard queries
- AI endpoints: rate limit per user_id

---

## Password Security

- **Hashing:** bcrypt with cost factor 12 (or argon2id if configured)
- **Never:** Store plaintext, MD5, SHA256 alone
- **Reset flow (future):** Time-limited signed token via email; single use

---

## OAuth (Future / Optional)

Planned providers: Google, GitHub. Flow:

1. Redirect to provider OAuth consent
2. Callback receives authorization code
3. Exchange for provider tokens; upsert user by email
4. Issue DevForge JWT pair

Not required for MVP; document interface in `auth.py` for extension.

---

## TaskForge Auth Parity

Learners implement in TaskForge (Day 19):

| DevForge | TaskForge |
|---|---|
| JWT access + refresh | Same |
| bcrypt password hash | Same |
| Role: owner vs collaborator on projects | Project-scoped authorization |
| Protected routes middleware | FastAPI `Depends(get_current_user)` |

**Interview question:** "Walk me through what happens when a user logs in, end to end."

Expected answer covers: credential validation → hash compare → JWT issuance → middleware validation on subsequent requests → expiry handling → refresh rotation.

---

## Security Checklist

- [ ] JWT secret from environment variable, rotated periodically
- [ ] Refresh token rotation on every use
- [ ] Rate limit `/auth/login` (5 attempts / 15 min per IP)
- [ ] CORS restricted to PWA origin
- [ ] No sensitive data in JWT payload beyond sub/role
- [ ] Log auth failures without logging passwords

---

## Related Documents

- [Security](34_SECURITY.md)
- [Backend Architecture](12_BACKEND_ARCHITECTURE.md)
- [46_FINAL_CAPSTONE.md](46_FINAL_CAPSTONE.md)
