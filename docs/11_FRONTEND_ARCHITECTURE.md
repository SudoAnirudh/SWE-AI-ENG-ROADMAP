# Frontend Architecture

## Overview

DevForge AI frontend is a **React 18 + TypeScript** SPA built with **Vite**, styled with **Tailwind CSS** and **shadcn/ui**. It is packaged as a PWA with offline flashcard support. State management uses **Zustand** with optional persistence for non-sensitive UI preferences.

See [10_PWA_ARCHITECTURE.md](10_PWA_ARCHITECTURE.md), [30_STATE_MANAGEMENT.md](30_STATE_MANAGEMENT.md), [31_COMPONENT_LIBRARY.md](31_COMPONENT_LIBRARY.md).

---

## Directory Structure

```
src/
├── main.tsx                 # React root, providers
├── app/
│   ├── routes.tsx           # React Router v6 route tree
│   └── layouts/
│       ├── AppLayout.tsx    # Sidebar + header
│       └── AuthLayout.tsx   # Login/register
├── features/
│   ├── auth/
│   ├── dashboard/           # 30-day calendar, progress tracker
│   ├── lesson/              # Theory, exercises, objectives
│   ├── dsa/                 # Problem list, external links
│   ├── quiz/                # End-of-day assessment
│   ├── flashcards/          # SM-2 review UI
│   ├── capstone/            # TaskForge spec + milestone form
│   ├── mentor/              # RAG chat (SSE streaming)
│   ├── mock-interview/      # Timed mock sessions
│   └── analytics/           # Heatmaps, streaks
├── components/
│   ├── ui/                  # shadcn primitives
│   └── shared/              # ProgressRing, DayCard, TopicBadge
├── stores/
│   ├── authStore.ts
│   ├── progressStore.ts
│   ├── flashcardStore.ts
│   └── mentorStore.ts
├── hooks/
│   ├── useDayBundle.ts
│   ├── useOfflineSync.ts
│   └── useSSE.ts
├── lib/
│   ├── api.ts               # Typed fetch + auth interceptor
│   ├── queryClient.ts       # TanStack Query config
│   └── utils.ts
└── types/
    └── api.d.ts             # Generated from OpenAPI
```

---

## Routing

| Path | Feature | Auth |
|---|---|---|
| `/login`, `/register` | Auth | Public |
| `/dashboard` | Calendar overview | Required |
| `/day/:n` | Daily hub (tabs: lesson, dsa, capstone, quiz) | Required |
| `/day/:n/flashcards` | Spaced repetition | Required |
| `/dsa` | Full problem browser | Required |
| `/mentor` | AI mentor chat | Required |
| `/mock/:type` | Mock interview | Required |
| `/analytics` | Progress analytics | Required |
| `/settings` | Profile, notifications | Required |

**Lazy loading:** Feature routes code-split via `React.lazy()`; shell preloaded.

---

## Data Fetching

**TanStack Query** for server state:

```typescript
// hooks/useDayBundle.ts
export function useDayBundle(day: number) {
  return useQuery({
    queryKey: ['progress', 'day', day],
    queryFn: () => api.get<DayBundle>(`/progress/day/${day}`),
    staleTime: 5 * 60 * 1000,
  });
}
```

**Optimistic updates** on progress checkbox toggles; rollback on error.

**SSE streaming** for mentor chat via `useSSE` hook parsing `text/event-stream`.

---

## Feature Highlights

### Dashboard

- 30-day grid with topic color coding
- Four-checkbox progress per day (theory, DSA, capstone, quiz)
- Streak badge, next mock interview countdown

### Daily Hub

Tabbed interface:
1. **Lesson** — Markdown renderer (react-markdown + syntax highlighting)
2. **DSA** — Filtered problem list with external LeetCode links
3. **Capstone** — TaskForge increment spec + commit hash input
4. **Quiz** — 5–10 questions; immediate feedback on submit

### Mentor Chat

- Message list with citation chips linking to lesson sections
- Streaming token display
- "Ask about today's topic" quick prompts

---

## Auth Integration

- Access token in memory (Zustand `authStore`)
- Refresh token in HttpOnly cookie (set by API)
- `api.ts` interceptor: on 401 → attempt refresh → retry once → redirect to login
- Protected routes via `<RequireAuth>` wrapper

---

## Accessibility

- WCAG 2.1 AA target
- Keyboard navigation for flashcard review (Space = flip, 1–5 = rate)
- Focus management on route transitions
- See [33_UI_UX_GUIDELINES.md](33_UI_UX_GUIDELINES.md)

---

## Testing

- **Unit:** Vitest + React Testing Library for components
- **E2E:** Playwright for critical flows (login → day 1 quiz → flashcard review)
- See [35_TESTING.md](35_TESTING.md)

---

## Related Documents

- [PWA Architecture](10_PWA_ARCHITECTURE.md)
- [State Management](30_STATE_MANAGEMENT.md)
- [Component Library](31_COMPONENT_LIBRARY.md)
- [Design System](32_DESIGN_SYSTEM.md)
