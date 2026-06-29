# Notification System

## Overview

DevForge AI sends **daily learning reminders**, mock interview alerts, streak-at-risk warnings, and remediation notices via Web Push (PWA) and optional email.

See [28_NOTIFICATION_SYSTEM.md](28_NOTIFICATION_SYSTEM.md), [10_PWA_ARCHITECTURE.md](10_PWA_ARCHITECTURE.md).

---

## Notification Types

| Type | Trigger | Channel |
|---|---|---|
| Daily reminder | User's `preferred_reminder_time` | Push |
| Streak at risk | 30h since last activity | Push |
| Mock interview due | Days 7, 14, 21, 28, 30 | Push + in-app |
| Remediation required | 2 quiz failures on topic | In-app banner |
| Weekly milestone | Day 7/14/21/28 complete | Push + badge |
| Capstone nudge | No commit in 48h | Push (opt-in) |

---

## Architecture

```
Scheduler (Celery Beat)
    │
    ▼
NotificationService
    │
    ├─► Push: Web Push API → Service Worker
    ├─► Email: SendGrid/SES (future)
    └─► In-app: WebSocket or polling
```

TaskForge Day 20: learners build async notification dispatch — parallel pattern.

---

## Push Subscription Flow

```
1. User enables notifications in Settings
2. SW: pushManager.subscribe(VAPID key)
3. POST /notifications/subscribe { subscription JSON }
4. Store in push_subscriptions table
5. Daily cron: query users where local_time = reminder_time
6. Send push payload → SW shows notification
7. Click → open /dashboard/day/{current_day}
```

---

## Payload Format

```json
{
  "title": "Day 8: Graphs",
  "body": "Task dependency graphs await. 4 blocks, ~5 hours.",
  "icon": "/assets/icons/icon-192.png",
  "data": { "url": "/day/8" }
}
```

---

## User Preferences

| Setting | Default |
|---|---|
| Daily reminder | On, 8:00 AM local |
| Streak warnings | On |
| Mock interview alerts | On |
| Capstone nudges | Off |
| Email digest | Off |

Stored in `user_preferences`.

---

## Background Worker

TaskForge pattern (Day 20): notifications dispatched asynchronously via Redis queue — never block API request thread.

DevForge uses same pattern for push dispatch and email.

---

## Related Documents

- [10_PWA_ARCHITECTURE.md](10_PWA_ARCHITECTURE.md)
- [27_GAMIFICATION.md](27_GAMIFICATION.md)
- [12_BACKEND_ARCHITECTURE.md](12_BACKEND_ARCHITECTURE.md)
