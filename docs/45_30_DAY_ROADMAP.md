# 30-Day Roadmap

> Source: `files/00_MASTER_ROADMAP.md`, `files/03_WEEK1_DAYS_1-7.md`, `files/04_WEEKS_2-4_OUTLINE_AND_FINAL_CAPSTONE.md`

---

## Delivery Model

| Content | Fidelity | Source |
|---|---|---|
| Days 1–7 | Full 10-field daily breakdown | `03_WEEK1_DAYS_1-7.md` (also in parent `files/`) |
| Days 8–29 | Topic-level skeleton | Generated adaptively after Week 1 |
| Day 30 | Full final capstone spec | `46_FINAL_CAPSTONE.md` |

**Adaptive generation:** Weeks 2–4 daily plans are deliberately *not* pre-written at full fidelity. After Week 1, the roadmap generator produces `05_WEEK2_DAYS_8-14.md` (etc.) calibrated to actual struggles.

---

## 30-Day Calendar

| Day | Week | Phase | New Topic | TaskForge Increment |
|---|---|---|---|---|
| 1 | 1 | Fundamentals | Python internals, Big-O, complexity analysis | Repo, structure, CLI skeleton |
| 2 | 1 | DSA | Arrays & Strings | In-memory task store (array-based) |
| 3 | 1 | DSA | Two Pointers & Sliding Window | Date-range & deadline-window search |
| 4 | 1 | DSA | Hashing | Tag system, dedupe |
| 5 | 1 | DSA | Stacks, Queues, Linked Lists | Undo/redo, notification queue |
| 6 | 1 | DSA | Trees & BST | Project hierarchy, date-sorted retrieval |
| 7 | 1 | DSA | Heaps & Priority Queues | "What's next" scheduler + **Weekly Milestone** |
| 8 | 2 | DSA | Graphs (BFS/DFS) | Task dependency graph + cycle detection |
| 9 | 2 | DSA | Recursion & Backtracking | Multi-constraint task assignment solver |
| 10 | 2 | DSA | Dynamic Programming & Greedy | Optimal sprint scheduling (capacity-constrained) |
| 11 | 2 | SQL | SELECT, filtering, joins | Migrate storage to Postgres, schema v1 |
| 12 | 2 | SQL | Aggregation, subqueries, GROUP BY | Dashboard queries (burndown, velocity) |
| 13 | 2 | SQL | Window functions, CTEs | Leaderboards, running totals, ranking |
| 14 | 2 | SQL | Indexing & query optimization | EXPLAIN-driven perf pass + **Weekly Milestone** |
| 15 | 3 | DB Design | ER modeling & normalization | Full ERD, 3NF schema redesign |
| 16 | 3 | DB Design | Transactions, ACID, isolation levels | Concurrent task updates, race-condition fixes |
| 17 | 3 | DB Design | NoSQL & polyglot persistence | Redis cache layer, denormalized read model |
| 18 | 3 | Backend | REST API design (FastAPI) | TaskForge API v1 (CRUD, validation) |
| 19 | 3 | Backend | Auth (JWT/OAuth), authorization | Login, roles, protected routes |
| 20 | 3 | Backend | Caching, background jobs, rate limiting | Async notification worker, rate-limited API |
| 21 | 3 | System Design | Scalability fundamentals, CAP theorem | Design doc: "Scale TaskForge to 1M users" + **Weekly Milestone** |
| 22 | 4 | System Design | Load balancing, caching strategies, CDNs | Load-balanced architecture diagram + impl |
| 23 | 4 | System Design | End-to-end design practice (2 mock systems) | — |
| 24 | 4 | Distributed Systems | Replication, message queues, microservices | Split notifications into worker service via queue |
| 25 | 4 | AWS | EC2, S3, RDS, IAM basics | Deploy TaskForge to AWS (manual) |
| 26 | 4 | AWS | Lambda, API Gateway, VPC, CI/CD basics | CI/CD pipeline, serverless notification fn |
| 27 | 4 | Docker & K8s | Containerization & orchestration | Dockerize, write k8s manifests/Helm chart |
| 28 | 4 | AI System Design | LLM serving, RAG architecture, vector DBs | RAG-based "ask your tasks" feature + **Weekly Milestone** |
| 29 | 5 | AI System Design | Agentic systems, evaluation, MLOps basics | AI agent: auto-triage & prioritize incoming tasks |
| 30 | 5 | Final Capstone | Integration, hardening, docs | **TaskForge v2 — production-ready, deployed, documented** |

---

## Week 1 — Full Daily Breakdown (Days 1–7)

Week 1 content is documented at full fidelity. Each day includes:

1. Learning objectives
2. Theory topics
3. Hands-on coding exercises
4. DSA practice (Easy → Medium → Hard)
5. SQL / DB / System Design fields (marked "not started" until respective phase)
6. Revision tasks
7. Flashcards / cheat sheet
8. Interview questions
9. End-of-day quiz
10. Capstone specification (title, requirements, folder structure, steps, milestones)

### Day Summaries

| Day | Topic | Capstone | Key DSA Problems |
|---|---|---|---|
| 1 | Python internals & Big-O | TaskForge CLI bootstrap | Two Sum, Group Anagrams |
| 2 | Arrays & Strings | Stats engine (prefix sums, streaks) | Contains Duplicate, Kadane's, Product Except Self |
| 3 | Two Pointers & Sliding Window | Deadline radar (`due_soon`, `busiest_window`) | Valid Palindrome, 3Sum, Longest Substring |
| 4 | Hashing | Tag system & dedup | Valid Anagram, Group Anagrams, Top K Frequent |
| 5 | Stacks, Queues, Linked Lists | Undo/redo + notification queue | Valid Parentheses, Reverse Linked List, Min Stack |
| 6 | Trees & BST | Project hierarchy + due-date BST | Max Depth, Validate BST, Level Order |
| 7 | Heaps & Priority Queues | TaskForge CLI v1.0 heap scheduler | Kth Largest, Top K Frequent, Find Median Stream |

**Full detail:** See parent repo `files/03_WEEK1_DAYS_1-7.md` or request DevForge export of Week 1 daily pages.

---

## Weeks 2–4 — Topic Skeleton

### Week 2 (Days 8–14): Remaining DSA + SQL

| Day | Topic | TaskForge Increment |
|---|---|---|
| 8 | Graphs (BFS/DFS, cycle detection, topological sort) | Task dependency graph |
| 9 | Recursion & Backtracking | Multi-constraint assignment solver |
| 10 | Dynamic Programming & Greedy | Optimal sprint planning (knapsack-style) |
| 11 | SQL: SELECT, filtering, joins | Postgres migration, schema v1 |
| 12 | SQL: aggregation, subqueries, GROUP BY | Dashboard queries |
| 13 | SQL: window functions, CTEs | Leaderboards, recursive project hierarchy |
| 14 | SQL: indexing, EXPLAIN | Index optimization + **Weekly Milestone** |

### Week 3 (Days 15–21): DB Design + Backend + System Design

| Day | Topic | TaskForge Increment |
|---|---|---|
| 15 | ER modeling & normalization | Full ERD, 3NF redesign |
| 16 | Transactions, ACID, isolation | Race condition fixes |
| 17 | NoSQL & polyglot persistence | Redis cache layer |
| 18 | REST API (FastAPI) | TaskForge API v1 |
| 19 | Auth (JWT/OAuth) | Login, roles, protected routes |
| 20 | Caching, background jobs, rate limiting | Async worker, rate-limited API |
| 21 | System Design: scalability, CAP | Scale-to-1M-users doc + **Weekly Milestone** |

### Week 4 (Days 22–28): System Design + Cloud + AI

| Day | Topic | TaskForge Increment |
|---|---|---|
| 22 | Load balancing, CDNs | nginx load balancer locally |
| 23 | System design practice | 2 mock design exercises |
| 24 | Distributed Systems | Notification microservice via queue |
| 25 | AWS: EC2, S3, RDS, IAM | Manual AWS deployment |
| 26 | AWS: Lambda, CI/CD | GitHub Actions + Lambda notifications |
| 27 | Docker & Kubernetes | docker-compose + K8s manifests |
| 28 | AI System Design: RAG, vector DBs | "Ask your tasks" RAG + **Weekly Milestone** |

### Days 29–30

| Day | Topic | TaskForge Increment |
|---|---|---|
| 29 | Agentic systems, evaluation, MLOps | Auto-triage agent + 10-example eval harness |
| 30 | Final integration | **TaskForge v2** — see `46_FINAL_CAPSTONE.md` |

---

## Mock Interview Schedule

| Day | Mock Type | Focus |
|---|---|---|
| 7 | DSA mock (45 min) | Arrays/Strings/Hashing/Stack-Queue/Trees/Heaps — 2 problems |
| 14 | DSA + SQL mock (60 min) | 1 DSA + 2 SQL queries |
| 21 | System Design mock (45 min) | Full "design X" prompt |
| 28 | Full mock (60–75 min) | DSA + behavioral + AI system design |
| 30 | Final project defense (45 min) | TaskForge architecture walkthrough + live demo |

---

## Progress Tracker Template

| Day | Theory Done | DSA Reps Done | Capstone Committed (git) | Quiz Passed (≥80%) |
|---|---|---|---|---|
| 1 | ☐ | ☐ | ☐ | ☐ |
| 2 | ☐ | ☐ | ☐ | ☐ |
| ... | | | | (repeat through Day 30) |

**Rule:** If "Quiz Passed" is unchecked two days in a row on the same underlying topic, stop advancing and spend the next session on remediation.

---

## Related Documents

- [Final Capstone](46_FINAL_CAPSTONE.md)
- [Weekly Milestones](44_WEEKLY_MILESTONES.md)
- [Topic Guides](17_LEARNING_ENGINE.md) (from `files/01_TOPIC_GUIDES.md`)
- [DSA Reference](../resources/dsa.md)
- [Roadmap Generator](18_ROADMAP_GENERATOR.md)
