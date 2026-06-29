# Security

## Overview

DevForge AI follows OWASP Top 10 mitigations, secure auth patterns, and AI-specific guardrails. Security requirements apply to both the platform and the TaskForge capstone learners build.

See [34_SECURITY.md](34_SECURITY.md), [09_AUTHENTICATION.md](09_AUTHENTICATION.md).

---

## OWASP Top 10 Mitigations

| Risk | Mitigation |
|---|---|
| Broken Access Control | RBAC; user_id scoping on all queries |
| Cryptographic Failures | bcrypt passwords; TLS everywhere; secrets in env |
| Injection | Parameterized queries (SQLAlchemy); input validation (Pydantic) |
| Insecure Design | Threat modeling for auth and AI endpoints |
| Security Misconfiguration | Hardened Docker images; no debug in prod |
| Vulnerable Components | Dependabot; pinned dependencies |
| Auth Failures | Rate-limited login; refresh token rotation |
| Data Integrity Failures | Signed JWTs; idempotent mutation keys |
| Logging Failures | Structured logs; no passwords in logs |
| SSRF | Allowlist external URLs in server-side fetches |

---

## Authentication Security

- bcrypt cost factor 12
- JWT short TTL (15 min access)
- Refresh token rotation + revocation list
- Rate limit: 5 login attempts / 15 min / IP
- HttpOnly secure cookie for refresh token

See [09_AUTHENTICATION.md](09_AUTHENTICATION.md).

---

## API Security

- CORS: allow only PWA origin(s)
- Rate limiting: 100 req/min general; 30 req/min AI
- Input validation at every endpoint (Pydantic)
- Output encoding for user-generated content in markdown
- `X-Idempotency-Key` on POST mutations

---

## AI Security

- **Prompt injection:** System prompts instruct to ignore override attempts
- **Data leakage:** Don't send other users' data to LLM
- **PII minimization:** Only display_name in prompts
- **Output filtering:** Block generated code that accesses env/secrets
- **Cost abuse:** Per-user daily token budget

---

## Infrastructure Security

- Secrets via environment variables / AWS Secrets Manager
- IAM least privilege for deployment roles
- S3 buckets private by default
- Security groups: DB accessible only from API subnet
- Container: non-root user, read-only filesystem where possible

---

## TaskForge Security Checklist (Learner)

By Day 30, TaskForge must demonstrate:

- [ ] Passwords hashed (bcrypt/argon2)
- [ ] JWT validated on protected routes
- [ ] Input validation at API boundaries
- [ ] No secrets in git
- [ ] SQL injection prevented (ORM/parameterized)
- [ ] Rate limiting on public API

---

## Incident Response (Future)

1. Detect via monitoring alerts
2. Rotate JWT secret if compromised
3. Revoke all refresh tokens
4. Notify affected users within 72h (GDPR)

---

## Related Documents

- [09_AUTHENTICATION.md](09_AUTHENTICATION.md)
- [36_DEPLOYMENT.md](36_DEPLOYMENT.md)
- [38_MONITORING.md](38_MONITORING.md)
