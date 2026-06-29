# State Management

## Overview

DevForge AI frontend uses **Zustand** for client state and **TanStack Query** for server state. Sensitive tokens stay in memory; UI preferences persist to localStorage; offline queues use IndexedDB.

See [30_STATE_MANAGEMENT.md](30_STATE_MANAGEMENT.md), [11_FRONTEND_ARCHITECTURE.md](11_FRONTEND_ARCHITECTURE.md).

---

## State Categories

| Category | Tool | Persistence |
|---|---|---|
| Auth (tokens, user) | Zustand `authStore` | Memory only |
| Progress UI (checkboxes) | Zustand `progressStore` | Optimistic + server |
| Flashcard session | Zustand `flashcardStore` | IndexedDB for offline |
| Mentor chat | Zustand `mentorStore` | Session only |
| Server data (lessons, quizzes) | TanStack Query | Cache + SW |
| UI preferences (theme, sidebar) | Zustand `uiStore` | localStorage |

---

## Store Definitions

### authStore

```typescript
interface AuthState {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  login: (tokens: TokenPair) => void;
  logout: () => void;
  refresh: () => Promise<void>;
}
```

### progressStore

```typescript
interface ProgressState {
  dayProgress: Record<number, DayProgress>;
  toggleField: (day: number, field: ProgressField) => void;
  syncFromServer: (data: ProgressResponse) => void;
}
```

Optimistic toggle → API PATCH → rollback on error.

### flashcardStore

Manages current review session: index, showing back, pending ratings queue.

---

## TanStack Query Keys

```typescript
['progress']                    // full tracker
['progress', 'day', dayNumber]  // day bundle
['flashcards', 'due']
['quiz', dayNumber]
['dsa', 'problems', filters]
['analytics', 'summary']
```

Stale times: 5 min for progress; 24h for static content (lessons).

---

## Offline Integration

`useOfflineSync` hook:
- Watches `navigator.onLine`
- Drains IndexedDB pending queues on reconnect
- Updates `syncMeta` in flashcardStore

See [29_OFFLINE_SYNC.md](29_OFFLINE_SYNC.md).

---

## Why Zustand over Redux

- Minimal boilerplate for MVP
- Easy to split stores by feature
- No Provider nesting issues
- Redux Toolkit acceptable for team preference — document migration path

---

## Related Documents

- [11_FRONTEND_ARCHITECTURE.md](11_FRONTEND_ARCHITECTURE.md)
- [29_OFFLINE_SYNC.md](29_OFFLINE_SYNC.md)
- [31_COMPONENT_LIBRARY.md](31_COMPONENT_LIBRARY.md)
