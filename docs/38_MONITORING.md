# Monitoring

## Overview

DevForge AI monitoring covers application health, performance metrics, AI cost tracking, and error alerting. Minimum viable: structured logs + health endpoints + request logging. CloudWatch integration for AWS deployment.

See [38_MONITORING.md](38_MONITORING.md), [39_PERFORMANCE.md](39_PERFORMANCE.md).

---

## Health Endpoints

| Endpoint | Checks | Use |
|---|---|---|
| `GET /health` | Process alive | Liveness probe |
| `GET /health/ready` | DB, Redis, pgvector | Readiness probe |

TaskForge Day 30 requirement: health check wired to load balancer.

---

## Logging

**Format:** Structured JSON (structlog)

```json
{
  "timestamp": "2026-06-28T10:00:00Z",
  "level": "info",
  "request_id": "abc-123",
  "user_id": "uuid",
  "method": "POST",
  "path": "/v1/quizzes/day/7/submit",
  "status": 200,
  "duration_ms": 45
}
```

**Never log:** passwords, tokens, full LLM prompts with PII

**AI-specific logs:** model, tokens, cost, latency, retrieved_chunk_ids

---

## Metrics

| Metric | Type | Alert |
|---|---|---|
| `http_request_duration_seconds` | Histogram | p95 > 500ms |
| `http_requests_total` | Counter | 5xx rate > 1% |
| `ai_request_duration_seconds` | Histogram | p95 > 30s |
| `ai_cost_usd_total` | Counter | daily > budget |
| `db_connection_pool_active` | Gauge | > 90% capacity |
| `celery_queue_depth` | Gauge | > 1000 |

---

## Alerting

| Severity | Condition | Action |
|---|---|---|
| Critical | API 5xx > 5% for 5 min | Page on-call |
| Warning | p95 latency > 1s | Slack notification |
| Info | Deploy completed | Slack channel |

CloudWatch Alarms for AWS; Grafana optional for dashboards.

---

## Distributed Tracing (Future)

OpenTelemetry instrumentation:
- Trace ID propagated via `X-Request-ID`
- Spans: API → DB → Redis → LLM

---

## TaskForge Monitoring (Learner)

Day 30 checklist:
- Structured logs (not `print`)
- Health-check endpoint
- Request logging middleware
- CloudWatch if deployed to AWS

---

## Related Documents

- [36_DEPLOYMENT.md](36_DEPLOYMENT.md)
- [39_PERFORMANCE.md](39_PERFORMANCE.md)
- [40_SCALABILITY.md](40_SCALABILITY.md)
