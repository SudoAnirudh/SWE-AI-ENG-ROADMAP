# Gamification

## Overview

Gamification maintains learner motivation through streaks, badges, and weekly milestones — without reducing rigor. Every gamified action maps to a real learning outcome.

See [27_GAMIFICATION.md](27_GAMIFICATION.md), [44_WEEKLY_MILESTONES.md](44_WEEKLY_MILESTONES.md).

---

## Streaks

**Learning day definition:** Any of:
- Quiz passed (≥ 80%)
- Capstone milestone committed
- ≥ 1 DSA problem completed

**Rules:**
- Streak increments once per calendar day (user timezone)
- Breaks after 36-hour gap without qualifying activity
- `longest_streak` tracked separately from `current_streak`

**UI:** Flame icon on dashboard; streak freeze (1/month) as future premium feature.

---

## Badges

| Badge | Criteria | Day |
|---|---|---|
| First Steps | Complete Day 1 | 1 |
| DSA Foundation | Complete Day 7 + pass DSA mock | 7 |
| SQL Master | Complete Day 14 + indexed TaskForge | 14 |
| Backend Builder | TaskForge API v1 live | 20 |
| System Thinker | Complete scale design doc | 21 |
| Cloud Deployer | TaskForge on AWS | 25 |
| AI Engineer | RAG + triage agent with eval | 29 |
| Production Ready | Day 30 checklist complete | 30 |
| Perfect Week | All quizzes 100% in a week | Any |
| Streak Champion | 14-day streak | Any |

Stored in `badges` + `user_badges` tables.

---

## Weekly Milestones

Integration checkpoints on Days 7, 14, 21, 28:

| Day | Milestone | Reward |
|---|---|---|
| 7 | Week 1 complete + DSA mock | Badge + Week 2 roadmap unlock |
| 14 | SQL optimized + DSA/SQL mock | Badge |
| 21 | Backend + system design mock | Badge |
| 28 | RAG live + full mock | Badge |

See [44_WEEKLY_MILESTONES.md](44_WEEKLY_MILESTONES.md).

---

## Progress Tracker

Four checkboxes per day (from master roadmap):

| Field | Gamification Tie-in |
|---|---|
| theory_done | Contributes to day completion |
| dsa_done | Streak eligible |
| capstone_done | Streak eligible; badge progress |
| quiz_done | Streak eligible; unlock next day |

---

## Leaderboards (Optional / Future)

- Opt-in anonymous cohort leaderboard
- Ranked by streak, not speed (avoid rushing)
- Disabled by default to reduce anxiety

---

## Anti-Patterns to Avoid

- Don't reward speed over comprehension
- Don't unlock content without quiz pass
- Don't show comparative rankings without opt-in
- Badges must require demonstrated skill, not clicks

---

## Related Documents

- [26_ANALYTICS.md](26_ANALYTICS.md)
- [28_NOTIFICATION_SYSTEM.md](28_NOTIFICATION_SYSTEM.md)
- [44_WEEKLY_MILESTONES.md](44_WEEKLY_MILESTONES.md)
