# Database Design

## Overview

DevForge AI uses **PostgreSQL 16** as the primary datastore with **pgvector** for embedding storage. Redis handles ephemeral cache and job queues. This document covers schema design principles, entity relationships, and indexing strategy. See [07_ER_DIAGRAM.md](07_ER_DIAGRAM.md) and [database/schema.sql](../database/schema.sql) for DDL.

---

## Design Principles

1. **Normalize first** — 3NF for user, progress, and content metadata; denormalize only for read-heavy analytics views.
2. **UUID primary keys** — Avoid enumeration; consistent with TaskForge capstone schema.
3. **Soft deletes** — `deleted_at` on user-facing entities; hard delete only for GDPR requests.
4. **Audit trails** — `created_at`, `updated_at` on all tables; `quiz_attempts` and `mentor_interactions` are append-only.
5. **Multi-tenancy** — Single schema, row-level isolation by `user_id`; no shared learner data.

---

## Core Entity Groups

### Identity & Auth

| Table | Purpose |
|---|---|
| `users` | Account, profile, timezone, target role (SWE / AI Engineer) |
| `refresh_tokens` | Hashed refresh token rotation |
| `user_preferences` | Notification settings, daily reminder time |

### Curriculum & Content

| Table | Purpose |
|---|---|
| `topics` | 10 curriculum topics (Programming Fundamentals → AI System Design) |
| `days` | 30-day calendar entries linked to topic + TaskForge increment |
| `lessons` | Markdown content, learning objectives, exercises |
| `lesson_chunks` | RAG chunks with embedding references |
| `content_embeddings` | Vector column (pgvector), chunk_id FK |

### Progress & Learning

| Table | Purpose |
|---|---|
| `user_day_progress` | Four booleans + timestamps per user/day |
| `quiz_questions` | Question bank with topic_tag, difficulty |
| `quiz_attempts` | Score, answers JSON, attempt_id (idempotent) |
| `dsa_submissions` | Problem ID, status, runtime, pattern tag |
| `capstone_milestones` | Git commit hash, checklist items per day |
| `flashcards` | Front/back, SM-2 fields, source day |
| `flashcard_reviews` | Review history for analytics |

### Practice Engines

| Table | Purpose |
|---|---|
| `dsa_problems` | 150 problems with pattern, difficulty, external URL |
| `sql_drills` | 100 SQL practice areas |
| `system_design_prompts` | 50 prompts with rubric hints |
| `db_design_prompts` | 50 prompts with schema hints |

### AI & Analytics

| Table | Purpose |
|---|---|
| `mentor_interactions` | Query, retrieved chunks, response, latency |
| `roadmap_generations` | Adaptive week plans (JSON) |
| `agent_evaluations` | AI output vs human label (mirrors TaskForge Day 29) |
| `analytics_events` | Time-on-task, feature usage (partitioned by month) |

### Gamification

| Table | Purpose |
|---|---|
| `streaks` | Current count, longest, last_activity_at |
| `badges` | Badge definitions |
| `user_badges` | Earned badges with earned_at |
| `weekly_milestones` | Days 7, 14, 21, 28 completion records |

---

## TaskForge Schema (Capstone Reference)

Learners build a parallel schema in their TaskForge repo. DevForge stores **capstone milestone metadata** only — not the learner's TaskForge data.

TaskForge entities (from Day 30 spec):

```
users → projects (self-FK hierarchy) → tasks
tasks → task_tags → tags
tasks → task_dependencies (DAG)
tasks → action_log
notifications, agent_evaluations
```

Full DDL in [database/schema.sql](../database/schema.sql) under `-- TaskForge reference schema`.

---

## Normalization Notes

| Decision | Justification |
|---|---|
| Separate `quiz_questions` from `days` | Reuse questions across remediation; many-to-many via `day_quiz_questions` |
| `lesson_chunks` separate from `lessons` | RAG re-chunking without duplicating lesson metadata |
| Junction `day_dsa_problems` | Ordered problem list per day with difficulty progression |
| Denormalized `user_analytics_summary` | Materialized view refreshed nightly for dashboard heatmaps |

---

## Constraints & Integrity

- `user_day_progress`: UNIQUE `(user_id, day_number)`
- `quiz_attempts`: UNIQUE `(user_id, quiz_id, attempt_id)` for idempotency
- `flashcards`: CHECK `ease_factor >= 1.3`
- `task_dependencies` (TaskForge): CHECK `task_id != depends_on_task_id`; cycle prevention in application layer

---

## Migration Strategy

- Alembic for all schema changes
- Backward-compatible migrations only in production
- See [database/migrations.md](../database/migrations.md)

---

## Related Documents

- [ER Diagram](07_ER_DIAGRAM.md)
- [Vector Database](15_VECTOR_DATABASE.md)
- [Indexes](../database/indexes.sql)
- [46_FINAL_CAPSTONE.md](46_FINAL_CAPSTONE.md) — TaskForge ERD
