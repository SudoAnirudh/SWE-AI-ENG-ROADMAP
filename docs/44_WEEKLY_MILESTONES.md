# Weekly Milestones

## Overview

Weekly milestones are integration checkpoints on Days 7, 14, 21, and 28 — combining topic mastery, capstone progress, mock interviews, and code review. Derived from the master roadmap weekly checklist template.

See [44_WEEKLY_MILESTONES.md](44_WEEKLY_MILESTONES.md), [27_GAMIFICATION.md](27_GAMIFICATION.md), [45_30_DAY_ROADMAP.md](45_30_DAY_ROADMAP.md).

---

## Weekly Checklist Template

Apply at end of each week:

- [ ] All 7 days' theory + capstone increments committed to git (one commit/day minimum)
- [ ] Weekly integration project runs end-to-end without errors
- [ ] Mock interview completed and self-scored against rubric
- [ ] Code review checklist applied to week's capstone code
- [ ] Knowledge gaps written explicitly (name the exact concept)
- [ ] Revision pass: redo 3 DSA problems from earlier in the week from scratch, no notes

---

## Week 1 (Days 1–7): DSA Foundation

**Topics:** Programming Fundamentals, Arrays through Heaps

**TaskForge state:** CLI → in-memory store → tags → undo/redo → project tree → **heap scheduler**

**Milestone deliverables:**
- TaskForge heap-based "what's next" scheduler working
- 7 daily commits
- **Mock:** 45-min DSA mock (2 problems: arrays–heaps)

**Badge:** DSA Foundation

**Knowledge check:** Can you implement a min-heap push/pop and explain O(log n)? Can you trace BST insertion?

---

## Week 2 (Days 8–14): Advanced DSA + SQL

**Topics:** Graphs, Backtracking, DP/Greedy, SQL (SELECT through indexing)

**TaskForge state:** Dependency graph → Postgres migration → dashboard queries → indexed schema

**Milestone deliverables:**
- Postgres schema with indexes; EXPLAIN shows index scans on hot queries
- Dashboard endpoint with window functions
- Seeded 10k+ tasks; benchmark before/after indexes
- **Mock:** 60-min DSA + SQL (1 DSA + 2 SQL queries)

**Badge:** SQL Master

**Knowledge check:** Write a recursive CTE for project hierarchy. Explain WHERE vs HAVING.

---

## Week 3 (Days 15–21): DB Design + Backend + System Design

**Topics:** ER modeling, transactions, Redis, FastAPI, auth, background jobs, scalability

**TaskForge state:** Full ERD → transactions → Redis cache → API v1 → JWT → async notifications → scale design doc

**Milestone deliverables:**
- TaskForge API v1 with auth and rate limiting
- Redis cache with invalidation strategy documented
- "Scale TaskForge to 1M users" write-up
- **Mock:** 45-min system design mock

**Badge:** System Thinker, Backend Builder

**Knowledge check:** Walk through JWT auth flow. Explain cache-aside pattern.

---

## Week 4 (Days 22–28): Infrastructure + AI

**Topics:** Load balancing, distributed systems, AWS, Docker/K8s, RAG

**TaskForge state:** nginx LB → notification microservice → AWS deploy → CI/CD → docker-compose → **RAG "ask your tasks"**

**Milestone deliverables:**
- TaskForge deployed to AWS (minimal)
- GitHub Actions CI/CD pipeline
- docker-compose one-command local setup
- RAG feature live with grounded answers
- **Mock:** 60–75 min full mock (DSA + behavioral + AI system design)

**Badge:** Cloud Deployer, AI Engineer

**Knowledge check:** Explain RAG end-to-end. What happens when AI service is down?

---

## Week 5 (Days 29–30): AI Agents + Final Capstone

**Day 29:** Auto-triage agent + 10-example evaluation harness

**Day 30:** Integration, hardening, documentation — [46_FINAL_CAPSTONE.md](46_FINAL_CAPSTONE.md)

**Mock:** 45-min final project defense

**Badge:** Production Ready

---

## Code Review Checklist (Weekly)

- [ ] Functions do one thing; no function > 40 lines without reason
- [ ] No magic numbers/strings — named constants
- [ ] Error handling for every I/O boundary
- [ ] Input validation at API boundaries
- [ ] No N+1 queries
- [ ] Tests: happy path + one edge case per endpoint
- [ ] README reflects current setup steps

Reviewer agent: [prompts/reviewer.md](../prompts/reviewer.md)

---

## Related Documents

- [45_30_DAY_ROADMAP.md](45_30_DAY_ROADMAP.md)
- [46_FINAL_CAPSTONE.md](46_FINAL_CAPSTONE.md)
- [24_INTERVIEW_ENGINE.md](24_INTERVIEW_ENGINE.md)
- [19_CAPSTONE_ENGINE.md](19_CAPSTONE_ENGINE.md)
