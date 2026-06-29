# API Specification

## Overview

DevForge AI exposes a REST API (FastAPI) with OpenAPI 3.1 documentation auto-generated at `/docs`. WebSocket endpoints support live mock interview timers. Full OpenAPI skeleton: [api/openapi.yaml](../api/openapi.yaml). Endpoint reference: [api/endpoints.md](../api/endpoints.md).

**Base URL:** `https://api.devforge.ai/v1` (production) · `http://localhost:8000/v1` (local)

**Authentication:** Bearer JWT in `Authorization` header. See [09_AUTHENTICATION.md](09_AUTHENTICATION.md).

---

## Conventions

| Convention | Value |
|---|---|
| Content-Type | `application/json` |
| Pagination | `?page=1&limit=20` → `{ data, meta: { total, page, limit } }` |
| Errors | `{ "detail": { "code": "QUIZ_NOT_FOUND", "message": "..." } }` |
| Idempotency | `X-Idempotency-Key` header on POST mutations |
| Rate limits | 100 req/min (auth), 30 req/min (AI endpoints) |

---

## Auth Endpoints

| Method | Path | Description |
|---|---|---|
| POST | `/auth/register` | Create account |
| POST | `/auth/login` | Returns access + refresh tokens |
| POST | `/auth/refresh` | Rotate access token |
| POST | `/auth/logout` | Revoke refresh token |
| GET | `/auth/me` | Current user profile |

---

## Progress & Roadmap

| Method | Path | Description |
|---|---|---|
| GET | `/progress` | Full 30-day tracker state |
| GET | `/progress/day/{n}` | Day bundle: lesson, DSA, capstone, quiz, flashcards |
| PATCH | `/progress/day/{n}` | Mark theory/dsa/capstone complete |
| GET | `/roadmap` | Calendar with topics and TaskForge increments |
| POST | `/roadmap/generate` | Adaptive Week 2+ plan (AI) |

---

## Lessons & Content

| Method | Path | Description |
|---|---|---|
| GET | `/lessons/{day}` | Lesson markdown + objectives + exercises |
| GET | `/lessons/{day}/flashcards` | Generated flashcards for day |
| GET | `/topics` | List 10 curriculum topics |
| GET | `/topics/{slug}/guide` | Topic guide summary |

---

## Quizzes

| Method | Path | Description |
|---|---|---|
| GET | `/quizzes/day/{n}` | Quiz for day *n* (without answers) |
| POST | `/quizzes/day/{n}/submit` | Submit answers; returns score + pass/fail |
| GET | `/quizzes/attempts` | User's attempt history |
| GET | `/quizzes/remediation` | Extra questions for flagged topics |

**Submit request:**
```json
{
  "attempt_id": "550e8400-e29b-41d4-a716-446655440000",
  "answers": [
    { "question_id": "...", "selected": "B" }
  ]
}
```

**Submit response:**
```json
{
  "score": 85.0,
  "passed": true,
  "unlock_next_day": true,
  "remediation_topics": []
}
```

---

## Practice Engines

| Method | Path | Description |
|---|---|---|
| GET | `/dsa/problems` | Filter: `?pattern=arrays&difficulty=easy` |
| GET | `/dsa/problems/{id}` | Problem detail + external link |
| POST | `/dsa/submissions` | Log completion status |
| GET | `/sql/drills` | SQL practice areas by category |
| GET | `/system-design/prompts` | 50 system design prompts |
| GET | `/db-design/prompts` | 50 DB design prompts |

---

## Capstone (TaskForge Tracking)

| Method | Path | Description |
|---|---|---|
| GET | `/capstones/day/{n}` | Capstone spec for day *n* |
| POST | `/capstones/day/{n}/milestones` | Submit commit hash + checklist |
| GET | `/capstones/checklist` | Day 30 production checklist |

---

## AI Endpoints

| Method | Path | Description |
|---|---|---|
| POST | `/ai/mentor` | RAG-grounded Q&A (streamed SSE) |
| POST | `/ai/roadmap` | Generate adaptive week plan |
| POST | `/ai/review` | Code review against rubric |
| POST | `/ai/mock-interview/grade` | Grade mock interview transcript |

Rate-limited separately. Timeout: 30s with graceful degradation.

---

## Flashcards

| Method | Path | Description |
|---|---|---|
| GET | `/flashcards/due` | Cards due for review |
| POST | `/flashcards/{id}/review` | Submit quality rating (0–5) |
| GET | `/flashcards/deck` | Full deck with SM-2 state |
| POST | `/flashcards/sync` | Bulk sync from offline queue |

---

## Analytics & Gamification

| Method | Path | Description |
|---|---|---|
| GET | `/analytics/summary` | Time-on-task, weak patterns |
| GET | `/analytics/heatmap` | DSA pattern weakness grid |
| GET | `/gamification/streak` | Current/longest streak |
| GET | `/gamification/badges` | Earned badges |

---

## System

| Method | Path | Description |
|---|---|---|
| GET | `/health` | Liveness probe |
| GET | `/health/ready` | Readiness (DB + Redis + vector) |

---

## WebSocket

| Path | Purpose |
|---|---|
| `/ws/mock-interview/{session_id}` | Timer sync, prompt delivery for mock interviews |

---

## TaskForge API Reference (Learner Capstone)

Learners implement these in their TaskForge repo by Day 30:

- `POST /auth/register`, `POST /auth/login`
- `GET /projects`, `POST /projects`, `GET /projects/{id}/tree`
- `GET /tasks`, `POST /tasks`, `PATCH /tasks/{id}`, `DELETE /tasks/{id}`
- `GET /tasks/next?n=` — heap-backed scheduler
- `GET /dashboard/stats` — SQL window functions
- `POST /ai/ask` — RAG Q&A
- `POST /ai/triage` — auto-triage agent

See [46_FINAL_CAPSTONE.md](46_FINAL_CAPSTONE.md).

---

## Related Documents

- [Authentication](09_AUTHENTICATION.md)
- [Backend Architecture](12_BACKEND_ARCHITECTURE.md)
- [api/openapi.yaml](../api/openapi.yaml)
