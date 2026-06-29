# Product Requirements Document (PRD)

**Product:** DevForge AI  
**Version:** 1.0  
**Status:** Draft  
**Last Updated:** 2026-06-28

---

## 1. Executive Summary

DevForge AI delivers a 30-day, AI-augmented SWE / AI Engineer interview preparation program through a Progressive Web App. Learners follow a structured calendar covering 10 technical topics, complete daily DSA/SQL practice, build the TaskForge capstone incrementally, and finish with a production-ready deployed application suitable for technical interviews.

**Estimated documentation scope:** ~500 pages across 48 specification documents.

---

## 2. Problem Statement

Aspiring software and AI engineers face:

1. **Fragmentation** — DSA, SQL, system design, and deployment resources live on different platforms with no unified project thread
2. **Abandonment** — Rigid 30-day plans written before starting get abandoned around Day 6 when difficulty spikes
3. **Shallow AI knowledge** — Learners can call LLM APIs but cannot defend RAG architecture, evaluation, or cost control in interviews
4. **No portfolio artifact** — Completing isolated LeetCode problems doesn't produce a demoable full-stack project

---

## 3. Solution

DevForge AI provides:

- A **dependency-ordered 30-day calendar** with daily theory, DSA reps, capstone work, flashcards, and quizzes
- **TaskForge** as a single capstone project where every topic maps to a real feature
- **Adaptive roadmap generation** for Weeks 2–4 based on actual learner performance
- **AI engines** for lessons, mentoring, RAG tutoring, and mock interviews
- **Gamification and analytics** to maintain streaks and surface weak patterns

---

## 4. User Stories

### Epic 1: Onboarding & Roadmap

| ID | Story | Priority |
|---|---|---|
| US-1.1 | As a new user, I want to set my target role (SWE / AI Engineer) so the platform weights AI system design content appropriately | P0 |
| US-1.2 | As a user, I want to see the full 30-day calendar with topics and TaskForge increments so I understand the journey | P0 |
| US-1.3 | As a user, I want a progress tracker (theory / DSA / capstone / quiz) so I can check off daily completion | P0 |
| US-1.4 | As a user finishing Week 1, I want an adaptive Week 2 plan calibrated to my quiz gaps | P1 |

### Epic 2: Daily Learning

| ID | Story | Priority |
|---|---|---|
| US-2.1 | As a user, I want today's lesson with learning objectives, theory, hands-on exercises, and flashcards | P0 |
| US-2.2 | As a user, I want DSA problems recommended by today's pattern (Easy → Medium → Hard) | P0 |
| US-2.3 | As a user, I want a capstone spec with functional requirements, folder structure, and commit milestones | P0 |
| US-2.4 | As a user, I want an end-of-day quiz; if I fail twice on the same topic, I want remediation before advancing | P0 |
| US-2.5 | As a user, I want revision tasks linking to prior days' patterns | P1 |

### Epic 3: Practice Engines

| ID | Story | Priority |
|---|---|---|
| US-3.1 | As a user, I want access to 150 DSA problems organized by 15 patterns | P0 |
| US-3.2 | As a user, I want 100 SQL practice areas across 10 categories | P0 |
| US-3.3 | As a user, I want 50 DB design and 50 system design interview prompts | P1 |
| US-3.4 | As a user, I want flashcards generated from my daily cheat sheets with spaced repetition | P1 |

### Epic 4: Mock Interviews

| ID | Story | Priority |
|---|---|---|
| US-4.1 | As a user, I want timed DSA mocks on Days 7 and 14 | P0 |
| US-4.2 | As a user, I want a system design mock on Day 21 | P1 |
| US-4.3 | As a user, I want a full mock (DSA + behavioral + AI system design) on Day 28 | P1 |
| US-4.4 | As a user, I want a final project defense mock on Day 30 | P0 |

### Epic 5: AI Features

| ID | Story | Priority |
|---|---|---|
| US-5.1 | As a user, I want an AI mentor that knows my current day and struggle areas | P1 |
| US-5.2 | As a user, I want RAG-grounded answers that cite curriculum sources | P1 |
| US-5.3 | As an admin, I want prompt templates to generate weekly daily plans | P2 |
| US-5.4 | As a user, I want an AI code reviewer applying the weekly checklist rubric | P2 |

### Epic 6: Platform

| ID | Story | Priority |
|---|---|---|
| US-6.1 | As a user, I want to install DevForge as a PWA on mobile/desktop | P1 |
| US-6.2 | As a user, I want offline flashcard review when disconnected | P1 |
| US-6.3 | As a user, I want streak tracking and weekly milestone badges | P2 |
| US-6.4 | As a user, I want analytics showing weak DSA patterns and quiz trends | P2 |

---

## 5. Functional Requirements

### FR-1: Curriculum Delivery

- **FR-1.1** Platform SHALL deliver 30 daily plans with 10 fields each: learning objectives, theory, hands-on exercises, DSA practice, SQL practice, DB design practice, system design concepts, revision tasks, flashcards, interview questions, end-of-day quiz, and capstone specification
- **FR-1.2** Week 1 (Days 1–7) SHALL be available at full fidelity at launch
- **FR-1.3** Weeks 2–4 SHALL be delivered as topic-level outlines initially, with full-fidelity daily plans generated adaptively after Week 1 completion
- **FR-1.4** Each day SHALL map to exactly one new primary topic and one TaskForge increment

### FR-2: Topic Coverage

The platform SHALL cover these 10 topics in order:

1. Programming Fundamentals (Day 1)
2. Data Structures & Algorithms (Days 2–10)
3. SQL (Days 11–14)
4. Database Design (Days 15–17)
5. Backend Development (Days 18–20)
6. System Design (Days 21–23)
7. Distributed Systems (Day 24)
8. AWS Cloud (Days 25–26)
9. Docker & Kubernetes (Day 27)
10. AI System Design (Days 28–29)

### FR-3: Assessment

- **FR-3.1** End-of-day quizzes SHALL require ≥80% to mark "Quiz Passed"
- **FR-3.2** If quiz failed twice consecutively on the same underlying topic, platform SHALL block advancement and recommend remediation
- **FR-3.3** Weekly milestones SHALL include: 7 daily commits, integration project run, mock interview, code review checklist, knowledge gap log, revision pass (3 DSA problems redone)

### FR-4: Reference Content

- **FR-4.1** Platform SHALL include Top 150 DSA problems (15 patterns × 10)
- **FR-4.2** Platform SHALL include Top 100 SQL practice areas (10 categories × 10)
- **FR-4.3** Platform SHALL include Top 50 DB Design and Top 50 System Design interview questions
- **FR-4.4** Platform SHALL include curated books, YouTube channels, GitHub repos, and websites

### FR-5: TaskForge Capstone

- **FR-5.1** Day 1 capstone SHALL establish TaskForge CLI skeleton
- **FR-5.2** Day 7 capstone SHALL deliver TaskForge CLI v1.0 with heap scheduler
- **FR-5.3** Day 11 SHALL migrate to Postgres; Day 18 SHALL expose REST API; Day 28–29 SHALL add RAG and agent features
- **FR-5.4** Day 30 SHALL deliver TaskForge v2 per `46_FINAL_CAPSTONE.md`

---

## 6. Non-Functional Requirements

| ID | Requirement | Target |
|---|---|---|
| NFR-1 | PWA Lighthouse Performance score | ≥90 |
| NFR-2 | API p95 latency (non-AI endpoints) | <200ms |
| NFR-3 | AI endpoint timeout with graceful fallback | 30s max |
| NFR-4 | Offline flashcard availability | 100% of downloaded decks |
| NFR-5 | WCAG accessibility | AA compliance |
| NFR-6 | Mobile-responsive layout | 320px–2560px |
| NFR-7 | Data encryption in transit | TLS 1.2+ |
| NFR-8 | JWT token expiry | 24h access, 7d refresh |

---

## 7. Acceptance Criteria

### AC-1: Day 1 Complete

- [ ] User completes theory block on Big-O and Python internals
- [ ] User solves Two Sum (brute force + optimized) and Group Anagrams
- [ ] User commits TaskForge CLI skeleton with add/list commands
- [ ] User passes Day 1 quiz at ≥80%

### AC-2: Week 1 Milestone

- [ ] TaskForge CLI v1.0 runs with tags, undo/redo, project hierarchy, heap scheduler
- [ ] User completes 45-min DSA mock (2 problems, talk-aloud recorded)
- [ ] Code review checklist applied; README documents architecture
- [ ] `git log` shows daily commits for Days 1–7

### AC-3: Week 2 Milestone (Day 14)

- [ ] TaskForge data migrated to Postgres with indexed queries
- [ ] Dashboard SQL queries use window functions
- [ ] DSA + SQL mock completed (1 DSA + 2 SQL queries)

### AC-4: Week 3 Milestone (Day 21)

- [ ] TaskForge API v1 with JWT auth deployed locally
- [ ] "Scale TaskForge to 1M users" design doc written
- [ ] System design mock completed

### AC-5: Week 4 Milestone (Day 28)

- [ ] TaskForge dockerized; RAG "ask your tasks" feature working
- [ ] Full mock interview (DSA + behavioral + AI system design)

### AC-6: Final Capstone (Day 30)

All items in `46_FINAL_CAPSTONE.md` production checklist:

- [ ] Advanced DSA used in live system (heap, graph, BST)
- [ ] SQL schema indexed with window-function dashboard
- [ ] REST API + JWT auth + Redis caching
- [ ] Docker Compose one-command startup
- [ ] AWS deployment + GitHub Actions CI/CD
- [ ] RAG Q&A + auto-triage agent with evaluation harness
- [ ] HLD/LLD/ERD/API docs/deployment guide written

---

## 8. Out of Scope (v1.0)

- Multi-tenant instructor dashboards with cohort management
- Live peer mock interview matching (Pramp-style) — recommended externally
- Fine-tuning custom LLMs
- Mobile native apps (PWA only)
- Certification or credential issuance

---

## 9. Success Metrics

| Metric | Target |
|---|---|
| Week 1 completion rate | ≥60% of starters |
| Day 30 completion rate | ≥25% of Week 1 completers |
| Average daily time on platform | 4–6 hours self-reported |
| Mock interview self-score improvement | +20% from Day 7 to Day 28 |
| TaskForge GitHub stars (optional public repo) | Qualitative portfolio signal |

---

## 10. Related Documents

- [Project Overview](00_PROJECT_OVERVIEW.md)
- [30-Day Roadmap](45_30_DAY_ROADMAP.md)
- [Final Capstone](46_FINAL_CAPSTONE.md)
- [System Architecture](03_SYSTEM_ARCHITECTURE.md)
- [Learning Engine](17_LEARNING_ENGINE.md)
