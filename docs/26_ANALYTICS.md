# Analytics

## Overview

DevForge AI analytics track learner engagement, identify weak patterns, and inform adaptive roadmap generation. Events are collected client-side, batched, and aggregated nightly for dashboard heatmaps.

See [26_ANALYTICS.md](26_ANALYTICS.md), [18_ROADMAP_GENERATOR.md](18_ROADMAP_GENERATOR.md).

---

## Event Schema

```json
{
  "event_type": "dsa_submission|quiz_complete|lesson_view|flashcard_review|capstone_milestone|mentor_query",
  "user_id": "uuid",
  "timestamp": "ISO8601",
  "properties": {
    "day_number": 7,
    "topic_tag": "heaps",
    "duration_seconds": 1800,
    "score": 85
  }
}
```

Stored in `analytics_events` (partitioned by month).

---

## Dashboard Metrics

### Learner Dashboard (`/analytics`)

| Metric | Visualization |
|---|---|
| Time-on-task per day | Bar chart, 30 days |
| Quiz scores by topic | Line chart |
| DSA pattern weakness | Heatmap (15 patterns × proficiency) |
| Capstone commit frequency | Calendar dots |
| Streak history | Timeline |
| Mock interview scores | Trend line |

### Admin Dashboard (Future)

- Cohort completion rates
- Average day-to-complete by topic
- AI cost per user
- Remediation trigger frequency

---

## Pattern Weakness Heatmap

Derived from:
- DSA submission status and time
- Quiz failures by `topic_tag`
- Flashcard quality ratings by topic

Color scale: green (strong) → red (needs work).

Feeds [18_ROADMAP_GENERATOR.md](18_ROADMAP_GENERATOR.md) adaptation.

---

## Aggregation Pipeline

Nightly Celery task:
1. Roll up raw events → `user_analytics_summary`
2. Compute pattern proficiency scores
3. Update heatmap cache in Redis
4. Prune raw events older than 90 days (configurable)

---

## Privacy

- No PII in event properties beyond user_id
- Mentor query content stored separately with retention policy
- GDPR: export and delete on request

See [34_SECURITY.md](34_SECURITY.md).

---

## Related Documents

- [27_GAMIFICATION.md](27_GAMIFICATION.md)
- [17_LEARNING_ENGINE.md](17_LEARNING_ENGINE.md)
- [38_MONITORING.md](38_MONITORING.md)
