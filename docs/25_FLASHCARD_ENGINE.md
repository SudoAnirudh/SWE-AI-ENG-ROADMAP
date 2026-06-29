# Flashcard Engine

## Overview

The Flashcard Engine implements **spaced repetition** for daily cheat-sheet review — the first 20-minute block of each learning day. Supports offline review via PWA and syncs SM-2 state on reconnect.

See [25_FLASHCARD_ENGINE.md](25_FLASHCARD_ENGINE.md), [29_OFFLINE_SYNC.md](29_OFFLINE_SYNC.md), [prompts/flashcard-generator.md](../prompts/flashcard-generator.md).

---

## Spaced Repetition (SM-2 Variant)

After each review, learner rates recall quality 0–5:

| Quality | Meaning |
|---|---|
| 0 | Complete blackout |
| 1 | Wrong; remembered on reveal |
| 2 | Wrong; easy on reveal |
| 3 | Correct with difficulty |
| 4 | Correct with hesitation |
| 5 | Perfect recall |

**Update rules:**
```
if quality >= 3:
    interval = interval * ease_factor (first: 1 day, second: 6 days)
    ease_factor = max(1.3, ease_factor + (0.1 - (5-quality)*(0.08 + (5-quality)*0.02)))
else:
    interval = 1  # reset
next_review_at = now + interval days
```

---

## Card Sources

| Source | When Generated |
|---|---|
| Day lesson key concepts | End of each day |
| DSA pattern summaries | After pattern introduction |
| SQL syntax reminders | Days 11–14 |
| System design one-liners | Days 21–23 |
| Remediation cards | After quiz failure on topic |

Generated via AI from lesson content or curated templates.

---

## Daily Review Flow

```
1. GET /flashcards/due → sorted by next_review_at
2. Show front → user reveals back
3. User rates 0–5
4. POST /flashcards/{id}/review { quality }
5. Repeat until due queue empty or 20 min elapsed
6. Mark flashcard block complete in progress tracker
```

---

## Offline Support

- Due cards cached in IndexedDB on last online session
- Reviews queued in `pendingReviews` table
- Background sync on reconnect: `POST /flashcards/sync`

See [10_PWA_ARCHITECTURE.md](10_PWA_ARCHITECTURE.md).

---

## UI/UX

- Keyboard: Space = flip, 1–5 = rate, → = next
- Progress bar: "12 of 20 due"
- Streak integration: review session counts toward learning day

See [33_UI_UX_GUIDELINES.md](33_UI_UX_GUIDELINES.md).

---

## Analytics

Track: cards reviewed/day, average quality by topic, retention rate (% quality ≥ 4), overdue card backlog.

Feeds remediation: low retention on "graph" topic → extra graph flashcards.

---

## Related Documents

- [17_LEARNING_ENGINE.md](17_LEARNING_ENGINE.md)
- [29_OFFLINE_SYNC.md](29_OFFLINE_SYNC.md)
- [26_ANALYTICS.md](26_ANALYTICS.md)
