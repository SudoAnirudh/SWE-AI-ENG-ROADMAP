# High-Level Design (HLD)

## Purpose

This document describes DevForge AI at the system level: major components, boundaries, data flows, and key architectural decisions. For component-level detail see [05_LOW_LEVEL_DESIGN.md](05_LOW_LEVEL_DESIGN.md); for deployment topology see [36_DEPLOYMENT.md](36_DEPLOYMENT.md).

---

## System Context

DevForge AI serves learners preparing for SWE / AI Engineer interviews. The platform delivers a 30-day curriculum, practice engines (DSA, SQL, system design), AI mentoring, and progress tracking. Learners simultaneously build **TaskForge** as their portfolio capstone — a separate codebase that mirrors DevForge's own architecture.

```
┌──────────────┐         HTTPS/WSS          ┌─────────────────────────────┐
│   Learner    │ ◄────────────────────────► │       DevForge AI Platform   │
│  (Browser/   │                            │  PWA · API · AI · Workers    │
│   PWA)       │                            └─────────────────────────────┘
└──────────────┘                                        │
                                                        │ curriculum refs
                                                        ▼
                                              ┌─────────────────┐
                                              │  TaskForge      │
                                              │  (learner repo) │
                                              └─────────────────┘
```

---

## Logical Architecture

```
                         ┌─────────────┐
                         │   CDN /     │
                         │   Static    │
                         └──────┬──────┘
                                │
┌──────────────┐         ┌──────▼───────┐
│ Service      │         │ API Gateway / │
│ Worker (PWA) │◄───────►│ Load Balancer │
└──────────────┘         └──────┬───────┘
                                │
              ┌─────────────────┼─────────────────┐
        ┌─────▼─────┐     ┌─────▼─────┐     ┌─────▼─────┐
        │ Core API  │     │ Core API  │     │ AI Service│
        │ (FastAPI) │     │ (replica) │     │ RAG/Agent │
        └─────┬─────┘     └─────┬─────┘     └─────┬─────┘
              │                 │                  │
        ┌─────▼─────────────────▼────┐      ┌──────▼──────┐
        │  Redis (cache + pub/sub)   │      │ Vector Store│
        └─────┬──────────────────────┘      │ (pgvector)  │
              │                             └─────────────┘
        ┌─────▼──────┐       ┌──────────────┐
        │ PostgreSQL │◄──────│ Background   │
        │   (RDS)    │       │ Workers      │
        └────────────┘       └──────────────┘
```

---

## Component Responsibilities

| Component | Responsibility | Scaling Driver |
|---|---|---|
| **PWA Frontend** | Dashboard, lessons, quizzes, flashcards, mentor chat UI | Static assets via CDN |
| **Core API** | Auth, progress, lessons, quizzes, capstone tracking, analytics | Read-heavy; horizontal replicas |
| **AI Service** | RAG tutor, roadmap/lesson generation, mock interview grading | LLM latency/cost; isolated scaling |
| **Background Workers** | Notifications, embedding re-index, analytics rollups | Queue depth |
| **PostgreSQL** | Users, progress, content metadata, quiz results | Write growth; read replicas |
| **Redis** | Session cache, rate limits, job queue, hot progress data | Memory |
| **Vector DB** | Curriculum + user history embeddings for RAG | Embedding volume |

---

## Key Data Flows

### Daily Lesson Delivery

1. Learner opens Day *N* dashboard.
2. Frontend `GET /progress/day/{n}` — returns lesson, DSA list, capstone spec, quiz, flashcards.
3. Learner completes quiz → `POST /quizzes/{id}/submit`.
4. Score ≥ 80% unlocks Day *N+1*; consecutive failures trigger remediation flag.
5. Capstone milestones tracked via `POST /capstones/{n}/milestones`.

### AI Mentor (RAG)

1. User question embedded.
2. Vector search over curriculum chunks + learner interaction history.
3. Top-*k* chunks injected into prompt with citation metadata.
4. LLM response streamed to client.
5. Interaction logged for analytics and future retrieval.

### Offline Sync (PWA)

1. Service worker caches lesson shell and flashcard deck.
2. Quiz submissions queued in IndexedDB when offline.
3. Background sync replays queue on reconnect.

---

## Architectural Decisions

| Decision | Rationale | Alternatives Considered |
|---|---|---|
| **Postgres + pgvector** | Single DB for relational data and embeddings; simpler ops at MVP scale | Pinecone/Weaviate (adds vendor); separate vector DB |
| **AI Service isolation** | LLM calls are slow/expensive; must not block core CRUD | Monolith (simpler but risky under load) |
| **Redis for cache + queue** | One infra component at intern-project scale | RabbitMQ/Kafka (upgrade path at scale) |
| **PWA over native** | Installable, offline flashcards, single codebase | React Native (overkill for MVP) |
| **JWT auth** | Stateless API scaling; matches TaskForge capstone | Session cookies (fine for monolith) |

---

## TaskForge Parallel

The learner's TaskForge capstone intentionally mirrors this HLD. See [46_FINAL_CAPSTONE.md](46_FINAL_CAPSTONE.md) for the production checklist learners must satisfy by Day 30.

| DevForge | TaskForge (Learner) |
|---|---|
| Core API | FastAPI TaskForge API v1 |
| AI Service | RAG "ask your tasks" + triage agent |
| Redis | Project completion % cache |
| Background worker | Async notification dispatch |

---

## Non-Functional Requirements

| NFR | Target | Document |
|---|---|---|
| API p95 latency (non-AI) | < 200 ms | [39_PERFORMANCE.md](39_PERFORMANCE.md) |
| AI mentor first token | < 2 s | [13_AI_ENGINE.md](13_AI_ENGINE.md) |
| Uptime | 99.5% | [40_SCALABILITY.md](40_SCALABILITY.md) |
| Offline flashcards | Full deck available | [29_OFFLINE_SYNC.md](29_OFFLINE_SYNC.md) |

---

## Related Documents

- [System Architecture](03_SYSTEM_ARCHITECTURE.md)
- [Low-Level Design](05_LOW_LEVEL_DESIGN.md)
- [Backend Architecture](12_BACKEND_ARCHITECTURE.md)
- [AI Engine](13_AI_ENGINE.md)
- [architecture/HLD.md](../architecture/HLD.md)
