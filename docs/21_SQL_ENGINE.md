# SQL Engine

## Overview

The SQL Engine provides **100 practice areas** across 10 categories, aligned with Days 11–14 and reinforced throughout the capstone. Live SQL coding is a common interview format for backend and AI engineer roles.

Source: [resources/sql.md](../resources/sql.md).

See [21_SQL_ENGINE.md](21_SQL_ENGINE.md), [17_LEARNING_ENGINE.md](17_LEARNING_ENGINE.md).

---

## Categories (10 × 10)

| # | Category | Key Skills |
|---|---|---|
| 1 | Basic SELECT/Filtering | WHERE, ORDER BY, simple conditions |
| 2 | Joins | INNER, LEFT, multi-table |
| 3 | Aggregation/GROUP BY | COUNT, SUM, HAVING |
| 4 | Subqueries | Scalar, correlated, EXISTS |
| 5 | Window Functions | RANK, ROW_NUMBER, LAG/LEAD, running totals |
| 6 | String Functions | LIKE, REGEXP, formatting |
| 7 | Date Functions | Streaks, cohorts, date ranges |
| 8 | Set Operations | UNION, INTERSECT, EXCEPT patterns |
| 9 | Self-Joins/Hierarchies | Org charts, recursive CTEs |
| 10 | Optimization & Indexing | EXPLAIN, composite indexes, N+1 fixes |

---

## Platform Integration

- Drill browser at `/sql` with category filters
- Day 11–14 bundles include category-matched drills
- TaskForge capstone requires real SQL for dashboard endpoints

---

## TaskForge SQL Features

| Day | SQL Feature |
|---|---|
| 11 | Postgres migration, core CRUD queries |
| 12 | Aggregation: tasks completed per week, velocity |
| 13 | Window functions: leaderboards, running totals; recursive CTE for project tree |
| 14 | EXPLAIN-driven indexing on 10k+ seeded tasks |

**Dashboard endpoint:** `GET /dashboard/stats` — must use window functions.

---

## Common Interview Questions

- Second-highest salary (subquery or window)
- Customers who never ordered (LEFT JOIN + IS NULL)
- Month-over-month growth (LAG/LEAD)
- RANK vs DENSE_RANK vs ROW_NUMBER
- Duplicate detection and removal

---

## Practice Resources

- LeetCode SQL 50 (free)
- Mode Analytics SQL Tutorial
- PostgreSQL official docs
- SQLBolt, SQL Murder Mystery

See [resources/sql.md](../resources/sql.md), [resources/websites.md](../resources/websites.md).

---

## Related Documents

- [22_DATABASE_ENGINE.md](22_DATABASE_ENGINE.md)
- [19_CAPSTONE_ENGINE.md](19_CAPSTONE_ENGINE.md)
- [24_INTERVIEW_ENGINE.md](24_INTERVIEW_ENGINE.md)
