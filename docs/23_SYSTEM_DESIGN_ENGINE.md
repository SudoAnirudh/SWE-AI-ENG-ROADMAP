# System Design Engine

## Overview

The System Design Engine provides **50 interview prompts**, guided design exercises on Days 21–23, and TaskForge scale documentation. Teaches tradeoff thinking, not memorized architectures.

Source: [resources/system-design.md](../resources/system-design.md).

See [23_SYSTEM_DESIGN_ENGINE.md](23_SYSTEM_DESIGN_ENGINE.md), [04_HIGH_LEVEL_DESIGN.md](04_HIGH_LEVEL_DESIGN.md).

---

## 50 System Design Prompts (Categories)

| Category | Examples |
|---|---|
| Infrastructure | URL shortener, rate limiter, key-value store, distributed cache |
| Social/Content | News feed, chat app, Twitter, recommendation engine |
| Commerce | Ticket booking, payment processing, flash sale inventory |
| Media | Video streaming, CDN, web crawler |
| Platform | Multi-tenant SaaS, logging/monitoring, job scheduler |
| AI/ML | AI chat assistant with RAG, rate limits, cost control (#50) |

Full list in source reference and [resources/system-design.md](../resources/system-design.md).

---

## Design Exercise Framework

For each prompt (45 minutes in mock):

1. **Requirements** (5 min) — functional + non-functional; ask clarifying questions
2. **Capacity estimate** (5 min) — users, QPS, storage, bandwidth
3. **High-level design** (10 min) — boxes and arrows
4. **Deep dive** (15 min) — one component in detail
5. **Bottlenecks & failure modes** (10 min) — what breaks first?

---

## TaskForge Scale Exercise (Day 21)

Write-up: **"Scale TaskForge to 1M users"**

Cover:
- Capacity estimation (DAU, QPS, storage)
- Current bottlenecks (single Postgres, in-memory heap)
- Load balancer + API replicas
- Redis for shared scheduler state (sorted sets)
- Read replicas for dashboard queries
- CDN for static assets
- AI service isolation and rate limiting

See [40_SCALABILITY.md](40_SCALABILITY.md), [46_FINAL_CAPSTONE.md](46_FINAL_CAPSTONE.md).

---

## Mock Schedule

| Day | Mock Type |
|---|---|
| 21 | System design mock (45 min) — one full prompt |
| 23 | 2 timed design exercises (no new TaskForge code) |
| 28 | Full mock includes AI system design question |

---

## Key Concepts Reference

| Concept | One-Line Summary |
|---|---|
| CAP | Pick 2 of Consistency, Availability, Partition tolerance |
| Cache-aside | App checks cache → miss → DB → populate cache |
| Consistent hashing | Minimal key redistribution when nodes added |
| Read replica | Scale reads; replication lag tradeoff |
| Idempotent API | Same request twice = same effect (payment retries) |

---

## Resources

- *Designing Data-Intensive Applications* — Kleppmann
- ByteByteGo, Gaurav Sen (YouTube)
- [system-design-primer](https://github.com/donnemartin/system-design-primer)

See [resources/system-design.md](../resources/system-design.md), [resources/books.md](../resources/books.md).

---

## Related Documents

- [04_HIGH_LEVEL_DESIGN.md](04_HIGH_LEVEL_DESIGN.md)
- [40_SCALABILITY.md](40_SCALABILITY.md)
- [24_INTERVIEW_ENGINE.md](24_INTERVIEW_ENGINE.md)
