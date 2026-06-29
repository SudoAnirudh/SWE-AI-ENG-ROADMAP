# Learning Engine

## Overview

The Learning Engine is DevForge AI's core orchestration layer for the 30-day curriculum. It manages topic sequencing, daily content delivery, progress tracking, remediation loops, and integration with practice engines (DSA, SQL, system design). Content derives from the master curriculum in [files/01_TOPIC_GUIDES.md](../../files/01_TOPIC_GUIDES.md).

See [17_LEARNING_ENGINE.md](17_LEARNING_ENGINE.md) — this document, [45_30_DAY_ROADMAP.md](45_30_DAY_ROADMAP.md), [18_ROADMAP_GENERATOR.md](18_ROADMAP_GENERATOR.md).

---

## Curriculum Structure

10 topics in strict dependency order:

```
Programming Fundamentals → DSA → SQL → DB Design → Backend
  → System Design → Distributed Systems → AWS → Docker/K8s → AI System Design
```

**Rule:** Once introduced, a topic never gets a standalone theory day again — only practice reps or as a dependency for the next topic.

---

## Topic Summaries

### 1. Programming Fundamentals (Day 1)

**Why it matters:** Every DSA problem and backend service is bottlenecked by language fluency. Weak fundamentals show as slow, bug-prone code under interview pressure.

**Core concepts:** Mutability vs immutability, pass-by-reference vs pass-by-value in Python, list/dict/set/tuple internals, comprehensions, generators, decorators, exception handling, Big-O/Big-Ω/Big-Θ.

**Advanced:** GIL and practical threading limits, memory model (stack vs heap), profiling with cProfile.

**Common mistakes:** Mutating lists while iterating; O(n²) string concatenation in loops; confusing `==` vs `is`; assuming `list.append` is O(n).

**Interview focus:** List vs tuple; GIL impact; dict lookup complexity; memory management.

**TaskForge tie-in:** Repo setup, CLI skeleton, complexity analysis of core operations.

**Resources:** CS50P, Python docs, Big-O Cheat Sheet, Corey Schafer YouTube.

**Time:** 1 dedicated day, reinforced continuously.

---

### 2. Data Structures & Algorithms (Days 2–10)

**Why it matters:** Primary filter at FAANG-tier companies. Pattern recognition under time pressure, not memorization.

**Core concepts:** Arrays/strings, two pointers, sliding window, hashing, stacks/queues, linked lists, trees/BST, heaps, graphs (BFS/DFS), recursion/backtracking, binary search, basic DP/greedy.

**Advanced:** Interval/bitmask DP, Dijkstra, Union-Find, topological sort, tries, segment trees.

**Patterns (15 categories, 150 problems):** See [20_DSA_ENGINE.md](20_DSA_ENGINE.md) and [resources/dsa.md](../resources/dsa.md).

**Common mistakes:** Coding before stating approach; ignoring input constraints; missing edge cases; brute-forcing obvious two-pointer problems.

**TaskForge tie-in:** In-memory store → heap scheduler → dependency graph → optimal sprint planning.

**Time:** ~9–10 dedicated days, then daily reps through Day 30.

---

### 3. SQL (Days 11–14)

**Why it matters:** Tested directly in backend and AI engineer roles — live screen-share query exercises.

**Core concepts:** SELECT/WHERE/JOINs, GROUP BY/HAVING, aggregates, subqueries, set operations.

**Advanced:** Window functions (RANK, LAG/LEAD), CTEs (including recursive), EXPLAIN/EXPLAIN ANALYZE, indexing strategy, isolation levels.

**Practice:** 100 areas across 10 categories — see [21_SQL_ENGINE.md](21_SQL_ENGINE.md).

**Common mistakes:** WHERE vs HAVING confusion; NULL comparison bugs; correlated subquery O(n²); missing FK indexes.

**TaskForge tie-in:** Postgres migration, dashboard queries, leaderboards, recursive project hierarchy.

**Time:** 4 dedicated days, reinforced in every capstone day after.

---

### 4. Database Design (Days 15–17)

**Why it matters:** SQL syntax ≠ schema design. Separate interview category: "design a database for X."

**Core concepts:** ER modeling, PK/FK, normalization (1NF–3NF), denormalization tradeoffs, junction tables, constraints.

**Advanced:** ACID, isolation levels, B-tree vs hash indexes, sharding, CAP theorem, event sourcing basics.

**Practice:** 50 design questions — see [22_DATABASE_ENGINE.md](22_DATABASE_ENGINE.md).

**TaskForge tie-in:** Full ERD, 3NF schema, transactions for concurrent updates, Redis cache layer.

**Time:** 3 dedicated days.

---

### 5. Backend Development (Days 18–20)

**Why it matters:** Where DSA + SQL + DB design become a shippable product.

**Core concepts:** HTTP/REST, validation, ORMs (SQLAlchemy), JWT/OAuth, RBAC, middleware, error handling.

**Advanced:** Redis caching, rate limiting, background jobs (Celery/RQ), API versioning, idempotency keys.

**TaskForge tie-in:** FastAPI API v1, auth, async notification worker, rate limiting.

**Time:** 3 dedicated days.

---

### 6. System Design (Days 21–23)

**Why it matters:** Highest-leverage topic for full-time conversion; differentiates intern candidates who think beyond "does it run."

**Core concepts:** Vertical vs horizontal scale, load balancing, caching (cache-aside, write-through), CAP, replication/sharding, CDNs.

**Advanced:** Consistent hashing, consensus (Raft/Paxos conceptually), capacity estimation (QPS, storage, bandwidth).

**Practice:** 50 prompts — see [23_SYSTEM_DESIGN_ENGINE.md](23_SYSTEM_DESIGN_ENGINE.md).

**TaskForge tie-in:** "Scale TaskForge to 1M users" design doc; load balancer diagram.

**Time:** 3 dedicated days.

---

### 7. Distributed Systems (Day 24)

**Why it matters:** Production systems are many machines coordinating; source of hard interview questions and outages.

**Core concepts:** Microservices vs monolith, message queues, replication, idempotency, fallacies of distributed computing.

**Advanced:** Consensus, saga pattern, circuit breakers, exactly-once vs at-least-once delivery.

**TaskForge tie-in:** Split notifications into worker service via Redis pub/sub or RabbitMQ.

**Time:** 1 dedicated day (conceptual exposure for intern level).

---

### 8. AWS Cloud (Days 25–26)

**Why it matters:** "I deployed this myself" is disproportionately convincing in interviews.

**Core concepts:** EC2, S3, RDS, IAM, VPC basics, Elastic Beanstalk.

**Advanced:** Lambda, API Gateway, CloudWatch, CI/CD to AWS.

**TaskForge tie-in:** Deploy to EC2 + RDS; Lambda notification function; GitHub Actions pipeline.

**Time:** 2 dedicated days.

---

### 9. Docker & Kubernetes (Day 27)

**Why it matters:** Containerization is the default deployment unit; interns expected to know Dockerfile and pod/deployment basics.

**Core concepts:** Images vs containers, Dockerfile, docker-compose, K8s pods/deployments/services, kubectl.

**Advanced:** Multi-stage builds, ConfigMaps/Secrets, HPA, readiness/liveness probes.

**TaskForge tie-in:** docker-compose for API + Postgres + Redis; K8s manifests on local cluster.

**Time:** 1 dedicated day.

---

### 10. AI System Design (Days 28–29)

**Why it matters:** Differentiator for AI Engineer track — tested as engineering (serving, evaluation, cost), not API calls.

**Core concepts:** LLM inference (tokens, latency/cost), RAG (chunk, embed, retrieve, generate), prompt engineering, evaluation harnesses.

**Advanced:** Agentic systems (tool use, ReAct), vector DB internals (HNSW), model routing/cascading, guardrails, MLOps basics.

**TaskForge tie-in:** RAG "ask your tasks" (Day 28); auto-triage agent with evaluation harness (Day 29).

**Time:** 2 dedicated days.

---

## Daily Routine Integration

| Block | Time | Learning Engine Role |
|---|---|---|
| Flashcard review | 20 min | [25_FLASHCARD_ENGINE.md](25_FLASHCARD_ENGINE.md) |
| Theory + exercises | 90–120 min | Lesson delivery for today's topic |
| DSA reps | 60–90 min | Pattern-filtered from [20_DSA_ENGINE.md](20_DSA_ENGINE.md) |
| Capstone | 60–90 min | TaskForge increment from [19_CAPSTONE_ENGINE.md](19_CAPSTONE_ENGINE.md) |
| Quiz | 15–20 min | Topic assessment; triggers remediation |

---

## Remediation Logic

If quiz score < 80% twice on same `topic_tag`:
1. Block next day unlock
2. Inject extra DSA reps for weak pattern
3. Generate revision flashcards via [prompts/revision.md](../prompts/revision.md)
4. Surface topic guide section in dashboard banner

---

## Related Documents

- [45_30_DAY_ROADMAP.md](45_30_DAY_ROADMAP.md)
- [00_PROJECT_OVERVIEW.md](00_PROJECT_OVERVIEW.md)
- [18_ROADMAP_GENERATOR.md](18_ROADMAP_GENERATOR.md)
- [resources/](../resources/) — reference lists
