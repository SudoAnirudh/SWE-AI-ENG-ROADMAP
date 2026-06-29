# Vector Database

## Overview

DevForge AI stores curriculum embeddings in **PostgreSQL with pgvector** extension — avoiding a separate vector DB vendor at MVP scale. This document covers schema, indexing, query patterns, and upgrade paths.

See [14_RAG_ARCHITECTURE.md](14_RAG_ARCHITECTURE.md), [06_DATABASE_DESIGN.md](06_DATABASE_DESIGN.md).

---

## Why pgvector (MVP)

| Factor | pgvector | Dedicated (Pinecone, Weaviate) |
|---|---|---|
| Ops complexity | Single DB | Additional service |
| Transactional consistency | Same TX as content | Eventual sync |
| Scale limit | ~1M vectors (HNSW) | Billions |
| Cost | Included in RDS | Per-dimension pricing |
| TaskForge parity | Learners use same stack | Extra learning curve |

**Upgrade trigger:** > 500K vectors or p95 retrieval > 100ms sustained → evaluate Pinecone/Weaviate.

---

## Schema

```sql
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE lesson_chunks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lesson_id UUID REFERENCES lessons(id),
    content TEXT NOT NULL,
    metadata JSONB NOT NULL DEFAULT '{}',
    content_hash VARCHAR(64) NOT NULL,
    token_count INT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE content_embeddings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    chunk_id UUID UNIQUE REFERENCES lesson_chunks(id) ON DELETE CASCADE,
    embedding vector(1536) NOT NULL,
    model VARCHAR(64) NOT NULL DEFAULT 'text-embedding-3-small',
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

TaskForge equivalent: `task_embeddings(task_id, embedding)` for Day 28.

---

## Indexing

```sql
-- HNSW index for approximate nearest neighbor search
CREATE INDEX idx_content_embeddings_hnsw
ON content_embeddings
USING hnsw (embedding vector_cosine_ops)
WITH (m = 16, ef_construction = 64);

-- Metadata filters
CREATE INDEX idx_lesson_chunks_metadata_day
ON lesson_chunks ((metadata->>'day_number'));

CREATE INDEX idx_lesson_chunks_metadata_topic
ON lesson_chunks ((metadata->>'topic_slug'));
```

See [database/indexes.sql](../database/indexes.sql).

**Tuning:**
- `m`: connections per node (16 default; increase for recall)
- `ef_search`: set per query via `SET hnsw.ef_search = 100` for higher recall at latency cost

---

## Embedding Pipeline

```
Content Update (lesson publish)
    │
    ▼
Background Worker: reindex_embeddings
    │
    ├─ Hash content → skip if unchanged
    ├─ Chunk by heading
    ├─ Batch embed (max 100 chunks/request)
    ├─ Upsert lesson_chunks + content_embeddings
    └─ Log: chunks_processed, tokens_used, duration
```

**Batch API:** OpenAI embeddings endpoint accepts up to 2048 inputs; batch for cost efficiency.

---

## Query Patterns

### Similarity Search
```sql
SELECT chunk_id, content, metadata,
       1 - (embedding <=> $1::vector) AS score
FROM content_embeddings e
JOIN lesson_chunks c ON c.id = e.chunk_id
ORDER BY embedding <=> $1::vector
LIMIT 5;
```

### Filtered Search
```sql
-- Day-scoped retrieval
WHERE (c.metadata->>'day_number')::int BETWEEN $2 AND $3
```

### Hybrid Search (Future)
Combine vector score + BM25 full-text score with weighted fusion.

---

## TaskForge Vector Store

Learners embed task/project text for RAG Q&A:

| Field | Embedded Text |
|---|---|
| Task | title + description + tags |
| Project | name + description |
| Action log | action_type + payload summary |

**Cache rule:** Don't re-embed if task text unchanged (same content_hash pattern).

---

## Monitoring

| Metric | Alert Threshold |
|---|---|
| Index size | > 80% disk |
| Query p95 latency | > 200ms |
| Embedding queue depth | > 1000 pending |
| Recall@5 (weekly eval) | < 0.75 |

---

## Related Documents

- [RAG Architecture](14_RAG_ARCHITECTURE.md)
- [Database Design](06_DATABASE_DESIGN.md)
- [database/schema.sql](../database/schema.sql)
