# Entity-Relationship Diagram

## DevForge AI Platform ERD

Render in [dbdiagram.io](https://dbdiagram.io) using the DSL below or see [architecture/ERD.md](../architecture/ERD.md).

```
// DevForge AI — Core Platform

Table users {
  id uuid [pk]
  email varchar [unique, not null]
  password_hash varchar [not null]
  display_name varchar
  target_role varchar // 'swe' | 'ai_engineer'
  timezone varchar [default: 'UTC']
  created_at timestamptz
  updated_at timestamptz
  deleted_at timestamptz
}

Table topics {
  id serial [pk]
  slug varchar [unique] // 'dsa', 'sql', etc.
  name varchar
  sort_order int
}

Table days {
  id serial [pk]
  day_number int [unique, note: '1-30']
  topic_id int [ref: > topics.id]
  phase varchar
  taskforge_increment text
  lesson_id uuid [ref: > lessons.id]
}

Table lessons {
  id uuid [pk]
  title varchar
  content_md text
  learning_objectives jsonb
  created_at timestamptz
}

Table user_day_progress {
  id uuid [pk]
  user_id uuid [ref: > users.id]
  day_number int
  theory_done boolean [default: false]
  dsa_done boolean [default: false]
  capstone_done boolean [default: false]
  quiz_done boolean [default: false]
  quiz_score decimal
  remediation_required boolean [default: false]
  updated_at timestamptz
  
  indexes {
    (user_id, day_number) [unique]
  }
}

Table quiz_questions {
  id uuid [pk]
  topic_tag varchar
  question_text text
  options jsonb
  correct_answer varchar
  difficulty varchar
}

Table quiz_attempts {
  id uuid [pk]
  user_id uuid [ref: > users.id]
  day_number int
  attempt_id uuid [unique]
  score decimal
  answers jsonb
  created_at timestamptz
}

Table flashcards {
  id uuid [pk]
  user_id uuid [ref: > users.id]
  source_day int
  front text
  back text
  ease_factor decimal [default: 2.5]
  interval_days int [default: 1]
  next_review_at timestamptz
  created_at timestamptz
}

Table dsa_problems {
  id serial [pk]
  slug varchar [unique]
  title varchar
  pattern varchar
  difficulty varchar
  external_url varchar
}

Table mentor_interactions {
  id uuid [pk]
  user_id uuid [ref: > users.id]
  query text
  retrieved_chunk_ids uuid[]
  response text
  latency_ms int
  created_at timestamptz
}

Table content_embeddings {
  id uuid [pk]
  chunk_id uuid [ref: > lesson_chunks.id]
  embedding vector(1536)
  model varchar
}

Table streaks {
  user_id uuid [pk, ref: > users.id]
  current_streak int
  longest_streak int
  last_activity_at timestamptz
}
```

---

## Relationship Summary

| From | To | Cardinality | Description |
|---|---|---|---|
| users | user_day_progress | 1:N | One progress row per day per user |
| users | flashcards | 1:N | User-specific spaced-rep deck |
| users | quiz_attempts | 1:N | Multiple attempts allowed |
| topics | days | 1:N | Each day belongs to one topic |
| lessons | days | 1:1 | One primary lesson per day |
| lessons | lesson_chunks | 1:N | RAG chunking |
| lesson_chunks | content_embeddings | 1:1 | Vector per chunk |

---

## TaskForge Capstone ERD (Learner Project)

Learners implement this schema in their TaskForge repository by Day 30. DevForge documents it for interview preparation.

```
Table tf_users {
  id uuid [pk]
  email varchar [unique]
  password_hash varchar
  created_at timestamptz
}

Table tf_projects {
  id uuid [pk]
  name varchar
  owner_id uuid [ref: > tf_users.id]
  parent_project_id uuid [ref: > tf_projects.id, null]
}

Table tf_tasks {
  id uuid [pk]
  project_id uuid [ref: > tf_projects.id]
  title varchar
  description text
  priority int
  due_date date
  completed_at timestamptz
  created_at timestamptz
}

Table tf_tags {
  id serial [pk]
  name varchar [unique]
}

Table tf_task_tags {
  task_id uuid [ref: > tf_tasks.id]
  tag_id int [ref: > tf_tags.id]
}

Table tf_task_dependencies {
  task_id uuid [ref: > tf_tasks.id]
  depends_on_task_id uuid [ref: > tf_tasks.id]
}

Table tf_action_log {
  id uuid [pk]
  task_id uuid [ref: > tf_tasks.id]
  action_type varchar
  payload jsonb
  timestamp timestamptz
}

Table tf_notifications {
  id uuid [pk]
  user_id uuid [ref: > tf_users.id]
  task_id uuid [ref: > tf_tasks.id]
  message text
  status varchar
  created_at timestamptz
}

Table tf_agent_evaluations {
  id uuid [pk]
  task_id uuid [ref: > tf_tasks.id]
  agent_output jsonb
  human_label jsonb
  score decimal
  timestamp timestamptz
}
```

---

## Key Relationship Patterns

### Many-to-Many: Tasks ↔ Tags

Junction table `task_tags` with composite PK `(task_id, tag_id)`. Index both FK columns.

### Self-Referencing: Project Hierarchy

`projects.parent_project_id` → `projects.id`. Recursive CTE for tree queries (Day 13 SQL capstone).

### DAG: Task Dependencies

`task_dependencies(task_id, depends_on_task_id)`. Application enforces acyclic graph via DFS before insert.

---

## Interview Talking Points

1. **Why UUID over serial?** — No ID leakage across tenants; safe for client-generated IDs in offline sync.
2. **Why separate embeddings table?** — Re-embed without touching lesson content; swap embedding models independently.
3. **Why not store TaskForge data in DevForge DB?** — Learner owns their capstone repo; DevForge tracks milestones only.

---

## Related Documents

- [Database Design](06_DATABASE_DESIGN.md)
- [database/schema.sql](../database/schema.sql)
- [46_FINAL_CAPSTONE.md](46_FINAL_CAPSTONE.md)
