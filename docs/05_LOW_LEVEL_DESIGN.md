# Low-Level Design (LLD)

## Purpose

This document specifies internal modules, class responsibilities, algorithms, and interaction patterns for DevForge AI. Complements [04_HIGH_LEVEL_DESIGN.md](04_HIGH_LEVEL_DESIGN.md) and [12_BACKEND_ARCHITECTURE.md](12_BACKEND_ARCHITECTURE.md).

---

## Backend Module Map

```
app/
├── main.py                 # FastAPI app factory, middleware stack
├── api/
│   ├── v1/
│   │   ├── auth.py         # register, login, refresh
│   │   ├── progress.py     # day progress, unlock logic
│   │   ├── lessons.py      # lesson content delivery
│   │   ├── quizzes.py      # submit, score, remediation
│   │   ├── dsa.py          # problem lists, submissions
│   │   ├── capstones.py    # TaskForge milestone tracking
│   │   └── ai.py           # mentor, roadmap proxy
│   └── deps.py             # DI: db session, current_user
├── services/
│   ├── progress_service.py
│   ├── quiz_service.py
│   ├── remediation_service.py
│   ├── streak_service.py
│   └── notification_service.py
├── ai/
│   ├── rag_service.py      # chunk, embed, retrieve, generate
│   ├── roadmap_generator.py
│   ├── lesson_generator.py
│   ├── mentor_service.py
│   └── evaluation_harness.py
├── models/                 # SQLAlchemy ORM
├── schemas/                # Pydantic v2 DTOs
├── repositories/           # data access layer
└── workers/
    ├── tasks.py            # Celery/RQ task definitions
    └── embedding_worker.py
```

---

## Core Services

### ProgressService

**Responsibility:** Track daily completion (theory, DSA, capstone, quiz); enforce unlock rules.

```python
class ProgressService:
    async def get_day_bundle(self, user_id: UUID, day: int) -> DayBundle: ...
    async def mark_complete(self, user_id: UUID, day: int, field: ProgressField) -> None: ...
    async def can_unlock_next_day(self, user_id: UUID, day: int) -> UnlockResult: ...
```

**Unlock logic:**
- All four checkboxes (theory, DSA, capstone, quiz) must be true.
- Quiz score ≥ 80%.
- If same underlying topic failed quiz twice consecutively → block advance; set `remediation_required`.

### QuizService

**Responsibility:** Load questions, score submissions, persist attempts.

- Questions stored in `quiz_questions` with `topic_tag` for remediation grouping.
- Scoring: weighted by difficulty; partial credit disabled for MVP.
- Idempotent submit via client-generated `attempt_id`.

### RemediationService

**Responsibility:** When quiz failures cluster on a topic, inject extra DSA reps and revision flashcards into the next session.

- Reads last 3 attempts grouped by `topic_tag`.
- If ≥ 2 failures on same tag → flag user profile; notify [Learning Engine](17_LEARNING_ENGINE.md).

### RAGService

**Responsibility:** Ground AI mentor answers in curriculum + user history.

**Pipeline:**
1. **Chunk** — Split lesson markdown by heading (512-token target, 64-token overlap).
2. **Embed** — `text-embedding-3-small` (or equivalent); store in `content_embeddings`.
3. **Retrieve** — Cosine similarity top-*k*=5; filter by user's current day ± 2 for relevance.
4. **Generate** — System prompt from [prompts/mentor.md](../prompts/mentor.md); stream tokens.
5. **Log** — Store query, retrieved chunk IDs, response in `mentor_interactions`.

**Failure modes:** LLM timeout → return cached FAQ snippet; vector DB down → keyword fallback on lesson titles.

### RoadmapGenerator

**Responsibility:** Produce adaptive Week 2+ daily plans from Week 1 performance.

**Inputs:** Quiz scores by topic, DSA completion times, self-reported gaps, capstone commit history.

**Output:** JSON matching the 10-field daily spec (see [18_ROADMAP_GENERATOR.md](18_ROADMAP_GENERATOR.md)).

---

## Frontend Module Map

```
src/
├── app/                    # routes (React Router)
├── features/
│   ├── dashboard/
│   ├── lesson/
│   ├── dsa/
│   ├── quiz/
│   ├── flashcards/
│   ├── capstone/
│   ├── mentor/
│   └── mock-interview/
├── components/ui/          # shadcn primitives
├── stores/                 # Zustand slices
├── hooks/
├── lib/api.ts              # typed fetch wrapper
└── sw/                     # service worker (Workbox)
```

See [11_FRONTEND_ARCHITECTURE.md](11_FRONTEND_ARCHITECTURE.md) and [30_STATE_MANAGEMENT.md](30_STATE_MANAGEMENT.md).

---

## Key Algorithms

### Spaced Repetition (Flashcards)

SM-2 variant simplified for MVP:

```
interval' = interval * ease_factor
ease_factor' = max(1.3, ease_factor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)))
```

Quality 0–5 from learner self-rating after reveal. Due cards sorted by `next_review_at`.

### Streak Calculation

- A "learning day" counts if any of: quiz passed, capstone milestone committed, ≥ 1 DSA problem completed.
- Streak breaks after 36-hour gap without activity (timezone-aware on user profile).

### Quiz Remediation Detection

```
for topic in last_3_quiz_attempts.group_by(topic_tag):
    if topic.fail_count >= 2: trigger_remediation(topic)
```

---

## TaskForge LLD Reference (Learner Capstone)

Learners implement analogous modules in TaskForge by Day 30:

| Module | DevForge Equivalent | TaskForge Implementation |
|---|---|---|
| `scheduler.py` | DSA engine scheduling | Heap `(priority, due_date, task_id)` |
| `dependency_graph.py` | — | DAG cycle detection, topological sort |
| `auth.py` | [09_AUTHENTICATION.md](09_AUTHENTICATION.md) | JWT + bcrypt |
| `cache.py` | Redis cache-aside | Project completion % |
| `rag_service.py` | [14_RAG_ARCHITECTURE.md](14_RAG_ARCHITECTURE.md) | "Ask your tasks" |
| `triage_agent.py` | [13_AI_ENGINE.md](13_AI_ENGINE.md) | Auto-triage agent |

Full TaskForge LLD in [46_FINAL_CAPSTONE.md](46_FINAL_CAPSTONE.md).

---

## Error Handling Conventions

| Layer | Pattern |
|---|---|
| API routes | Raise `HTTPException` with structured `detail` code |
| Services | Domain exceptions → mapped in route handlers |
| AI calls | Timeout 30s; retry once with exponential backoff |
| Workers | Dead-letter queue after 3 failures; alert via monitoring |

---

## Related Documents

- [Database Design](06_DATABASE_DESIGN.md)
- [API Specification](08_API_SPECIFICATION.md)
- [AI Engine](13_AI_ENGINE.md)
- [architecture/LLD.md](../architecture/LLD.md)
