# PWA Architecture

## Overview

DevForge AI ships as a **Progressive Web App** so learners can install it on any device, receive push reminders, and review flashcards offline. The PWA layer is critical for the daily 20-minute flashcard block in the [30-day routine](45_30_DAY_ROADMAP.md).

See also [11_FRONTEND_ARCHITECTURE.md](11_FRONTEND_ARCHITECTURE.md), [29_OFFLINE_SYNC.md](29_OFFLINE_SYNC.md).

---

## PWA Requirements

| Requirement | Implementation |
|---|---|
| Installable | Web App Manifest with icons, theme_color, display: standalone |
| Offline capable | Service worker caches shell + flashcard deck |
| Push notifications | Web Push API + service worker handler |
| Responsive | Mobile-first; 320px–1920px breakpoints |
| Fast | Lighthouse PWA score ≥ 90 |

---

## Architecture

```
┌─────────────────────────────────────────┐
│              Browser Tab                 │
│  ┌─────────────┐    ┌─────────────────┐ │
│  │ React SPA   │◄──►│ Service Worker  │ │
│  │ (Vite build)│    │ (Workbox)       │ │
│  └──────┬──────┘    └────────┬────────┘ │
│         │                    │          │
│  ┌──────▼──────┐    ┌────────▼────────┐ │
│  │ Zustand     │    │ Cache Storage   │ │
│  │ State       │    │ + IndexedDB     │ │
│  └─────────────┘    └─────────────────┘ │
└─────────────────────────────────────────┘
```

---

## Web App Manifest

```json
{
  "name": "DevForge AI",
  "short_name": "DevForge",
  "description": "30-day SWE / AI Engineer interview prep",
  "start_url": "/dashboard",
  "display": "standalone",
  "background_color": "#0f172a",
  "theme_color": "#6366f1",
  "icons": [
    { "src": "/assets/icons/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/assets/icons/icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```

Icons live in [assets/icons/](../assets/icons/).

---

## Service Worker Strategy (Workbox)

| Asset Type | Strategy | Cache Name |
|---|---|---|
| App shell (JS/CSS) | CacheFirst, versioned | `devforge-shell-v1` |
| API: lessons, flashcards | NetworkFirst, 24h max age | `devforge-content-v1` |
| API: progress, quiz submit | NetworkOnly (queue offline) | — |
| Static images | StaleWhileRevalidate | `devforge-images-v1` |
| Fonts | CacheFirst, 30 days | `devforge-fonts-v1` |

**Update flow:** New SW installs in waiting state; prompt user "Update available" before `skipWaiting()`.

---

## IndexedDB (Dexie.js)

Offline data store schema:

```typescript
// db.ts
class DevForgeDB extends Dexie {
  flashcards!: Table<Flashcard, string>;
  pendingReviews!: Table<PendingReview, string>;
  pendingQuizSubmits!: Table<QuizSubmit, string>;
  cachedLessons!: Table<CachedLesson, number>; // day number
}
```

Used by [29_OFFLINE_SYNC.md](29_OFFLINE_SYNC.md) for background sync.

---

## Push Notifications

1. User opts in via `Notification.requestPermission()`.
2. Frontend `POST /notifications/subscribe` with PushSubscription JSON.
3. Backend stores subscription; Celery worker sends daily reminder at user's `preferred_reminder_time`.
4. SW `push` event → show notification → `notificationclick` opens `/dashboard/day/{n}`.

See [28_NOTIFICATION_SYSTEM.md](28_NOTIFICATION_SYSTEM.md).

---

## Install Prompt

- Capture `beforeinstallprompt` event; show custom install banner after Day 1 completion.
- Track install rate in analytics for funnel optimization.

---

## Offline UX Patterns

| Scenario | UX |
|---|---|
| Offline, cached flashcards | Full review flow works; sync on reconnect |
| Offline, no cache for today | Show cached Day N-1 revision + "Connect to load today's lesson" |
| Quiz submit offline | Queue with toast "Saved locally — will submit when online" |
| AI mentor offline | Disabled with explanation; link to cached lesson |

---

## Build & Deploy

- Vite PWA plugin generates SW and manifest at build time.
- CDN serves static assets with long cache headers; SW handles cache busting via hashed filenames.
- See [36_DEPLOYMENT.md](36_DEPLOYMENT.md).

---

## Related Documents

- [Frontend Architecture](11_FRONTEND_ARCHITECTURE.md)
- [Offline Sync](29_OFFLINE_SYNC.md)
- [Notification System](28_NOTIFICATION_SYSTEM.md)
- [Design System](32_DESIGN_SYSTEM.md)
