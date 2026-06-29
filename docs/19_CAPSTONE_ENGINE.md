# Capstone Engine

## Overview

The Capstone Engine tracks learner progress on **TaskForge** — the unified portfolio project built incrementally across 30 days. Each day adds one real feature tied to the curriculum topic. By Day 30, learners ship TaskForge v2 per [46_FINAL_CAPSTONE.md](46_FINAL_CAPSTONE.md).

See [19_CAPSTONE_ENGINE.md](19_CAPSTONE_ENGINE.md), [45_30_DAY_ROADMAP.md](45_30_DAY_ROADMAP.md).

---

## TaskForge Increment Map

| Day | Topic | TaskForge Feature |
|---|---|---|
| 1 | Programming Fundamentals | Repo, structure, CLI skeleton |
| 2 | Arrays & Strings | In-memory task store |
| 3 | Two Pointers / Sliding Window | Date-range & deadline search |
| 4 | Hashing | Tag system, dedupe |
| 5 | Stacks, Queues, LL | Undo/redo, notification queue |
| 6 | Trees & BST | Project hierarchy |
| 7 | Heaps | "What's next" scheduler |
| 8 | Graphs | Dependency graph + cycle detection |
| 9 | Backtracking | Multi-constraint assignment |
| 10 | DP / Greedy | Optimal sprint scheduling |
| 11 | SQL basics | Postgres migration, schema v1 |
| 12 | SQL aggregation | Dashboard queries |
| 13 | Window functions | Leaderboards, recursive hierarchy |
| 14 | Indexing | EXPLAIN-driven perf pass |
| 15 | ER modeling | Full ERD, 3NF redesign |
| 16 | Transactions | Concurrent update fixes |
| 17 | NoSQL / Redis | Cache layer |
| 18 | REST API | TaskForge API v1 |
| 19 | Auth | JWT, roles |
| 20 | Background jobs | Async notifications, rate limiting |
| 21 | System Design | Scale-to-1M-users doc |
| 22 | Load balancing | nginx + 2 API instances |
| 23 | Design practice | Mock exercises (no new code) |
| 24 | Distributed Systems | Notification microservice + queue |
| 25 | AWS | EC2 + RDS deployment |
| 26 | Lambda / CI/CD | GitHub Actions pipeline |
| 27 | Docker / K8s | docker-compose, K8s manifests |
| 28 | RAG | "Ask your tasks" feature |
| 29 | Agents | Auto-triage + eval harness |
| 30 | Integration | **TaskForge v2 production** |

---

## Daily Capstone Spec Format

Each day delivers:

1. **Functional requirements** — What to build today
2. **Technical constraints** — Patterns/algorithms required
3. **Folder structure hints** — Where new code lives
4. **Commit milestone** — Minimum git commit message template
5. **Self-check checklist** — Verify before marking complete
6. **Interview talking point** — One question to prepare for

Generated via [prompts/capstone-generator.md](../prompts/capstone-generator.md) for adaptive weeks.

---

## Milestone Tracking

```
POST /capstones/day/{n}/milestones
{
  "commit_hash": "abc123",
  "checklist": {
    "feature_complete": true,
    "tests_added": true,
    "readme_updated": false
  },
  "notes": "Heap scheduler works; need edge case for empty queue"
}
```

Stored in `capstone_milestones` table. Contributes to `capstone_done` in progress tracker.

---

## Weekly Integration Milestones

| Day | Milestone |
|---|---|
| 7 | Heap scheduler + DSA mock |
| 14 | SQL-optimized Postgres + indexed queries |
| 21 | Scale design doc + backend complete |
| 28 | RAG feature live |

See [44_WEEKLY_MILESTONES.md](44_WEEKLY_MILESTONES.md).

---

## Code Review Integration

Weekly code review checklist (from master roadmap):

- Functions do one thing; no function > 40 lines without reason
- No magic numbers/strings
- Error handling at every I/O boundary
- Input validation at API boundaries
- No N+1 queries
- Tests for happy path + one edge case per endpoint
- README reflects current setup

Reviewer agent uses [prompts/reviewer.md](../prompts/reviewer.md).

---

## Day 30 Checklist

Full production checklist in [46_FINAL_CAPSTONE.md](46_FINAL_CAPSTONE.md):

- Advanced DSA in live system (heap, graph, BST)
- Indexed SQL with window-function dashboard
- JWT auth + RBAC
- Redis cache with invalidation strategy
- Dockerized (`docker-compose up`)
- AWS deployed + CI/CD
- RAG + triage agent with evaluation harness

---

## Related Documents

- [46_FINAL_CAPSTONE.md](46_FINAL_CAPSTONE.md)
- [17_LEARNING_ENGINE.md](17_LEARNING_ENGINE.md)
- [45_30_DAY_ROADMAP.md](45_30_DAY_ROADMAP.md)
