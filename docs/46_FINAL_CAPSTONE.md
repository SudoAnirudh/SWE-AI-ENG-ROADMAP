# Day 30 Final Capstone — TaskForge v2

## TaskForge v2: Production-Ready AI-Augmented Task Management Platform

This is the fixed target for every DevForge AI learner. Everything from Day 1 onward has been built so that Day 30 is **integration, hardening, and documentation** — not a from-scratch build.

DevForge AI delivers the curriculum; learners ship **TaskForge v2** as their interview portfolio artifact.

> See also: [19_CAPSTONE_ENGINE.md](19_CAPSTONE_ENGINE.md), [45_30_DAY_ROADMAP.md](45_30_DAY_ROADMAP.md), [architecture/HLD.md](../architecture/HLD.md)

---

## What "Production-Ready" Means

The Day 30 checklist proves mastery across the full stack:

- [ ] **Advanced DSA in the live system** — heap scheduler, graph-based dependency resolution, BST/index-backed due-date queries — not just practiced in isolation
- [ ] **SQL** — real schema, real queries, indexed, with at least one window-function-backed dashboard view
- [ ] **Well-designed, normalized database schema** with a clean ERD
- [ ] **REST API** with proper resource modeling, validation, status codes
- [ ] **Authentication (JWT)** and basic authorization (roles)
- [ ] **Caching (Redis)** with a defined invalidation strategy
- [ ] **System design principles applied and documented** — not just "it works," but "here's why it scales"
- [ ] **Dockerized**, runnable with one command (`docker-compose up`)
- [ ] **Deployed to AWS** (minimal — EC2/RDS or serverless variant)
- [ ] **CI/CD pipeline** (GitHub Actions: test → build → deploy on merge to main)
- [ ] **Logging** (structured logs, not `print`) and basic monitoring (health-check endpoint + request logging; CloudWatch if time allows)
- [ ] **AI integration** — RAG-based Q&A over task data + agentic auto-triage feature, both evaluated against a hand-labeled test set

---

## Functional Requirements (Final, Integrated)

1. Users register/log in (JWT auth), own projects; projects have hierarchical sub-projects.
2. Tasks belong to projects, have tags, priority, due dates, dependencies (DAG, cycle-checked).
3. `next` / `next_n` priority scheduling (heap-backed) exposed via API, not just CLI.
4. Dashboard endpoints: completion stats, busiest project, velocity over time (SQL window functions).
5. Undo/redo and action history persisted in an `action_log` table (not in-memory).
6. Notifications dispatched asynchronously via a background worker/queue.
7. **"Ask your tasks"** natural-language Q&A (RAG: embed task/project text, retrieve relevant chunks, generate answer grounded in user's actual data).
8. **Auto-triage agent:** takes free-text task description, returns suggested priority/tags/dependencies with stated reasoning trace, logged for evaluation.

---

## High-Level Design (HLD)

```
                         ┌─────────────┐
                         │   Client     │ (CLI / simple web UI)
                         └──────┬───────┘
                                │ HTTPS
                         ┌──────▼───────┐
                         │ API Gateway / │
                         │ Load Balancer │
                         └──────┬───────┘
                  ┌─────────────┼──────────────┐
            ┌─────▼─────┐ ┌─────▼─────┐  ┌──────▼──────┐
            │ API Server │ │ API Server│  │ AI Service  │
            │ (FastAPI)  │ │ (replica) │  │ (RAG+Agent) │
            └─────┬──────┘ └─────┬─────┘  └──────┬──────┘
                  │              │                │
            ┌─────▼──────────────▼────┐   ┌───────▼───────┐
            │   Redis (cache + pub/sub) │   │  Vector Store  │
            └─────┬─────────────────────┘   └───────────────┘
                  │
            ┌─────▼──────┐       ┌──────────────┐
            │  Postgres   │◄──────│ Background    │
            │  (RDS)      │       │ Worker Queue   │
            └─────────────┘       └──────────────┘
```

### Key Decisions to Defend

| Decision | Rationale |
|---|---|
| **Postgres over NoSQL** | Relational integrity for tasks/projects/dependencies matters more than horizontal write scale at this stage |
| **Redis for cache + pub/sub** | Simplicity at this scale; RabbitMQ/Kafka as upgrade path when queue volume or consumer diversity grows |
| **Separate AI service** | LLM calls are slow/expensive vs DB queries; isolation prevents AI latency from blocking core CRUD; independent rate-limiting and caching |

Full HLD document: [architecture/HLD.md](../architecture/HLD.md)

---

## Low-Level Design (LLD) — Key Components

| Module | Responsibility |
|---|---|
| `scheduler.py` | Heap of `(priority, due_date, task_id)`; lazy-deletion for completed/deleted tasks (mark stale, skip on pop, periodic rebuild) |
| `dependency_graph.py` | Adjacency list; `has_cycle()` via DFS (visiting/visited colors); `topological_order()` via Kahn's algorithm or DFS |
| `auth.py` | JWT issuance/validation middleware; password hashing (bcrypt/argon2); role check decorator |
| `cache.py` | Cache-aside around expensive reads (project completion %, dashboard stats); explicit invalidation on writes |
| `rag_service.py` | Chunking for task/project text; embedding generation; vector similarity search; prompt grounding answer in retrieved chunks only |
| `triage_agent.py` | Structured-output prompt forcing JSON: `{priority, tags, suggested_dependencies, reasoning}`; rule-based fallback on model failure/timeout |

Full LLD: [architecture/LLD.md](../architecture/LLD.md), [05_LOW_LEVEL_DESIGN.md](05_LOW_LEVEL_DESIGN.md)

---

## ER Diagram

```
users (id, email, password_hash, created_at)
  └─< projects (id, name, parent_project_id [self-FK], owner_id [FK users])
        └─< tasks (id, project_id [FK], title, description, priority,
                    due_date, completed_at, created_at)
              ├─< task_tags (task_id [FK], tag_id [FK])  >─ tags (id, name)
              ├─< task_dependencies (task_id [FK], depends_on_task_id [FK])
              └─< action_log (id, task_id [FK], action_type, payload, timestamp)
notifications (id, user_id [FK], task_id [FK], message, status, created_at)
agent_evaluations (id, task_id [FK], agent_output, human_label, score, timestamp)
```

Render in [dbdiagram.io](https://dbdiagram.io). DDL: [database/schema.sql](../database/schema.sql). Diagram: [architecture/ERD.md](../architecture/ERD.md), [07_ER_DIAGRAM.md](07_ER_DIAGRAM.md)

---

## API Documentation

Representative endpoints (full OpenAPI via FastAPI auto-docs or [api/openapi.yaml](../api/openapi.yaml)):

| Method | Path | Description |
|---|---|---|
| POST | `/auth/register`, `/auth/login` | JWT issuance |
| GET | `/projects`, POST `/projects` | Project CRUD |
| GET | `/projects/{id}/tree` | Hierarchical project tree |
| GET | `/tasks?project_id=&tag=&due_before=` | Filtered task list |
| POST | `/tasks`, PATCH `/tasks/{id}`, DELETE `/tasks/{id}` | Task CRUD |
| GET | `/tasks/next?n=` | Heap-backed scheduler |
| GET | `/dashboard/stats` | SQL window-function-backed metrics |
| POST | `/ai/ask` | RAG Q&A over task data |
| POST | `/ai/triage` | Auto-triage agent |
| GET | `/health` | Load balancer / monitoring probe |

Endpoint reference: [api/endpoints.md](../api/endpoints.md)

---

## Deployment Guide

1. **`docker-compose up`** locally for full-stack dev (API + Postgres + Redis + vector store).
2. **CI:** GitHub Actions runs tests + lints on every PR.
3. **CD:** On merge to `main`, build images, push to registry, deploy to AWS (EC2 + RDS, or ECS/Fargate) or apply K8s manifests.
4. **Secrets** via environment variables / AWS Secrets Manager — never committed.
5. **Health-check** endpoint wired to load balancer target group.

See [36_DEPLOYMENT.md](36_DEPLOYMENT.md), [37_CI_CD.md](37_CI_CD.md), [architecture/Deployment-Diagrams.md](../architecture/Deployment-Diagrams.md)

---

## Scalability Considerations

Be ready to discuss (not necessarily all implemented):

| Consideration | Approach |
|---|---|
| Dashboard query contention | Postgres read replicas |
| Multi-replica scheduler state | Move heap to Redis sorted sets for shared "what's next" view |
| RAG cost at scale | Cache embeddings; don't re-embed unchanged task text |
| AI endpoint load | Rate-limit and queue separately from core CRUD |
| Write bottleneck at scale | Shard by `user_id` (not needed at intern-project scale — know the answer) |

See [40_SCALABILITY.md](40_SCALABILITY.md)

---

## Interview Questions Based on This Project

Prepare verbal answers for:

1. Walk me through what happens, end to end, when a user marks a task complete.
2. Why is the dependency graph a DAG, and how do you prevent a cycle from being introduced?
3. Why did you choose a heap for the scheduler instead of just sorting the task list each time?
4. How does your RAG feature avoid hallucinating about tasks that don't exist?
5. What happens if the AI service is down — does the rest of the app still work?
6. How would you scale this to 100,000 concurrent users? What breaks first?
7. Walk me through your auth flow — where exactly does the JWT get validated, and what happens if it's expired?
8. How did you test the dependency-cycle detection logic — what edge cases did you specifically check?
9. What's your cache invalidation strategy, and what's the worst-case staleness a user could see?
10. If you had another 2 weeks, what's the next thing you'd build or fix, and why that over anything else?

Mock format: [24_INTERVIEW_ENGINE.md](24_INTERVIEW_ENGINE.md) — Day 30 project defense (45 min).

---

## DevForge Platform ↔ TaskForge Capstone

| DevForge (Platform) | TaskForge (Learner Builds) |
|---|---|
| Delivers 30-day curriculum | Implements features daily |
| Tracks capstone milestones | Owns git repository |
| AI mentor for learning | RAG over user's task data |
| Reference architecture docs | Production deployment |
| Mock interview simulator | Live demo in project defense |

Both share architectural patterns documented in [03_SYSTEM_ARCHITECTURE.md](03_SYSTEM_ARCHITECTURE.md).

---

## Estimated Completion Time

**Full day (6+ hours)** — integration and hardening of ~29 days of existing work, plus writing documentation (HLD/LLD/ER diagram/API docs/deployment guide) for real.

Budget extra time for write-ups; they're what you'll reference in interviews.

---

## Related Documents

- [19_CAPSTONE_ENGINE.md](19_CAPSTONE_ENGINE.md)
- [44_WEEKLY_MILESTONES.md](44_WEEKLY_MILESTONES.md)
- [45_30_DAY_ROADMAP.md](45_30_DAY_ROADMAP.md)
- [04_HIGH_LEVEL_DESIGN.md](04_HIGH_LEVEL_DESIGN.md)
- [13_AI_ENGINE.md](13_AI_ENGINE.md)
- [14_RAG_ARCHITECTURE.md](14_RAG_ARCHITECTURE.md)
