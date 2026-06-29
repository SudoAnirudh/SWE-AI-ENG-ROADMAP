# Backend Architecture

## Overview

DevForge AI backend is a **Python 3.12 FastAPI** application following layered architecture: routes → services → repositories → ORM. An isolated **AI service module** handles LLM calls. **Background workers** process notifications and embedding jobs via Redis queue.

See [05_LOW_LEVEL_DESIGN.md](05_LOW_LEVEL_DESIGN.md), [08_API_SPECIFICATION.md](08_API_SPECIFICATION.md).

---

## Layered Architecture

```
┌─────────────────────────────────────┐
│  API Layer (routes, validation)     │
├─────────────────────────────────────┤
│  Service Layer (business logic)     │
├─────────────────────────────────────┤
│  Repository Layer (data access)     │
├─────────────────────────────────────┤
│  Model Layer (SQLAlchemy ORM)       │
└─────────────────────────────────────┘
         │                    │
         ▼                    ▼
    PostgreSQL              Redis
```

**Rule:** Routes contain no business logic. Services contain no SQL. Repositories contain no HTTP concerns.

---

## Application Bootstrap

```python
# main.py
app = FastAPI(title="DevForge AI", version="1.0.0")

app.add_middleware(CORSMiddleware, ...)
app.add_middleware(RateLimitMiddleware, ...)
app.add_middleware(RequestLoggingMiddleware, ...)

app.include_router(auth_router, prefix="/v1/auth")
app.include_router(progress_router, prefix="/v1/progress")
# ... etc
```

**Lifespan events:**
- Startup: verify DB connection, Redis ping, load embedding model config
- Shutdown: drain worker connections

---

## Dependency Injection

```python
# deps.py
async def get_db() -> AsyncGenerator[AsyncSession, None]: ...
async def get_current_user(token: str = Depends(oauth2_scheme)) -> User: ...
async def get_progress_service(db = Depends(get_db)) -> ProgressService: ...
```

All services receive repositories via constructor injection for testability.

---

## Service Catalog

| Service | Key Methods | Dependencies |
|---|---|---|
| `AuthService` | register, login, refresh, revoke | UserRepository, TokenService |
| `ProgressService` | get_day_bundle, mark_complete, unlock_check | ProgressRepository, QuizService |
| `QuizService` | get_quiz, submit, score | QuizRepository, RemediationService |
| `FlashcardService` | get_due, review, sync | FlashcardRepository |
| `DSAService` | list_problems, log_submission | DSARepository |
| `CapstoneService` | get_spec, record_milestone | CapstoneRepository |
| `NotificationService` | schedule_reminder, send_push | PushSubscriptionRepository, Worker |
| `AnalyticsService` | aggregate_events, heatmap | AnalyticsRepository |

---

## AI Module (Isolated)

Located in `app/ai/` — separate from core CRUD to allow independent scaling and rate limiting.

| Component | Purpose |
|---|---|
| `RAGService` | Embed, retrieve, generate for mentor |
| `RoadmapGenerator` | Adaptive week plans |
| `LessonGenerator` | Supplementary content |
| `ReviewerAgent` | Code review against rubric |
| `EvaluationHarness` | Score AI outputs vs golden set |

See [13_AI_ENGINE.md](13_AI_ENGINE.md), [14_RAG_ARCHITECTURE.md](14_RAG_ARCHITECTURE.md).

**Deployment option:** Same process (MVP) or separate FastAPI instance behind internal load balancer.

---

## Background Workers

**Celery** (or RQ) with Redis broker:

| Task | Trigger | Frequency |
|---|---|---|
| `send_push_notification` | User reminder time | Daily per user |
| `reindex_embeddings` | Lesson content update | On publish |
| `aggregate_analytics` | Cron | Nightly |
| `process_offline_sync_queue` | User reconnect | Event-driven |

Worker Dockerfile separate from API for independent scaling.

---

## Middleware Stack

| Middleware | Order | Purpose |
|---|---|---|
| CORS | 1 | Allow PWA origin |
| Request ID | 2 | Correlation for logs |
| Rate Limit | 3 | Token bucket per IP/user |
| Auth (route-level) | — | JWT validation via Depends |
| Error Handler | Last | Map exceptions to HTTP responses |

---

## Database Access

- **SQLAlchemy 2.0 async** with `asyncpg` driver
- Connection pool: min 5, max 20 per API instance
- Migrations via Alembic
- See [06_DATABASE_DESIGN.md](06_DATABASE_DESIGN.md)

---

## TaskForge Backend Parity

Learners build equivalent backend in TaskForge (Days 18–20):

| DevForge Pattern | TaskForge Implementation |
|---|---|
| FastAPI + Pydantic validation | TaskForge API v1 |
| Repository pattern | Direct SQLAlchemy or same pattern |
| JWT middleware | auth.py |
| Redis cache-aside | cache.py for dashboard stats |
| Background worker | Notification dispatch via queue |

---

## Observability

- Structured JSON logging (structlog)
- Request duration histogram per endpoint
- Health checks: `/health`, `/health/ready`
- See [38_MONITORING.md](38_MONITORING.md)

---

## Related Documents

- [API Specification](08_API_SPECIFICATION.md)
- [Authentication](09_AUTHENTICATION.md)
- [AI Engine](13_AI_ENGINE.md)
- [Deployment](36_DEPLOYMENT.md)
