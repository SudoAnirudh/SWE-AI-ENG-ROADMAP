# Database Engine

## Overview

The Database Engine covers **schema design interview preparation** — 50 prompts plus hands-on TaskForge ERD work on Days 15–17. Distinct from the SQL Engine (query syntax); focuses on modeling, normalization, and tradeoffs.

Source: [resources/system-design.md](../resources/system-design.md) (DB section), `files/02_REFERENCE_LISTS.md`.

See [22_DATABASE_ENGINE.md](22_DATABASE_ENGINE.md), [06_DATABASE_DESIGN.md](06_DATABASE_DESIGN.md).

---

## 50 Database Design Prompts (Sample)

1. Design schema for ride-sharing app (Uber-style)
2. Social media: posts, likes, comments
3. Explain 1NF, 2NF, 3NF with violation examples
4. When to deliberately denormalize
5. Many-to-many modeling with junction tables
6. E-commerce order system with inventory
7. ACID properties with real-world examples
8. Primary key vs unique key vs foreign key
9. Soft deletes: tradeoffs
10. Nested comment threads
... (full list in source reference)

Categories: normalization, relationships, concurrency, multi-tenancy, time-series, audit logging, GDPR, sharding.

---

## TaskForge Schema Evolution

| Day | Design Work |
|---|---|
| 15 | Full ERD, 3NF normalization pass |
| 16 | Transaction boundaries, race condition fixes |
| 17 | Redis cache + denormalized read model |

Final ERD:
```
users → projects (self-FK) → tasks
tasks → task_tags → tags
tasks → task_dependencies (DAG)
tasks → action_log
notifications, agent_evaluations
```

See [07_ER_DIAGRAM.md](07_ER_DIAGRAM.md), [database/schema.sql](../database/schema.sql).

---

## Design Principles Taught

| Principle | Application |
|---|---|
| Normalize to 3NF | Avoid update anomalies |
| Denormalize for reads | Dashboard cache tables |
| Junction tables | Many-to-many (tasks ↔ tags) |
| UUID PKs | Safe for distributed/offline |
| Soft deletes | `deleted_at` with query filters |
| Audit log | `action_log` append-only |

---

## Interview Framework

For "design a database for X":

1. **Clarify entities** — nouns in requirements
2. **Relationships** — 1:1, 1:N, M:N
3. **Constraints** — uniqueness, FK, check constraints
4. **Access patterns** — read-heavy vs write-heavy
5. **Scale considerations** — indexing, sharding (mention, don't over-engineer)
6. **Draw ERD** — dbdiagram.io

---

## Related Documents

- [21_SQL_ENGINE.md](21_SQL_ENGINE.md)
- [07_ER_DIAGRAM.md](07_ER_DIAGRAM.md)
- [46_FINAL_CAPSTONE.md](46_FINAL_CAPSTONE.md)
