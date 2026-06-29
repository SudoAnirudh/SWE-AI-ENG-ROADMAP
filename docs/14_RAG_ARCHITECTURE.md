# RAG Architecture

## Overview

Retrieval-Augmented Generation (RAG) grounds DevForge AI's mentor chat and content search in the actual curriculum — preventing hallucinated interview advice. The same RAG pattern is taught on Day 28 and implemented by learners in TaskForge's "ask your tasks" feature.

See [13_AI_ENGINE.md](13_AI_ENGINE.md), [15_VECTOR_DATABASE.md](15_VECTOR_DATABASE.md), [prompts/mentor.md](../prompts/mentor.md).

---

## End-to-End Pipeline

```
User Query
    │
    ▼
┌─────────────┐
│ Preprocess  │  strip, expand abbreviations, detect topic
└──────┬──────┘
       ▼
┌─────────────┐
│ Embed Query │  text-embedding-3-small (1536 dims)
└──────┬──────┘
       ▼
┌─────────────┐
│  Retrieve   │  pgvector cosine similarity, top-k=5
│  + Filter   │  day ± 2, topic match boost
└──────┬──────┘
       ▼
┌─────────────┐
│  Rerank     │  optional: cross-encoder or LLM rerank top-3
└──────┬──────┘
       ▼
┌─────────────┐
│  Prompt     │  system + retrieved chunks + user query
│  Construct  │
└──────┬──────┘
       ▼
┌─────────────┐
│  Generate   │  stream tokens via SSE
└──────┬──────┘
       ▼
┌─────────────┐
│  Log        │  query, chunk_ids, response, latency
└─────────────┘
```

---

## Chunking Strategy

| Source | Chunk Boundary | Target Size | Overlap |
|---|---|---|---|
| Lesson markdown | H2/H3 headings | 512 tokens | 64 tokens |
| Topic guides | Section headers | 512 tokens | 64 tokens |
| DSA problem descriptions | Per problem | 256 tokens | 0 |
| User interaction history | Per Q&A pair | 256 tokens | 32 tokens |

**Metadata per chunk:**
```json
{
  "chunk_id": "uuid",
  "source_type": "lesson|topic_guide|dsa|history",
  "day_number": 7,
  "topic_slug": "dsa",
  "heading": "Heaps & Priority Queues",
  "content_hash": "sha256..."
}
```

Re-index only when `content_hash` changes.

---

## Retrieval

**Primary:** pgvector `<=>` cosine distance on `content_embeddings.embedding`.

```sql
SELECT c.chunk_id, c.content, c.metadata,
       1 - (e.embedding <=> :query_embedding) AS similarity
FROM content_embeddings e
JOIN lesson_chunks c ON c.id = e.chunk_id
WHERE c.metadata->>'topic_slug' = :topic OR :topic IS NULL
ORDER BY e.embedding <=> :query_embedding
LIMIT 5;
```

**Filters:**
- Boost chunks from user's current day ± 2
- Boost `source_type = 'lesson'` over `history`
- Exclude chunks from days user hasn't unlocked

**Fallback:** PostgreSQL full-text search on `lesson_chunks.content` if vector DB unavailable.

---

## Prompt Construction

```
SYSTEM: You are DevForge Mentor. Answer ONLY using the provided context.
If the context doesn't contain the answer, say "I don't have that in your
curriculum yet — check Day {n} or ask your instructor."
Cite sources as [Day X: Section Name].

CONTEXT:
[Day 7: Heaps & Priority Queues]
{chunk content}

[Day 6: Trees & BST]
{chunk content}

USER: {query}
```

See [prompts/mentor.md](../prompts/mentor.md) for full template.

---

## TaskForge RAG (Learner Capstone)

TaskForge Day 28 implements the same pattern over **user's task data**:

| DevForge | TaskForge |
|---|---|
| Curriculum chunks | Task/project description chunks |
| Lesson embeddings | Task text embeddings |
| "Ask about today's topic" | "Ask your tasks" natural-language Q&A |
| pgvector | Same or dedicated vector store |

**Key interview defense:** "How does your RAG feature avoid hallucinating about tasks that don't exist?" — Answer: retrieval grounds generation; system prompt forbids inventing tasks not in retrieved chunks; cite task IDs in response.

---

## Evaluation Metrics

| Metric | Target | Method |
|---|---|---|
| Retrieval precision@5 | ≥ 0.8 | Human-labeled query-chunk relevance |
| Answer groundedness | ≥ 0.9 | LLM-as-judge: "Is answer supported by context?" |
| Hallucination rate | < 5% | Manual review of 50 sample queries |
| p95 latency | < 3s | Including retrieval + first token |

---

## Cost Optimization

- Cache query embeddings for repeated questions (LRU, 1h TTL)
- Cache identical retrieval results for popular FAQ queries
- Don't re-embed unchanged content (content_hash check)
- Batch embedding jobs in background worker

---

## Related Documents

- [AI Engine](13_AI_ENGINE.md)
- [Vector Database](15_VECTOR_DATABASE.md)
- [16_PROMPT_LIBRARY.md](16_PROMPT_LIBRARY.md)
- [46_FINAL_CAPSTONE.md](46_FINAL_CAPSTONE.md)
