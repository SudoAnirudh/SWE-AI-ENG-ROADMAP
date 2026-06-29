# Development Guidelines

## Overview

Guidelines for contributing to DevForge AI — locally running the stack, branching, PR process, and documentation updates.

See [42_DEVELOPMENT_GUIDELINES.md](42_DEVELOPMENT_GUIDELINES.md), [CONTRIBUTING.md](../CONTRIBUTING.md).

---

## Prerequisites

| Tool | Version |
|---|---|
| Python | 3.12+ |
| Node.js | 20 LTS |
| Docker | 24+ |
| PostgreSQL | 16 (or via Docker) |
| Redis | 7 (or via Docker) |

---

## Local Setup

```bash
# Clone repository
git clone https://github.com/your-org/DevForge-AI.git
cd DevForge-AI

# Backend (when implemented)
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -e ".[dev]"
cp .env.example .env
alembic upgrade head
uvicorn app.main:app --reload

# Frontend (when implemented)
cd frontend
npm install
npm run dev

# Or full stack
docker-compose up
```

---

## Environment Variables

Copy `.env.example` to `.env`. Required:

- `DATABASE_URL`
- `REDIS_URL`
- `JWT_SECRET` (generate: `openssl rand -hex 32`)
- `OPENAI_API_KEY` (for AI features)

---

## Branch & PR Workflow

1. Create `feature/short-description` from `main`
2. Make changes; follow [43_CODING_STANDARDS.md](43_CODING_STANDARDS.md)
3. Run tests locally: `pytest`, `npm test`, `npm run lint`
4. Update docs if behavior changes
5. Open PR with description and test plan
6. Address review feedback
7. Squash merge to `main` (or merge commit per team preference)

---

## Documentation Changes

When adding features:
- Update relevant numbered doc in `docs/`
- Update [CHANGELOG.md](../CHANGELOG.md)
- Cross-reference from related docs
- Keep [api/endpoints.md](../api/endpoints.md) in sync

---

## Database Changes

1. Create Alembic migration: `alembic revision --autogenerate -m "description"`
2. Review generated SQL
3. Update [database/schema.sql](../database/schema.sql) snapshot
4. Document in [database/migrations.md](../database/migrations.md)

---

## AI Prompt Changes

1. Edit template in `prompts/`
2. Run evaluation harness
3. Bump version comment in prompt file
4. Update [16_PROMPT_LIBRARY.md](16_PROMPT_LIBRARY.md)

---

## TaskForge Parallel Development

Learners building TaskForge alongside DevForge should:
- One commit per day minimum
- README reflects current setup
- Apply weekly code review checklist

---

## Related Documents

- [43_CODING_STANDARDS.md](43_CODING_STANDARDS.md)
- [35_TESTING.md](35_TESTING.md)
- [37_CI_CD.md](37_CI_CD.md)
