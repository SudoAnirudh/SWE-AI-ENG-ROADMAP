# Performance

## Overview

DevForge AI performance targets ensure responsive learning UX despite AI latency. Caching, CDN, and query optimization are first-class concerns — taught in curriculum and implemented in platform.

See [39_PERFORMANCE.md](39_PERFORMANCE.md), [40_SCALABILITY.md](40_SCALABILITY.md).

---

## Targets

| Endpoint / Feature | p95 Target |
|---|---|
| Auth, progress, lessons (cached) | < 200 ms |
| Quiz submit | < 300 ms |
| DSA problem list | < 150 ms |
| Analytics summary | < 500 ms |
| AI mentor first token | < 2 s |
| AI mentor full response | < 15 s |
| Flashcard due list | < 100 ms |
| PWA first contentful paint | < 1.5 s |

---

## Frontend Performance

- Code splitting by route (React.lazy)
- CDN for static assets (CloudFront)
- Image optimization (WebP, lazy load)
- Service worker caching for shell
- TanStack Query staleTime to reduce refetch
- Virtualized lists for 150 DSA problems

---

## Backend Performance

### Caching (Redis)

| Key Pattern | TTL | Invalidation |
|---|---|---|
| `progress:{user_id}` | 5 min | On progress PATCH |
| `lesson:{day}` | 24 h | On content publish |
| `dashboard:stats:{user_id}` | 10 min | On quiz/capstone update |
| `analytics:heatmap:{user_id}` | 1 h | Nightly rollup |

Cache-aside pattern. See TaskForge Day 17.

### Database

- Indexes on all FK columns and common filters
- EXPLAIN ANALYZE on dashboard queries
- Connection pooling (asyncpg, pool size 20)
- Read replica for analytics (future)

See [database/indexes.sql](../database/indexes.sql).

### AI

- Cache query embeddings (1h LRU)
- Cache identical FAQ retrieval results
- Don't re-embed unchanged content (content_hash)
- Stream responses (SSE) for perceived latency
- Model cascading: cheap model first

---

## TaskForge Performance (Learner)

Day 14: EXPLAIN-driven indexing on 10k+ seeded tasks.
Day 17: Redis cache for "next due" and project completion %.

Interview: "What's your cache invalidation strategy and worst-case staleness?"

---

## Load Testing

- k6 or locust scripts for API endpoints
- Target: 100 concurrent users, p95 < 500ms
- Run before major releases

---

## Related Documents

- [40_SCALABILITY.md](40_SCALABILITY.md)
- [15_VECTOR_DATABASE.md](15_VECTOR_DATABASE.md)
- [36_DEPLOYMENT.md](36_DEPLOYMENT.md)
