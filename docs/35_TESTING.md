# Testing

## Overview

DevForge AI testing strategy covers unit, integration, E2E, and AI evaluation tests. TaskForge capstone requires learners to test core paths — reinforcing the weekly code review checklist.

See [35_TESTING.md](35_TESTING.md), [42_DEVELOPMENT_GUIDELINES.md](42_DEVELOPMENT_GUIDELINES.md).

---

## Test Pyramid

```
        ┌─────────┐
        │  E2E    │  Playwright — critical user flows
        ├─────────┤
        │ Integr. │  pytest + TestClient — API endpoints
        ├─────────┤
        │  Unit   │  pytest, Vitest — services, components
        └─────────┘
```

---

## Backend Tests (pytest)

| Layer | Target | Example |
|---|---|---|
| Unit | Services | `ProgressService.can_unlock_next_day()` |
| Unit | AI | `RAGService.chunk_content()` |
| Integration | API | `POST /quizzes/day/1/submit` → 200 + score |
| Integration | Auth | Login → access protected route |

**Fixtures:** Test DB (PostgreSQL or SQLite), factory-boy for users/progress.

**Coverage target:** 80% on services; 100% on auth and quiz scoring.

---

## Frontend Tests (Vitest + RTL)

| Target | Example |
|---|---|
| Components | FlashcardDeck flip + keyboard |
| Hooks | useDayBundle loading states |
| Stores | authStore login/logout |

---

## E2E Tests (Playwright)

Critical flows:
1. Register → login → view Day 1
2. Complete quiz → unlock Day 2
3. Flashcard review session
4. Offline flashcard → reconnect sync
5. Mentor chat (mock LLM)

Run in CI on every PR.

---

## AI Evaluation Tests

Not traditional unit tests — golden set regression:

```python
def test_mentor_grounding():
    report = harness.run(mentor_fn, golden_qa_set)
    assert report.groundedness >= 0.9
```

Run on prompt changes before deploy. See [13_AI_ENGINE.md](13_AI_ENGINE.md).

---

## TaskForge Testing (Learner)

Weekly checklist requires:
- Happy path + one edge case per endpoint
- Cycle detection: empty graph, single node, multi-node cycle
- Scheduler: empty heap, all completed, priority ties
- Auth: expired token, wrong role

Day 29: 10-example evaluation harness for triage agent.

---

## CI Integration

See [37_CI_CD.md](37_CI_CD.md):
- PR: lint + unit + integration + E2E (smoke)
- Main: full E2E + AI eval suite

---

## Related Documents

- [37_CI_CD.md](37_CI_CD.md)
- [42_DEVELOPMENT_GUIDELINES.md](42_DEVELOPMENT_GUIDELINES.md)
- [43_CODING_STANDARDS.md](43_CODING_STANDARDS.md)
