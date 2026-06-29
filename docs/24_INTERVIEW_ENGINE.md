# Interview Engine

## Overview

The Interview Engine orchestrates **timed mock interviews** on Days 7, 14, 21, 28, and 30 — covering DSA, SQL, system design, behavioral, AI system design, and final project defense. Simulates real interview pressure with self-scoring rubrics.

See [24_INTERVIEW_ENGINE.md](24_INTERVIEW_ENGINE.md), [prompts/interview-generator.md](../prompts/interview-generator.md).

---

## Mock Schedule

| Day | Duration | Format | Focus |
|---|---|---|---|
| 7 | 45 min | DSA | Arrays–Heaps: 2 problems, talk out loud |
| 14 | 60 min | DSA + SQL | 1 DSA + 2 SQL queries on sample schema |
| 21 | 45 min | System Design | One full "design X" prompt end-to-end |
| 28 | 60–75 min | Full | 1 DSA + behavioral + AI system design |
| 30 | 45 min | Project Defense | TaskForge architecture walkthrough + live demo |

---

## Session Flow

```
1. User starts mock from /mock/{type}
2. WebSocket timer syncs countdown
3. Prompt delivered (from bank or AI-generated)
4. User works in embedded editor (DSA/SQL) or text area (design)
5. Optional: record audio narration
6. Submit → AI grading or self-score rubric
7. Results stored in analytics; weak areas flagged
```

---

## Rubrics

### DSA Rubric (per problem)

| Criterion | Weight |
|---|---|
| Clarifying questions asked | 10% |
| Approach stated before coding | 20% |
| Correctness | 30% |
| Time/space complexity stated | 15% |
| Edge cases handled | 15% |
| Code quality | 10% |

### System Design Rubric

| Criterion | Weight |
|---|---|
| Requirements gathering | 15% |
| Capacity estimation | 15% |
| High-level diagram | 20% |
| Deep dive quality | 25% |
| Bottlenecks/failure modes | 15% |
| Communication clarity | 10% |

### Project Defense (Day 30)

Based on [46_FINAL_CAPSTONE.md](46_FINAL_CAPSTONE.md) interview questions:

1. End-to-end flow when user marks task complete
2. Why dependency graph is a DAG; cycle prevention
3. Why heap for scheduler vs sorting
4. RAG hallucination prevention
5. AI service failure degradation
6. Scale to 100K concurrent users
7. Auth flow and JWT validation
8. Cycle detection test edge cases
9. Cache invalidation strategy
10. Next 2-week improvement priority

---

## Behavioral Questions

Standard STAR format prompts:
- "Tell me about a challenging bug you fixed"
- "Describe a project you're proud of" → TaskForge
- "How do you handle conflicting priorities"
- "Tell me about a time you learned something quickly"

---

## AI Grading

`POST /ai/mock-interview/grade` with transcript + rubric → structured feedback.

Fallback: self-score checklist if AI unavailable.

---

## Tips (from Master Roadmap)

- Record yourself (audio enough)
- Narrate thought process out loud
- Ask clarifying questions before diving in
- Trade mocks with another job-seeker for Days 21 and 28 (Pramp-style)

---

## Related Documents

- [20_DSA_ENGINE.md](20_DSA_ENGINE.md)
- [21_SQL_ENGINE.md](21_SQL_ENGINE.md)
- [23_SYSTEM_DESIGN_ENGINE.md](23_SYSTEM_DESIGN_ENGINE.md)
- [46_FINAL_CAPSTONE.md](46_FINAL_CAPSTONE.md)
