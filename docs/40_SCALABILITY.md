# Scalability

## Overview

DevForge AI is designed for horizontal scaling from MVP (hundreds of users) to growth (100K+ learners). Scalability considerations mirror TaskForge Day 21+ exercises and Day 30 interview questions.

See [40_SCALABILITY.md](40_SCALABILITY.md), [04_HIGH_LEVEL_DESIGN.md](04_HIGH_LEVEL_DESIGN.md).

---

## Scaling Dimensions

| Component | Scale Strategy | Bottleneck Signal |
|---|---|---|
| API servers | Horizontal replicas behind ALB | CPU > 70%, p95 latency rise |
| PostgreSQL | Read replicas, then sharding | Write contention, disk I/O |
| Redis | Cluster mode | Memory > 80% |
| Vector search | pgvector HNSW → dedicated vector DB | Query p95 > 200ms |
| AI service | Separate pool, rate limit, queue | Token budget exceeded |
| Workers | Scale Celery workers | Queue depth > 1000 |
| Static assets | CDN (CloudFront) | Origin bandwidth |

---

## TaskForge Scale Exercise

**"Scale TaskForge to 1M users"** (Day 21):

1. **Estimate:** 1M users, 10% DAU = 100K; peak QPS ~ 5K reads, 500 writes
2. **Breaks first:** Single Postgres write master; in-memory heap per API instance
3. **Fixes:**
   - ALB + 3+ API replicas
   - Redis sorted sets for shared scheduler state
   - Read replicas for dashboard queries
   - Cache RAG embeddings
   - Rate-limit AI endpoints separately
   - Shard by `user_id` if Postgres maxed (future)

See [46_FINAL_CAPSTONE.md](46_FINAL_CAPSTONE.md).

---

## CAP Theorem Tradeoffs

| Feature | Choice | Reason |
|---|---|---|
| Quiz scoring | Consistency | Must not double-count |
| Dashboard stats | Availability + eventual consistency | Stale 10 min acceptable |
| Flashcard sync | Consistency per card | SM-2 state must be correct |
| Leaderboard (future) | Availability | Eventual consistency OK |

---

## Multi-Region (Future)

- Active-passive failover
- RDS cross-region read replica
- CloudFront global edge
- Route 53 health-check failover

Not required for MVP; document as growth path.

---

## Interview Question

**"How would you scale this to 100,000 concurrent users? What breaks first?"**

Expected answer structure:
1. Clarify read vs write ratio
2. Identify current bottlenecks (DB, AI, stateful scheduler)
3. Horizontal API scaling
4. DB read replicas + caching
5. AI queue + rate limiting
6. CDN for static
7. What you'd shard and by what key

---

## Related Documents

- [39_PERFORMANCE.md](39_PERFORMANCE.md)
- [23_SYSTEM_DESIGN_ENGINE.md](23_SYSTEM_DESIGN_ENGINE.md)
- [36_DEPLOYMENT.md](36_DEPLOYMENT.md)
