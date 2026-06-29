# UI/UX Guidelines

## Overview

DevForge AI UX prioritizes **focus, clarity, and daily habit formation** for learners spending 4–6 hours per day. Mobile-first responsive design with keyboard shortcuts for power users.

See [33_UI_UX_GUIDELINES.md](33_UI_UX_GUIDELINES.md), [32_DESIGN_SYSTEM.md](32_DESIGN_SYSTEM.md).

---

## Design Principles

1. **One primary action per screen** — Day hub defaults to today's active tab
2. **Progress visibility** — Always show current day, streak, and checklist state
3. **Reduce decision fatigue** — Pre-selected DSA problems; don't make learners browse 150
4. **Honest feedback** — Quiz failures show what was wrong, not just score
5. **Offline grace** — Never block flashcards due to connectivity

---

## Key User Flows

### First Login

```
Register → Set target role → Dashboard (Day 1 unlocked) → Install PWA prompt
```

### Daily Loop

```
Dashboard → Day N → [Flashcards 20min] → Lesson → DSA → Capstone → Quiz → Check off
```

### Remediation

```
Quiz fail → Banner: "Review Graph Cycle Detection before Day 9"
→ Extra flashcards + DSA reps → Retry quiz
```

---

## Information Architecture

```
Dashboard (30-day grid)
├── Day N
│   ├── Lesson
│   ├── DSA (filtered)
│   ├── Capstone (TaskForge spec)
│   ├── Quiz
│   └── Flashcards
├── DSA Browser (all 150)
├── Mentor Chat
├── Mock Interview
├── Analytics
└── Settings
```

---

## Accessibility (WCAG 2.1 AA)

- Color contrast ≥ 4.5:1 for text
- Focus indicators on all interactive elements
- Screen reader labels on icon-only buttons
- Flashcard keyboard navigation documented
- No information conveyed by color alone (badges include text)

---

## Responsive Breakpoints

| Breakpoint | Layout |
|---|---|
| < 640px | Single column; bottom nav; sheet sidebar |
| 640–1024px | Two column dashboard grid |
| > 1024px | Sidebar + main; 7-column day grid |

---

## Empty & Error States

| State | Message Pattern |
|---|---|
| Day locked | "Complete Day N quiz to unlock" |
| Offline no cache | "Connect to load today's lesson. Review flashcards meanwhile." |
| AI unavailable | "Mentor offline — check the lesson for Day N" |
| Quiz failed | "Score 65% — review sections X, Y. Retry available." |

---

## Microcopy Tone

- Direct, encouraging, not patronizing
- Avoid "Congratulations!" on every checkbox
- Use specific topic names: "Review heap operations" not "Study more"
- TaskForge references: "Today's capstone adds your dependency graph"

---

## Related Documents

- [31_COMPONENT_LIBRARY.md](31_COMPONENT_LIBRARY.md)
- [32_DESIGN_SYSTEM.md](32_DESIGN_SYSTEM.md)
- [00_PROJECT_OVERVIEW.md](00_PROJECT_OVERVIEW.md)
