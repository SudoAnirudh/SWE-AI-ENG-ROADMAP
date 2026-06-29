# Future Scope

## Overview

Post-MVP enhancements for DevForge AI beyond the 30-day curriculum and TaskForge v2 capstone. Prioritized by learner impact and engineering effort.

See [47_FUTURE_SCOPE.md](47_FUTURE_SCOPE.md), [01_PRODUCT_REQUIREMENTS_DOCUMENT.md](01_PRODUCT_REQUIREMENTS_DOCUMENT.md).

---

## Phase 2: Enhanced Learning (Q3 2026)

| Feature | Description | Priority |
|---|---|---|
| Full Week 2–4 daily specs | Generate all 23 remaining days at Week 1 fidelity | P0 |
| Live SQL playground | In-browser Postgres sandbox for SQL drills | P1 |
| In-app DSA code editor | Run Python against test cases (like LeetCode) | P1 |
| Cohort mode | Learn alongside others; opt-in leaderboards | P2 |
| Instructor dashboard | Mentor view of learner progress | P2 |

---

## Phase 3: AI Enhancements (Q4 2026)

| Feature | Description | Priority |
|---|---|---|
| Voice mock interviews | Speech-to-text narration scoring | P2 |
| Personalized difficulty | ML model adjusts DSA difficulty from history | P1 |
| Multi-model routing | Cost-optimized model selection per task | P1 |
| Fine-tuned mentor | Domain-specific model on curriculum corpus | P3 |
| Agentic capstone reviewer | Auto-review TaskForge PRs against rubric | P2 |

---

## Phase 4: Platform Expansion (2027)

| Feature | Description | Priority |
|---|---|---|
| Mobile native apps | React Native sharing PWA backend | P3 |
| Additional tracks | Frontend-focused, ML Engineer, DevOps | P2 |
| Marketplace | Community-contributed daily plans | P3 |
| Enterprise / bootcamp | Multi-tenant admin, SSO, custom branding | P2 |
| Certification | Verifiable completion credential | P2 |

---

## Technical Debt & Infrastructure

| Item | Description |
|---|---|
| OpenTelemetry tracing | Full distributed tracing |
| Multi-region deployment | Active-passive failover |
| Dedicated vector DB | Migrate from pgvector at scale |
| GraphQL API | Optional alternative to REST |
| Real-time collaboration | Study groups with shared progress |

---

## TaskForge v3 Ideas (Learner Extensions)

For graduates who finish Day 30:

- Mobile app for TaskForge
- Team collaboration (shared projects)
- Calendar integration (Google/Outlook)
- Slack/Discord bot for task creation
- Advanced analytics dashboard
- Multi-language support

---

## Research Areas

- **Adaptive spaced repetition** — ML-optimized review scheduling
- **Knowledge tracing** — Bayesian models for mastery estimation
- **LLM evaluation at scale** — Automated rubric scoring reliability
- **Offline-first sync conflicts** — CRDTs for progress state

---

## Success Metrics for Future Phases

| Metric | Phase 2 Target |
|---|---|
| 30-day completion rate | > 40% (vs industry ~10% for MOOCs) |
| Day 30 capstone submission rate | > 60% of starters |
| NPS | > 50 |
| Mock interview self-score improvement | +20% Week 1 → Week 4 |

---

## Related Documents

- [00_PROJECT_OVERVIEW.md](00_PROJECT_OVERVIEW.md)
- [02_IMPLEMENTATION_ROADMAP.md](02_IMPLEMENTATION_ROADMAP.md)
- [46_FINAL_CAPSTONE.md](46_FINAL_CAPSTONE.md)
