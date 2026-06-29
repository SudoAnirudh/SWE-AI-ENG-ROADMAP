# Weeks 2–4 Outline + Final Capstone Specification

## How to use this file

The table below is the topic-level skeleton for Days 8–30 — what's introduced and what TaskForge gains each day. It's intentionally *not* expanded to the full 10-field daily format yet. When you finish Week 1, ask for Week 2 and I'll write `05_WEEK2_DAYS_8-14.md` at the same depth as `03_WEEK1_DAYS_1-7.md`, calibrated to what you actually struggled with. Same pattern for Weeks 3 and 4.

The Day 30 Final Capstone spec at the bottom, though, is given in full now — it's the fixed target everything else is building toward, so it shouldn't move.

---

## Week 2 (Days 8–14): Remaining DSA + SQL

| Day | Topic | TaskForge Increment |
|---|---|---|
| 8 | Graphs (BFS/DFS, cycle detection, topological sort) | Task dependency graph — "Task B blocked by Task A"; detect circular dependencies; topological sort for a suggested work order |
| 9 | Recursion & Backtracking | Multi-constraint assignment solver — "assign these N tasks to these M time slots respecting due dates and dependencies" |
| 10 | Dynamic Programming & Greedy | Optimal sprint planning — given task durations and a capacity-constrained day, choose the subset maximizing value (a knapsack-style problem) |
| 11 | SQL: SELECT, filtering, joins | Migrate the in-memory store to Postgres; implement `schema_notes.md` as real `CREATE TABLE` statements; rewrite core queries (`by_tag`, `due_soon`) as SQL |
| 12 | SQL: aggregation, subqueries, GROUP BY | Dashboard queries: tasks completed per week, busiest project, average time-to-completion |
| 13 | SQL: window functions, CTEs | Leaderboard (if multi-user), running completion totals, recursive CTE for the project hierarchy (replacing Day 6's in-memory tree for the persisted version) |
| 14 | SQL: indexing, query optimization, EXPLAIN | Add indexes where query plans show sequential scans; benchmark before/after on a seeded dataset of 10k+ tasks; **Weekly Milestone** |

## Week 3 (Days 15–21): Database Design + Backend + System Design intro

| Day | Topic | TaskForge Increment |
|---|---|---|
| 15 | ER modeling & normalization | Full ERD for the finalized schema; formal normalization pass (justify any deliberate denormalization) |
| 16 | Transactions, ACID, isolation levels | Wrap multi-step operations (e.g., "complete task + update project % + log action") in real transactions; reproduce and fix a race condition on concurrent updates |
| 17 | NoSQL & polyglot persistence | Add Redis: cache the "next due" query, cache project completion %, implement cache invalidation on writes |
| 18 | REST API design (FastAPI) | TaskForge API v1: full CRUD over HTTP, request validation (Pydantic), proper status codes |
| 19 | Auth (JWT/OAuth) & authorization | Login/register endpoints, JWT issuance, protected routes, basic role (owner vs collaborator) checks on a project |
| 20 | Caching, background jobs, rate limiting | Move notification dispatch to a background worker (Celery/RQ or `asyncio` task queue); add rate limiting middleware to the API |
| 21 | System Design: scalability fundamentals, CAP theorem | Write-up: "Scale TaskForge to 1M users" — capacity estimation, identify bottlenecks in the current design; **Weekly Milestone** |

## Week 4 (Days 22–28): System Design + Distributed Systems + AWS + Docker/K8s + AI System Design begins

| Day | Topic | TaskForge Increment |
|---|---|---|
| 22 | Load balancing, caching strategies, CDNs | Add a load-balancer-ready architecture diagram; run 2 API instances locally behind nginx as a load balancer |
| 23 | End-to-end system design practice (no new TaskForge work) | Do 2 full mock "design X" exercises from the reference list, timed, written up |
| 24 | Distributed Systems: replication, queues, microservices | Split the notification system into a separate service communicating via a message queue (Redis pub/sub or RabbitMQ) |
| 25 | AWS: EC2, S3, RDS, IAM | Deploy TaskForge manually to AWS: RDS for Postgres, EC2 for the API, S3 for any file attachments feature |
| 26 | AWS: Lambda, API Gateway, CI/CD basics | Add a GitHub Actions pipeline that deploys on push; reimplement the notification dispatch as a Lambda function |
| 27 | Docker & Kubernetes | Dockerize everything (`docker-compose` for local: API + Postgres + Redis); write K8s manifests (Deployment + Service) and run on a local cluster |
| 28 | AI System Design: LLM serving, RAG, vector DBs | Build "ask your tasks" — a RAG feature: embed task/project history, retrieve relevant context, answer natural-language questions about your own task data; **Weekly Milestone** |

## Days 29–30: AI Agents + Final Integration

| Day | Topic | TaskForge Increment |
|---|---|---|
| 29 | Agentic systems, evaluation, MLOps basics | Build an auto-triage agent: given a new task's free-text description, the agent decides priority, suggests tags, flags likely dependencies, and explains its reasoning; write a 10-example evaluation harness scoring its decisions against your own labels |
| 30 | Final integration, hardening, documentation | **Final Capstone** — see full spec below |

---

# Day 30 Final Capstone — Full Specification

## TaskForge v2: Production-Ready AI-Augmented Task Management Platform

This is the fixed target. Everything from Day 1 onward has been built so that this day is integration, hardening, and documentation — not a from-scratch build.

### What "production-ready" means here (the checklist this capstone proves)
- [ ] Advanced DSA actually used in the live system (heap scheduler, graph-based dependency resolution, BST/index-backed due-date queries) — not just practiced in isolation
- [ ] SQL: real schema, real queries, indexed, with at least one window-function-backed dashboard view
- [ ] Well-designed, normalized database schema with a clean ERD
- [ ] REST API with proper resource modeling, validation, status codes
- [ ] Authentication (JWT) and basic authorization (roles)
- [ ] Caching (Redis) with a defined invalidation strategy
- [ ] System design principles applied and *documented* (not just "it works," but "here's why it scales")
- [ ] Dockerized, runnable with one command (`docker-compose up`)
- [ ] Deployed to AWS (even a minimal deployment — EC2/RDS or a serverless variant)
- [ ] CI/CD pipeline (GitHub Actions: test → build → deploy on merge to main)
- [ ] Logging (structured logs, not `print`) and basic monitoring (at minimum: a health-check endpoint + request logging; CloudWatch if time allows)
- [ ] AI integration: RAG-based Q&A over task data + an agentic auto-triage feature, both evaluated against a hand-labeled test set

### Functional Requirements (final, integrated)
1. Users register/log in (JWT auth), own projects, projects have hierarchical sub-projects.
2. Tasks belong to projects, have tags, priority, due dates, dependencies (DAG, cycle-checked).
3. `next`/`next_n` priority scheduling (heap-backed) exposed via API, not just CLI.
4. Dashboard endpoints: completion stats, busiest project, velocity over time (SQL window functions).
5. Undo/redo and action history persisted (not just in-memory anymore — it's an `action_log` table).
6. Notifications dispatched asynchronously via a background worker/queue.
7. "Ask your tasks" natural-language Q&A (RAG: embed task/project text, retrieve relevant chunks, generate an answer grounded in the user's actual data).
8. Auto-triage agent: takes a free-text task description, returns suggested priority/tags/dependencies with a stated reasoning trace, logged for evaluation.

### High-Level Design (HLD)
```
                         ┌─────────────┐
                         │   Client     │ (CLI / simple web UI, your choice)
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
**Key decisions to be ready to defend:**
- Why Postgres over a NoSQL store here (relational integrity for tasks/projects/dependencies matters more than horizontal write scale you don't actually have at this stage).
- Why Redis specifically for cache + pub/sub rather than a separate message broker (simplicity at this scale; name RabbitMQ/Kafka as the upgrade path and *why* you'd move, not just that you could).
- Why the AI service is a separate component from the core API (different scaling/cost profile — LLM calls are slow/expensive relative to a DB query; isolating it means a slow AI response doesn't block core CRUD, and you can rate-limit/cache it independently).

### Low-Level Design (LLD) — key components
- `scheduler.py`: heap of `(priority, due_date, task_id)`; lazy-deletion strategy for completed/deleted tasks (mark stale, skip on pop, periodic rebuild).
- `dependency_graph.py`: adjacency list, `has_cycle()` via DFS with a visiting/visited color scheme, `topological_order()` via Kahn's algorithm or DFS-based ordering.
- `auth.py`: JWT issuance/validation middleware, password hashing (bcrypt/argon2), role check decorator.
- `cache.py`: cache-aside pattern around expensive reads (project completion %, dashboard stats); explicit invalidation on the relevant writes.
- `rag_service.py`: chunking strategy for task/project text, embedding generation, vector similarity search, prompt construction grounding the answer in retrieved chunks only.
- `triage_agent.py`: structured-output prompt (forces JSON: `{priority, tags, suggested_dependencies, reasoning}`), with a fallback path if the model call fails or times out (never leave the user with no response — degrade to a rule-based default).

### ER Diagram (entities and relationships — render this in dbdiagram.io)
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

### API Documentation (representative endpoints — write full OpenAPI/Swagger via FastAPI's auto-docs)
- `POST /auth/register`, `POST /auth/login` → JWT
- `GET /projects`, `POST /projects`, `GET /projects/{id}/tree`
- `GET /tasks?project_id=&tag=&due_before=`, `POST /tasks`, `PATCH /tasks/{id}`, `DELETE /tasks/{id}`
- `GET /tasks/next?n=` (heap-backed scheduler)
- `GET /dashboard/stats` (SQL window-function-backed)
- `POST /ai/ask` (RAG Q&A)
- `POST /ai/triage` (auto-triage agent)
- `GET /health` (for load balancer / monitoring)

### Deployment Guide (summary)
1. `docker-compose up` locally for full-stack dev (API + Postgres + Redis + vector store).
2. CI: GitHub Actions runs tests + lints on every PR.
3. CD: on merge to `main`, build images, push to a registry, deploy to AWS (EC2 + RDS, or ECS/Fargate if you have time to push further) or apply K8s manifests if running on a cluster.
4. Secrets via environment variables / AWS Secrets Manager — never committed.
5. Health-check endpoint wired to the load balancer's target group.

### Scalability Considerations (be ready to discuss, not necessarily all implemented)
- Read replicas for Postgres if dashboard queries start contending with write traffic.
- Move the heap scheduler's state into Redis (sorted sets) if running multiple API replicas need a *shared* view of "what's next," not per-instance in-memory state.
- Cache RAG embeddings; don't re-embed unchanged task text on every request.
- Rate-limit and queue AI endpoints separately from core CRUD — they're the most expensive and slowest path.
- Shard by `user_id` if a single Postgres instance becomes the bottleneck at real scale (explicitly: not needed at intern-project scale, but know the answer).

### Interview Questions Based on This Project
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

### Estimated completion time for Day 30
Full day (6+ hours) — this is integration and hardening of ~29 days of existing work, plus writing the documentation above for real (HLD/LLD/ER diagram/API docs/deployment guide), not new feature development from scratch. Budget extra time for the write-ups; they're what you'll actually reference in interviews.
