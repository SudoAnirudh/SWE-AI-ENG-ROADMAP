# Deployment

## Overview

DevForge AI deploys as containerized services to AWS with GitHub Actions CI/CD. Local development uses Docker Compose. TaskForge capstone follows the same deployment path (Days 25–27, 30).

See [36_DEPLOYMENT.md](36_DEPLOYMENT.md), [37_CI_CD.md](37_CI_CD.md), [architecture/Deployment-Diagrams.md](../architecture/Deployment-Diagrams.md).

---

## Local Development

```bash
docker-compose up
```

Services:
- `api` — FastAPI on :8000
- `worker` — Celery background tasks
- `postgres` — PostgreSQL 16 + pgvector
- `redis` — Cache and queue
- `frontend` — Vite dev server on :5173 (or nginx serving build)

---

## Production Architecture (AWS)

| Component | Service |
|---|---|
| Frontend static | S3 + CloudFront CDN |
| API | EC2 (or ECS Fargate) behind ALB |
| Worker | EC2 or ECS task |
| Database | RDS PostgreSQL 16 |
| Cache/Queue | ElastiCache Redis |
| Secrets | AWS Secrets Manager |
| DNS | Route 53 |
| TLS | ACM certificate on ALB |

Alternative serverless path: API Gateway + Lambda (higher cold start; document tradeoff).

---

## Deployment Steps (Manual — Day 25 Pattern)

1. Provision RDS PostgreSQL; run migrations
2. Provision ElastiCache Redis
3. Launch EC2 with Docker; pull API image
4. Configure ALB target group → `/health`
5. Deploy frontend to S3; invalidate CloudFront
6. Set environment variables from Secrets Manager
7. Verify smoke tests pass

---

## Environment Variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `REDIS_URL` | Redis connection string |
| `JWT_SECRET` | Signing key (rotate periodically) |
| `OPENAI_API_KEY` | LLM provider |
| `VAPID_KEYS` | Web push |
| `CORS_ORIGINS` | PWA origin(s) |
| `ENVIRONMENT` | development/staging/production |

Never commit secrets. See [34_SECURITY.md](34_SECURITY.md).

---

## Docker

**Multi-stage Dockerfile for API:**
```dockerfile
FROM python:3.12-slim AS builder
# install deps
FROM python:3.12-slim AS runtime
# copy venv, non-root user
```

**.dockerignore:** `.git`, `__pycache__`, `.env`, `node_modules`

TaskForge Day 27: learners dockerize their stack identically.

---

## Health Checks

- `GET /health` — liveness (200 OK)
- `GET /health/ready` — DB + Redis + vector extension connected
- ALB checks every 30s; unhealthy threshold 3

---

## Rollback

- Keep previous Docker image tag in ECR
- RDS point-in-time recovery for DB rollback
- CloudFront: revert to previous S3 deployment

---

## TaskForge Deployment Guide (Learner Day 30)

From capstone spec:
1. `docker-compose up` locally
2. CI: GitHub Actions test + lint on PR
3. CD: merge to main → build → push → deploy AWS
4. Secrets via env / Secrets Manager
5. Health check wired to load balancer

See [46_FINAL_CAPSTONE.md](46_FINAL_CAPSTONE.md).

---

## Related Documents

- [37_CI_CD.md](37_CI_CD.md)
- [38_MONITORING.md](38_MONITORING.md)
- [40_SCALABILITY.md](40_SCALABILITY.md)
