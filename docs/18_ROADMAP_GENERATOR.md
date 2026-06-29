# Roadmap Generator

## Overview

The Roadmap Generator produces **adaptive Week 2+ daily plans** calibrated to each learner's Week 1 performance. Week 1 is fixed (full 10-field daily spec in source curriculum); Weeks 2–4 start as topic skeletons and expand on demand via AI.

See [45_30_DAY_ROADMAP.md](45_30_DAY_ROADMAP.md), [prompts/roadmap-generator.md](../prompts/roadmap-generator.md), [18_ROADMAP_GENERATOR.md](18_ROADMAP_GENERATOR.md).

---

## Inputs

| Input | Source | Weight |
|---|---|---|
| Quiz scores by topic_tag | QuizService | High |
| DSA completion times | DSAService | Medium |
| Failed quiz topics (consecutive) | RemediationService | High |
| Capstone commit history | CapstoneService | Medium |
| Self-reported gaps | User profile | Low |
| Target role (SWE / AI Engineer) | User preferences | Medium |

---

## Output Schema

Each generated day matches the 10-field daily spec:

```json
{
  "day_number": 8,
  "topic": "Graphs (BFS/DFS)",
  "phase": "DSA",
  "learning_objectives": ["..."],
  "theory_summary": "...",
  "hands_on_exercise": "...",
  "dsa_problems": [{ "slug": "...", "difficulty": "medium" }],
  "taskforge_increment": "Task dependency graph + cycle detection",
  "flashcard_topics": ["..."],
  "quiz_topic_tags": ["graph-bfs", "graph-cycle"],
  "estimated_hours": 5
}
```

---

## Generation Flow

```
1. User completes Day 7 (Weekly Milestone 1)
2. Frontend triggers POST /roadmap/generate { "start_day": 8, "end_day": 14 }
3. RoadmapGenerator aggregates Week 1 performance
4. LLM generates 7-day plan with prompt template
5. Validate JSON schema; retry on failure
6. Store in roadmap_generations table
7. Return to user for review/accept
```

**Human in the loop:** User can accept, edit, or request regeneration with notes.

---

## Adaptation Rules

| Signal | Adaptation |
|---|---|
| Failed heaps quiz twice | Add extra heap problems Day 8; extend graph theory |
| Blazed through arrays | Skip easy reps; add medium/hard earlier |
| No capstone commits Days 5–6 | Reduce Day 8 scope; add setup time block |
| AI Engineer role | Weight Days 28–29 content in Week 4 preview |

---

## Fixed vs Adaptive

| Days | Mode |
|---|---|
| 1–7 | Fixed (source: `files/03_WEEK1_DAYS_1-7.md`) |
| 8–30 | Topic skeleton fixed; daily depth adaptive |
| 30 | Fixed capstone spec ([46_FINAL_CAPSTONE.md](46_FINAL_CAPSTONE.md)) |

Topic skeleton from [files/04_WEEKS_2-4_OUTLINE_AND_FINAL_CAPSTONE.md](../../files/04_WEEKS_2-4_OUTLINE_AND_FINAL_CAPSTONE.md).

---

## Evaluation

- Generated plans must cover all topic skeleton items for the week
- DSA problems must exist in `dsa_problems` table
- TaskForge increments must match calendar in [45_30_DAY_ROADMAP.md](45_30_DAY_ROADMAP.md)
- Human review sample: 10% of generations

---

## Related Documents

- [Learning Engine](17_LEARNING_ENGINE.md)
- [Prompt Library](16_PROMPT_LIBRARY.md)
- [AI Engine](13_AI_ENGINE.md)
