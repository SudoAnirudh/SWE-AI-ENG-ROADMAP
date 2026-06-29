# AI Engine

## Overview

The DevForge AI Engine orchestrates all LLM-powered features: RAG tutoring, adaptive roadmap generation, lesson supplementation, code review, mock interview grading, and demonstration agents (mirroring TaskForge Day 28–29). AI is treated as **engineering**, not API calls — with evaluation harnesses, cost controls, and failure modes.

See [14_RAG_ARCHITECTURE.md](14_RAG_ARCHITECTURE.md), [16_PROMPT_LIBRARY.md](16_PROMPT_LIBRARY.md), [prompts/](../prompts/).

---

## Architecture

```
┌──────────────────────────────────────────────────┐
│                  AI Engine                        │
│  ┌────────────┐  ┌────────────┐  ┌─────────────┐ │
│  │ RAG        │  │ Generators │  │ Agents      │ │
│  │ Pipeline   │  │ (roadmap,  │  │ (reviewer,  │ │
│  │            │  │  lesson)   │  │  mentor)    │ │
│  └─────┬──────┘  └─────┬──────┘  └──────┬──────┘ │
│        │               │                 │        │
│  ┌─────▼───────────────▼─────────────────▼──────┐ │
│  │           LLM Router & Cost Controller        │ │
│  └─────────────────────┬─────────────────────────┘ │
└────────────────────────┼───────────────────────────┘
                         │
              ┌──────────▼──────────┐
              │ OpenAI / Anthropic  │
              │ Embedding API       │
              └─────────────────────┘
```

---

## Components

### LLM Router

Routes requests to appropriate model based on task type and cost budget:

| Task | Default Model | Fallback |
|---|---|---|
| Mentor Q&A (RAG) | GPT-4o-mini / Claude Haiku | Cached FAQ |
| Roadmap generation | GPT-4o / Claude Sonnet | Template-based week |
| Code review | GPT-4o | Rule-based lint summary |
| Mock interview grade | GPT-4o | Rubric checklist only |

**Cost controls:**
- Per-user daily token budget (configurable)
- Prompt caching for repeated system prompts
- Model cascading: try cheap model first; escalate if confidence low

### RAG Pipeline

See [14_RAG_ARCHITECTURE.md](14_RAG_ARCHITECTURE.md). Summary:

1. Chunk curriculum (512 tokens, 64 overlap)
2. Embed with `text-embedding-3-small`
3. Retrieve top-5 by cosine similarity
4. Inject into mentor system prompt with citations
5. Stream response via SSE

### Generators

| Generator | Input | Output | Prompt |
|---|---|---|---|
| Roadmap | Week 1 quiz/DSA gaps | 7-day JSON plan | [roadmap-generator.md](../prompts/roadmap-generator.md) |
| Lesson | Topic + day number | Supplementary exercises | [lesson-generator.md](../prompts/lesson-generator.md) |
| Quiz | Day lesson content | 5–10 MC questions | [quiz-generator.md](../prompts/quiz-generator.md) |
| Flashcard | Day cheat sheet | Front/back pairs | [flashcard-generator.md](../prompts/flashcard-generator.md) |
| Interview | Pattern + difficulty | Mock problem + rubric | [interview-generator.md](../prompts/interview-generator.md) |

### Agents

| Agent | Purpose | TaskForge Mirror |
|---|---|---|
| Mentor | Context-aware coaching | — |
| Reviewer | Code review vs weekly checklist | — |
| Planner | Daily schedule optimization | — |
| Triage (demo) | Priority/tags from description | TaskForge Day 29 auto-triage |

---

## Evaluation Harness

Every prompt change must pass evaluation before deploy:

```python
class EvaluationHarness:
    def run(self, agent_fn, golden_set: list[GoldenExample]) -> EvalReport:
        # Score each example: exact match, semantic similarity, or LLM-as-judge
        # Return pass_rate, avg_latency, avg_cost
```

**Golden sets:**
- 10 mentor Q&A pairs with expected citation sources
- 10 triage examples with human-labeled priority/tags
- 5 roadmap generations with required topic coverage

TaskForge learners build the same harness for Day 29.

---

## Failure Modes & Degradation

| Failure | Behavior |
|---|---|
| LLM timeout (30s) | Return cached response or "Try again" with offline lesson link |
| Rate limit hit | Queue request; notify user of delay |
| Vector DB down | Keyword search fallback on lesson titles |
| Invalid JSON from agent | Retry once with stricter prompt; then rule-based default |
| Cost budget exceeded | Disable AI features; core learning still works |

**Interview question:** "What happens if the AI service is down — does the rest of the app still work?" Answer: Yes — lessons, DSA, quizzes, flashcards are non-AI; mentor shows graceful message.

---

## Observability

Log for every AI call:
- `user_id`, `task_type`, `model`, `input_tokens`, `output_tokens`, `latency_ms`, `retrieved_chunk_ids`, `cost_usd`

Dashboards: cost per user/day, p95 latency, eval pass rate over time.

---

## Security

- Never send passwords or PII to LLM beyond display_name
- Sanitize user code submissions before review prompt
- Prompt injection defense: system prompt instructs to ignore override attempts in user content

See [34_SECURITY.md](34_SECURITY.md).

---

## Related Documents

- [RAG Architecture](14_RAG_ARCHITECTURE.md)
- [Vector Database](15_VECTOR_DATABASE.md)
- [Prompt Library](16_PROMPT_LIBRARY.md)
- [18_ROADMAP_GENERATOR.md](18_ROADMAP_GENERATOR.md)
- [46_FINAL_CAPSTONE.md](46_FINAL_CAPSTONE.md) — TaskForge AI features
