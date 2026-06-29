# Offline Sync

## Overview

DevForge AI PWA supports **offline flashcard review** and **queued quiz submissions** via IndexedDB and Background Sync API. Core lesson content is cached for recently accessed days.

See [29_OFFLINE_SYNC.md](29_OFFLINE_SYNC.md), [10_PWA_ARCHITECTURE.md](10_PWA_ARCHITECTURE.md), [25_FLASHCARD_ENGINE.md](25_FLASHCARD_ENGINE.md).

---

## Offline-Capable Features

| Feature | Offline | Sync Strategy |
|---|---|---|
| Flashcard review | Full | Background Sync on reconnect |
| Quiz submit | Queue locally | Background Sync |
| Lesson read | Cached days only | NetworkFirst cache |
| DSA problem list | Cached | StaleWhileRevalidate |
| Mentor chat | Disabled | — |
| Progress checkbox | Queue locally | Optimistic + sync |
| Capstone milestone | Queue locally | Background Sync |

---

## IndexedDB Schema (Dexie)

```typescript
flashcards: 'id, user_id, next_review_at'
pendingReviews: '++id, flashcard_id, quality, created_at'
pendingQuizSubmits: '++id, day_number, answers, attempt_id, created_at'
pendingProgress: '++id, day_number, field, created_at'
cachedLessons: 'day_number, content, cached_at'
syncMeta: 'key, value'  // last_sync_at, pending_count
```

---

## Sync Flow

```
1. User action offline → write to pending* table
2. Show toast: "Saved locally — will sync when online"
3. On 'online' event OR Background Sync:
   a. POST /flashcards/sync with batch
   b. POST /quizzes/day/{n}/submit for each pending quiz
   c. PATCH /progress/day/{n} for pending checkboxes
4. On success: delete pending records
5. On conflict: server wins; notify user
```

---

## Conflict Resolution

| Data Type | Strategy |
|---|---|
| Flashcard SM-2 state | Server wins if `updated_at` newer |
| Quiz submit | Idempotent via `attempt_id` — duplicate safe |
| Progress checkbox | Last-write-wins with timestamp |

---

## Cache Policy

- Pre-cache current day + previous 2 days on login
- Pre-cache all due flashcards
- Max cache size: 50 MB (LRU eviction for lessons)

Service worker config in [10_PWA_ARCHITECTURE.md](10_PWA_ARCHITECTURE.md).

---

## UX Indicators

- Offline banner: "You're offline — flashcards available"
- Sync indicator: spinner when queue processing
- Badge on nav: pending sync count

---

## Related Documents

- [10_PWA_ARCHITECTURE.md](10_PWA_ARCHITECTURE.md)
- [25_FLASHCARD_ENGINE.md](25_FLASHCARD_ENGINE.md)
- [30_STATE_MANAGEMENT.md](30_STATE_MANAGEMENT.md)
