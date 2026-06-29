# Project Structure

## Overview

DevForge AI monorepo layout separating documentation, application code (future), infrastructure, and learning resources.

See [41_PROJECT_STRUCTURE.md](41_PROJECT_STRUCTURE.md), [42_DEVELOPMENT_GUIDELINES.md](42_DEVELOPMENT_GUIDELINES.md).

---

## Repository Layout

```
DevForge-AI/
├── README.md
├── LICENSE
├── CONTRIBUTING.md
├── CHANGELOG.md
├── docs/                    # 48 specification documents
│   ├── 00_PROJECT_OVERVIEW.md
│   ├── ...
│   └── 47_FUTURE_SCOPE.md
├── prompts/                 # AI prompt templates
├── database/                # SQL schema, seeds, indexes, migrations
├── api/                     # OpenAPI spec, endpoint reference
├── architecture/            # HLD, LLD, ERD, diagrams
├── resources/               # Curated learning resources
├── assets/                  # images, icons, logos, diagrams
├── frontend/                # (future) React PWA
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.ts
├── backend/                 # (future) FastAPI
│   ├── app/
│   ├── tests/
│   ├── alembic/
│   ├── pyproject.toml
│   └── Dockerfile
├── docker-compose.yml       # (future) local dev stack
└── .github/workflows/       # (future) CI/CD
```

---

## Backend Structure (Planned)

```
backend/app/
├── main.py
├── api/v1/
├── services/
├── ai/
├── models/
├── schemas/
├── repositories/
├── workers/
└── core/
    ├── config.py
    ├── security.py
    └── deps.py
```

See [12_BACKEND_ARCHITECTURE.md](12_BACKEND_ARCHITECTURE.md), [05_LOW_LEVEL_DESIGN.md](05_LOW_LEVEL_DESIGN.md).

---

## Frontend Structure (Planned)

```
frontend/src/
├── app/
├── features/
├── components/
├── stores/
├── hooks/
├── lib/
└── types/
```

See [11_FRONTEND_ARCHITECTURE.md](11_FRONTEND_ARCHITECTURE.md).

---

## Documentation Conventions

- Numbered docs `00`–`47` for ordered reading
- Cross-reference with relative links
- Source curriculum attribution in `files/` references
- Keep docs close to code they describe

---

## TaskForge (Learner Repo — Separate)

Learners maintain TaskForge in their own repository:

```
taskforge/
├── src/ or app/
├── tests/
├── docker-compose.yml
├── Dockerfile
├── alembic/
├── docs/          # HLD, LLD, ERD, API (Day 30)
└── README.md
```

DevForge docs reference TaskForge patterns; code lives in learner's repo.

---

## Related Documents

- [42_DEVELOPMENT_GUIDELINES.md](42_DEVELOPMENT_GUIDELINES.md)
- [43_CODING_STANDARDS.md](43_CODING_STANDARDS.md)
- [36_DEPLOYMENT.md](36_DEPLOYMENT.md)
