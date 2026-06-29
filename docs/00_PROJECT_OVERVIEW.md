# DevForge AI — Project Overview

## Vision

DevForge AI is a **personalized, AI-augmented learning platform** that takes a software engineering or AI engineering candidate from fundamentals to interview-ready in 30 days. Unlike static courseware, DevForge generates adaptive daily plans, evaluates progress, surfaces knowledge gaps, and coaches learners through a single integrated capstone project — **TaskForge** — that becomes their portfolio centerpiece.

> **One artifact, one story:** By Day 30, every learner ships TaskForge v2 — a deployed, full-stack, AI-integrated task management platform they can defend in any technical interview.

---

## Goals

### Primary Goals

1. **Structured mastery** — Cover 10 core topics in dependency order: Programming Fundamentals → DSA → SQL → DB Design → Backend → System Design → Distributed Systems → AWS → Docker/K8s → AI System Design.
2. **Daily accountability** — Each day delivers theory, DSA reps, a capstone increment, flashcards, and an end-of-day quiz (≥80% pass threshold).
3. **Interview readiness** — Mock interviews on Days 7, 14, 21, 28, and 30; 150 DSA problems, 100 SQL drills, 50 DB design + 50 system design prompts.
4. **AI differentiation** — RAG-based Q&A, auto-triage agents, prompt engineering, and evaluation harnesses — tested as *engineering*, not API calls.

### Secondary Goals

- Deliver as a **Progressive Web App** with offline flashcard/revision support
- Gamify progress (streaks, milestones, badges) without sacrificing rigor
- Provide an extensible prompt library for content generation at scale

---

## Personas

### 1. Alex — CS Student (Primary)

- **Background:** Final-year CS student targeting FAANG-tier internships
- **Pain:** Overwhelmed by scattered resources; starts 30-day plans but abandons by Day 6
- **Needs:** One unified project, daily structure, spaced repetition, mock interviews
- **Success metric:** Ships TaskForge v2, passes 2 timed DSA mocks, can whiteboard system design

### 2. Priya — Career Switcher

- **Background:** 3 years in non-tech role, completed a bootcamp, targeting backend/AI engineer roles
- **Pain:** Weak on DSA and system design; strong motivation but inconsistent schedule
- **Needs:** Remediation loops when quiz scores drop; flexible 4–6 hour daily blocks
- **Success metric:** Completes Week 1 without skipping DSA reps; SQL live-coding confidence

### 3. Marcus — Self-Taught Developer

- **Background:** Built side projects with LLMs; weak on fundamentals (SQL, DB design, deployment)
- **Pain:** Can prompt an LLM but can't explain RAG architecture or defend schema choices
- **Needs:** AI system design depth; production deployment experience
- **Success metric:** RAG + agent features in TaskForge with evaluation harness; AWS deployment

### 4. Instructor / Content Admin (Secondary)

- **Background:** Technical mentor or platform operator
- **Needs:** Generate Week 2+ daily plans calibrated to learner struggles; audit progress analytics
- **Success metric:** Adaptive roadmap generation; cohort completion rates

---

## Features

### Core Learning Features

| Feature | Description |
|---|---|
| **30-Day Roadmap** | Calendar with topic, phase, and TaskForge increment per day |
| **Daily Lessons** | Theory + hands-on exercises + 10-field daily breakdown |
| **DSA Engine** | 150 problems by pattern, Easy → Medium → Hard progression |
| **SQL Engine** | 100 practice areas across 10 categories |
| **Capstone Builder** | Incremental TaskForge features tied to each day's topic |
| **Flashcard Engine** | Spaced repetition from previous day's cheat sheets |
| **Quiz Engine** | End-of-day assessment; blocks advancement if <80% twice in a row |
| **Mock Interview Simulator** | Timed DSA, SQL, system design, and project defense sessions |

### AI Features

| Feature | Description |
|---|---|
| **Roadmap Generator** | Adaptive Week 2+ plans based on knowledge gaps |
| **Lesson Generator** | AI-authored theory summaries and exercises |
| **Mentor Chat** | Context-aware coaching on current day's topic |
| **RAG Tutor** | Retrieves curriculum + learner history before answering |
| **Auto-Triage Agent** | Demonstrates agentic patterns (mirrors TaskForge Day 29) |
| **Reviewer Agent** | Code review against weekly checklist rubric |

### Platform Features

| Feature | Description |
|---|---|
| **PWA** | Installable, offline-capable flashcards and revision |
| **Progress Tracker** | Theory / DSA / Capstone / Quiz checkboxes per day |
| **Gamification** | Streaks, weekly milestones, badges |
| **Analytics** | Time-on-task, quiz scores, pattern weakness heatmaps |
| **Notifications** | Daily reminders, mock interview scheduling |

---

## The Unifying Project: TaskForge

TaskForge is an AI-augmented project & task management platform. Every day's capstone adds one real piece. By Day 30 it is deployed, full-stack, AI-integrated, and production-styled.

**Why TaskForge:**

| Curriculum Topic | TaskForge Feature |
|---|---|
| Priority Queue (DSA) | Heap-based "what's next" scheduler |
| Hashing | Tag system, deduplication |
| Trees / BST | Project hierarchy, date-sorted retrieval |
| Graphs | Task dependency DAG + cycle detection |
| SQL | Postgres migration, dashboard queries |
| DB Design | Normalized ERD, transactions, Redis cache |
| Backend | FastAPI REST API, JWT auth, rate limiting |
| System Design | Scale-to-1M-users design doc |
| Distributed Systems | Notification worker via message queue |
| AWS / Docker / K8s | Deployed, containerized, CI/CD |
| AI System Design | RAG "ask your tasks" + auto-triage agent |

Nothing in the curriculum is decorative — it all lands in one interview artifact.

---

## Skill Dependency Graph

```
Programming Fundamentals
        │
        ▼
Data Structures & Algorithms ──────────────┐
        │                                   │
        ▼                                   │
       SQL                                  │
        │                                   │
        ▼                                   │
  Database Design                           │
        │                                   │
        ▼                                   │
 Backend Development ◄──────────────────────┘
        │
        ▼
   System Design
        │
        ▼
 Distributed Systems
        │
        ▼
    AWS Cloud
        │
        ▼
 Docker & Kubernetes
        │
        ▼
  AI System Design
        │
        ▼
  FINAL CAPSTONE (TaskForge v2 — production)
```

**Rule:** Once a topic is introduced, it never gets a standalone "theory day" again — only **practice reps** or **dependencies** for the next topic.

---

## Daily Routine (4–6 hours)

| Block | Time | Activity |
|---|---|---|
| 1 | 20 min | Flashcard/cheat-sheet review from previous day |
| 2 | 90–120 min | New theory + guided hands-on coding for today's topic |
| 3 | 60–90 min | DSA practice reps (Easy → Medium → Hard, cumulative) |
| 4 | 60–90 min | Capstone work (today's TaskForge increment) |
| 5 | 15–20 min | End-of-day quiz + log open questions/knowledge gaps |

On lighter days (SQL/DB theory), shift block 3 time into block 4 — but **never skip DSA reps entirely after Day 10**.

---

## Documentation Map

| Phase | Documents |
|---|---|
| Product | `01_PRODUCT_REQUIREMENTS_DOCUMENT.md` |
| Architecture | `03`–`05`, `10`–`15` |
| Database | `06`–`07`, `database/` |
| API | `08`–`09`, `api/` |
| Learning Engine | `17`–`25` |
| AI | `13`–`16`, `prompts/` |
| Frontend | `10`–`11`, `30`–`33` |
| Backend | `12`, `08` |
| DevOps | `34`–`40`, `36`–`38` |
| Learning Content | `44`–`47`, `resources/` |

---

## Related Documents

- [Product Requirements Document](01_PRODUCT_REQUIREMENTS_DOCUMENT.md)
- [Implementation Roadmap](02_IMPLEMENTATION_ROADMAP.md)
- [30-Day Roadmap](45_30_DAY_ROADMAP.md)
- [Final Capstone Specification](46_FINAL_CAPSTONE.md)
