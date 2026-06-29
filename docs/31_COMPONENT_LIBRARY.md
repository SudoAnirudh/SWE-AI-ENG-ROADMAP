# Component Library

## Overview

DevForge AI UI builds on **shadcn/ui** primitives (Radix UI + Tailwind). Custom learning-specific components extend the base library. All components are documented in Storybook (future) and follow [32_DESIGN_SYSTEM.md](32_DESIGN_SYSTEM.md).

See [31_COMPONENT_LIBRARY.md](31_COMPONENT_LIBRARY.md), [11_FRONTEND_ARCHITECTURE.md](11_FRONTEND_ARCHITECTURE.md).

---

## Base Components (shadcn/ui)

| Component | Usage |
|---|---|
| Button | Primary actions, quiz submit |
| Card | Day cards, lesson sections |
| Dialog | Confirmations, mock interview start |
| Tabs | Daily hub (lesson/dsa/capstone/quiz) |
| Progress | Day completion, quiz score |
| Badge | Topic tags, streak, difficulty |
| Toast | Sync status, quiz results |
| Sheet | Mobile navigation |
| Input / Textarea | Capstone commit hash, mentor chat |
| Select | DSA filter, settings |

Located in `src/components/ui/`.

---

## Custom Components

### DayCard

30-day calendar grid item. Shows topic color, four checkbox states, lock icon for future days.

```tsx
<DayCard day={7} topic="Heaps" progress={...} locked={false} />
```

### ProgressRing

Circular progress for daily completion (0–4 checkboxes).

### TopicBadge

Color-coded badge for topic slug (`dsa`, `sql`, `system-design`, etc.).

### FlashcardDeck

Flip animation, keyboard handlers (Space, 1–5), progress counter.

### QuizQuestion

MC question with immediate feedback mode post-submit.

### MentorMessage

Chat bubble with citation chips linking to lesson sections.

### MockInterviewTimer

Countdown synced via WebSocket; color shifts at 5 min remaining.

### PatternHeatmap

15×1 grid showing DSA pattern proficiency (analytics page).

### CapstoneChecklist

Interactive checklist for daily TaskForge increment + commit input.

---

## Composition Patterns

- **Feature folders** own their components; shared ones in `components/shared/`
- Props typed with TypeScript interfaces
- No business logic in presentational components — use hooks
- Accessibility: Radix primitives provide ARIA; custom components add labels

---

## Theming

Components consume CSS variables from design system:

```css
--primary: 239 84% 67%;    /* indigo */
--topic-dsa: 262 83% 58%;  /* purple */
--topic-sql: 199 89% 48%;  /* cyan */
```

See [32_DESIGN_SYSTEM.md](32_DESIGN_SYSTEM.md).

---

## Related Documents

- [32_DESIGN_SYSTEM.md](32_DESIGN_SYSTEM.md)
- [33_UI_UX_GUIDELINES.md](33_UI_UX_GUIDELINES.md)
- [11_FRONTEND_ARCHITECTURE.md](11_FRONTEND_ARCHITECTURE.md)
