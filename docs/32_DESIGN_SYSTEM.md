# Design System

## Overview

DevForge AI design system defines typography, color, spacing, and component tokens for a focused, professional learning experience. Built on **Tailwind CSS** with CSS custom properties for theming.

See [32_DESIGN_SYSTEM.md](32_DESIGN_SYSTEM.md), [33_UI_UX_GUIDELINES.md](33_UI_UX_GUIDELINES.md), [assets/](../assets/).

---

## Typography

| Token | Font | Usage |
|---|---|---|
| `--font-sans` | Inter, system-ui | UI text |
| `--font-mono` | JetBrains Mono, Fira Code | Code blocks, DSA |

| Scale | Size | Usage |
|---|---|---|
| `text-xs` | 12px | Badges, metadata |
| `text-sm` | 14px | Secondary text |
| `text-base` | 16px | Body |
| `text-lg` | 18px | Section headers |
| `text-xl` | 20px | Page titles |
| `text-2xl` | 24px | Dashboard header |

---

## Color Palette

### Base (Dark Mode Default)

| Token | HSL | Usage |
|---|---|---|
| `--background` | 222 47% 11% | Page background |
| `--foreground` | 210 40% 98% | Primary text |
| `--primary` | 239 84% 67% | CTAs, links |
| `--secondary` | 217 33% 17% | Cards |
| `--muted` | 217 33% 17% | Disabled |
| `--destructive` | 0 84% 60% | Errors |
| `--success` | 142 76% 36% | Quiz pass |

### Topic Colors

| Topic | Color | Hex approx |
|---|---|---|
| Fundamentals | Slate | `#64748b` |
| DSA | Purple | `#9333ea` |
| SQL | Cyan | `#0891b2` |
| DB Design | Teal | `#0d9488` |
| Backend | Blue | `#2563eb` |
| System Design | Orange | `#ea580c` |
| Distributed | Amber | `#d97706` |
| AWS | Yellow | `#ca8a04` |
| Docker/K8s | Sky | `#0284c7` |
| AI | Pink | `#db2777` |

Used in DayCard borders and TopicBadge.

---

## Spacing & Layout

- Base unit: 4px (Tailwind default)
- Content max-width: `max-w-4xl` for lessons; `max-w-7xl` for dashboard
- Sidebar: 256px desktop; sheet on mobile
- Card padding: `p-6`
- Section gap: `space-y-6`

---

## Icons

- **Lucide React** icon set
- Custom app icons in [assets/icons/](../assets/icons/) (192, 512 PNG)
- Logo in [assets/logos/](../assets/logos/)

---

## Code Blocks

- Syntax highlighting: Shiki or Prism
- Theme: GitHub Dark Dimmed
- Copy button on hover
- Line numbers for exercise templates

---

## Motion

- Card flip (flashcards): 300ms ease
- Page transitions: fade 150ms
- Toast slide-in: 200ms
- Respect `prefers-reduced-motion`

---

## Related Documents

- [31_COMPONENT_LIBRARY.md](31_COMPONENT_LIBRARY.md)
- [33_UI_UX_GUIDELINES.md](33_UI_UX_GUIDELINES.md)
- [10_PWA_ARCHITECTURE.md](10_PWA_ARCHITECTURE.md)
