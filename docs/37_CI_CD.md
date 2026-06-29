# CI/CD

## Overview

DevForge AI uses **GitHub Actions** for continuous integration and deployment. Pipeline mirrors TaskForge Day 26 requirements: test → build → deploy on merge to main.

See [37_CI_CD.md](37_CI_CD.md), [36_DEPLOYMENT.md](36_DEPLOYMENT.md).

---

## Pipeline Stages

### On Pull Request

```yaml
jobs:
  lint:
    - ruff check (Python)
    - eslint (TypeScript)
    - prettier check
  test-backend:
    - pytest with coverage
  test-frontend:
    - vitest
  test-e2e:
    - playwright (smoke: login + day 1)
  build:
    - docker build api (no push)
    - vite build frontend
```

### On Merge to Main

```yaml
jobs:
  test: # full suite including E2E
  build-push:
    - docker build + push to ECR
  deploy-staging:
    - deploy to staging environment
    - run smoke tests
  deploy-production:
    - manual approval gate
    - deploy to production
    - health check verification
```

---

## Branch Strategy

| Branch | Purpose |
|---|---|
| `main` | Production-ready |
| `develop` | Integration (optional) |
| `feature/*` | Feature branches → PR to main |

---

## Quality Gates

| Gate | Threshold |
|---|---|
| Backend coverage | ≥ 80% |
| Lint | Zero errors |
| E2E smoke | All pass |
| AI eval (on prompt changes) | groundedness ≥ 0.9 |
| Security scan | No critical CVEs (Dependabot) |

---

## Docker Image Tagging

```
{registry}/devforge-api:{git-sha}
{registry}/devforge-api:latest
```

Never use `:latest` alone in production deploy — pin to git SHA.

---

## Database Migrations in CI/CD

1. Run Alembic migrations in deploy step (before traffic shift)
2. Backward-compatible migrations only
3. Rollback plan documented in [database/migrations.md](../database/migrations.md)

---

## TaskForge CI/CD (Learner)

Day 26 capstone increment:
- GitHub Actions: test → lint on PR
- CD: deploy on push to main
- Secrets in GitHub Actions secrets (not in repo)

---

## Related Documents

- [36_DEPLOYMENT.md](36_DEPLOYMENT.md)
- [35_TESTING.md](35_TESTING.md)
- [database/migrations.md](../database/migrations.md)
