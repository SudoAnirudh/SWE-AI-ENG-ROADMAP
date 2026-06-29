# System Architecture

## Overview

DevForge AI is a full-stack learning platform comprising a React PWA frontend, FastAPI backend, PostgreSQL primary store, Redis cache/queue, vector database for RAG, and external LLM providers.

---

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         Client Layer                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐ │
│  │  PWA (React) │  │ Service Worker│  │ IndexedDB (offline)  │ │
│  └──────┬───────┘  └──────────────┘  └──────────────────────┘ │
└─────────┼───────────────────────────────────────────────────────┘
          │ HTTPS / WSS
┌─────────▼───────────────────────────────────────────────────────┐
│                      API Gateway / CDN                           │
└─────────┬───────────────────────────────────────────────────────┘
          │
┌─────────▼───────────────────────────────────────────────────────┐
│                     Application Layer                            │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐  │
│  │ Core API    │  │ AI Service  │  │ Background Workers      │  │
│  │ (FastAPI)   │  │ (RAG/Agent) │  │ (notifications, sync)   │  │
│  └──────┬──────┘  └──────┬──────┘  └───────────┬─────────────┘  │
└─────────┼────────────────┼─────────────────────┼─────────────────┘
          │                │                     │
┌─────────▼────────────────▼─────────────────────▼─────────────────┐
│                       Data Layer                                  │
│  ┌──────────┐  ┌──────────┐  ┌────────────┐  ┌───────────────┐ │
│  │ Postgres │  │ Redis    │  │ Vector DB  │  │ Object Store  │ │
│  │ (RDS)    │  │ cache/q  │  │ (pgvector) │  │ (S3)          │ │
│  └──────────┘  └──────────┘  └────────────┘  └───────────────┘ │
└──────────────────────────────────────────────────────────────────┘
          │
┌─────────▼───────────────────────────────────────────────────────┐
│                    External Services                             │
│  LLM Provider (OpenAI/Anthropic) · Email · Push Notifications  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Core Components

### 1. PWA Frontend

- React + TypeScript SPA with service worker
- Offline flashcard deck sync via IndexedDB
- State: Zustand or Redux Toolkit (see `30_STATE_MANAGEMENT.md`)
- Design system: Tailwind + shadcn/ui (see `32_DESIGN_SYSTEM.md`)

### 2. Core API (FastAPI)

- REST endpoints for auth, progress, lessons, quizzes, capstones
- WebSocket channel for live mock interview timers
- JWT middleware; rate limiting on public endpoints
- Repository pattern over SQLAlchemy async

### 3. AI Service

- Isolated from core CRUD (different latency/cost profile)
- RAG pipeline: chunk curriculum + embed + retrieve + generate
- Agent workflows: roadmap generator, mentor, reviewer, triage demo
- Evaluation harness for prompt changes

### 4. Background Workers

- Celery/RQ or asyncio task queue via Redis
- Notification dispatch, embedding re-indexing, analytics aggregation

---

## Data Flow: Daily Lesson Delivery

```
1. User opens Day N dashboard
2. Frontend GET /progress/day/{n}
3. API returns: lesson, DSA list, capstone spec, quiz, flashcards
4. User completes quiz POST /quizzes/{id}/submit
5. If score ≥80%: unlock Day N+1; else flag remediation
6. Capstone progress tracked via POST /capstones/{n}/milestones
```

---

## Data Flow: AI Mentor (RAG)

```
1. User asks question in mentor chat
2. Query embedded; vector search over curriculum chunks + user history
3. Top-k chunks injected into prompt with citation metadata
4. LLM response streamed to client
5. Interaction logged for analytics and future retrieval
```

---

## TaskForge Mirror Architecture

The learner's TaskForge capstone (Days 18–30) intentionally mirrors DevForge's own architecture:

| DevForge Component | TaskForge Equivalent (Learner Builds) |
|---|---|
| Core API | FastAPI TaskForge API v1 |
| Postgres | Task/project schema with migrations |
| Redis cache | Project completion % cache |
| AI Service | RAG "ask your tasks" + triage agent |
| Background worker | Async notification dispatch |
| Docker Compose | Local full-stack dev |
| AWS deployment | EC2 + RDS or ECS |
| CI/CD | GitHub Actions pipeline |

This parallel reinforces system design concepts in both directions.

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS |
| PWA | Workbox, IndexedDB (Dexie.js) |
| Backend | Python 3.12, FastAPI, Pydantic v2 |
| ORM | SQLAlchemy 2.0 async |
| Database | PostgreSQL 16 + pgvector |
| Cache/Queue | Redis 7 |
| AI | OpenAI/Anthropic API, LangChain or LlamaIndex (optional) |
| Auth | JWT (python-jose), bcrypt password hashing |
| Infra | Docker, Kubernetes, AWS (EC2/RDS/S3/Lambda) |
| CI/CD | GitHub Actions |

---

## Cross-Cutting Concerns

| Concern | Approach | Document |
|---|---|---|
| Authentication | JWT access + refresh tokens | `09_AUTHENTICATION.md` |
| Authorization | RBAC (learner, admin) | `09_AUTHENTICATION.md` |
| Security | OWASP top 10, input validation | `34_SECURITY.md` |
| Observability | Structured JSON logs, health checks | `38_MONITORING.md` |
| Performance | Redis cache-aside, CDN for static assets | `39_PERFORMANCE.md` |
| Scalability | Horizontal API replicas, read replicas | `40_SCALABILITY.md` |

---

## Related Documents

- [High-Level Design](04_HIGH_LEVEL_DESIGN.md)
- [Low-Level Design](05_LOW_LEVEL_DESIGN.md)
- [Backend Architecture](12_BACKEND_ARCHITECTURE.md)
- [Frontend Architecture](11_FRONTEND_ARCHITECTURE.md)
- [AI Engine](13_AI_ENGINE.md)
- [PWA Architecture](10_PWA_ARCHITECTURE.md)
