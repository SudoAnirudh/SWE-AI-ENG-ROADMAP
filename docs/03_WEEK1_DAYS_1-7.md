# Week 1 — Days 1–7: Fundamentals + Core DSA

Project thread: **TaskForge** starts today as a plain Python CLI app and gets one real feature per day. SQL / DB Design / System Design fields below are marked "not started" deliberately — per the required topic order, those phases begin Day 11, Day 15, and Day 21 respectively. Don't skip ahead; the capstone is designed so nothing here gets thrown away later, it gets *upgraded*.

---

## Day 1 — Programming Fundamentals: Python Internals & Big-O

**Learning objectives:** Reason about code cost before running it; know exactly how Python's core data structures behave under the hood.

**Theory topics:** Big-O/Ω/Θ notation; time vs space complexity; list/dict/set/tuple internals and their operation costs; mutable vs immutable types; shallow vs deep copy; basic OOP (classes, `__init__`, `__repr__`, `__eq__`).

**Hands-on coding exercises:**
- Write functions with O(1), O(log n), O(n), O(n log n), O(n²) complexity and verify by timing them on inputs of size 1k/10k/100k.
- Implement `Stack` and `Queue` classes from scratch using a Python list, documenting the Big-O of each method.

**DSA practice (Easy → Medium → Hard):** Easy: *Two Sum* (brute force first, then optimize) · Medium: *Group Anagrams* · Hard: skip today — Day 1 is fundamentals, not yet pattern-deep (start Hard problems from Day 3 onward).

**SQL practice:** Not started — begins Day 11.

**Database Design practice:** Not started — begins Day 15.

**System Design concepts:** Not started — begins Day 21.

**Revision tasks:** None yet (first day).

**Flashcards / cheat sheet:**
- O(1) dict/set lookup, O(n) list `in` check, O(n) amortized list `.append()`, O(n) list `.insert(0, x)`.
- Mutable: list, dict, set. Immutable: tuple, str, frozenset, int.

**Interview questions:** What's the time complexity of `x in my_list` vs `x in my_dict`? What's the difference between `==` and `is`? Explain shallow vs deep copy with an example where it bites you.

**End-of-day quiz:**
1. What's the time complexity of appending to a Python list? (Amortized O(1))
2. Is a tuple mutable? (No)
3. What does `is` check that `==` doesn't? (Identity/same object in memory, not just equal value)
4. O(n log n) — name one common algorithm with this complexity. (Merge sort / Python's built-in `sorted()`)

### Capstone — Day 1: TaskForge v0.1 (Project Skeleton)

**Title:** TaskForge CLI Bootstrap

**Objective:** Stand up the repo and a minimal working CLI so every following day adds to something real.

**Problem statement:** You need a single task tracked in memory, addable and listable from the command line — the absolute minimum vertical slice.

**Functional requirements:** Add a task (title only); list all tasks; exit cleanly.

**Database schema:** N/A yet (in-memory only).

**API design:** N/A yet (CLI only).

**Folder structure:**
```
taskforge/
├── README.md
├── requirements.txt
├── src/
│   ├── __init__.py
│   ├── main.py          # CLI entry point
│   └── models.py        # Task class lives here
└── tests/
    └── test_models.py
```

**Implementation steps:**
1. `git init`, create venv, write `requirements.txt` (empty for now).
2. In `models.py`, define a `Task` class: `id`, `title`, `created_at`, `__repr__`.
3. In `main.py`, write a simple loop: prompt for `add <title>` / `list` / `exit`, store tasks in a Python list.
4. Write one test asserting a created `Task` has the right attributes.
5. Commit.

**Stretch goals:** Add a `done`/`undone` boolean field now (you'll use it Day 2).

**GitHub commit milestones:** `init: project skeleton` → `feat: Task model` → `feat: basic CLI add/list` → `test: Task model`.

**Expected output:** Running `python src/main.py`, typing `add Buy milk`, then `list`, shows the task with an id and timestamp.

**Estimated completion time:** 45–60 min (most of today's time goes to theory/DSA, not the capstone).

---

## Day 2 — DSA: Arrays & Strings

**Learning objectives:** Recognize when an array/string problem needs a full scan vs a smarter approach; get comfortable with in-place mutation and edge cases (empty array, single element, all duplicates).

**Theory topics:** Array traversal patterns, prefix sums, Kadane's algorithm, string manipulation without extra space, in-place array mutation.

**Hands-on coding exercises:** Implement prefix-sum array and use it to answer "sum of range [i,j]" in O(1); implement Kadane's algorithm from scratch and explain why it works in your own words (write this as a comment).

**DSA practice:** Easy: *Contains Duplicate*, *Best Time to Buy and Sell Stock* · Medium: *Product of Array Except Self*, *Maximum Subarray (Kadane's)* · Hard: *Spiral Matrix* (attempt; it's okay to need hints today).

**SQL practice:** Not started.
**Database Design practice:** Not started.
**System Design concepts:** Not started.

**Revision tasks:** Re-explain yesterday's Big-O cheat sheet from memory before starting.

**Flashcards / cheat sheet:** Prefix sum = precompute running totals once, answer range-sum queries in O(1) after. Kadane's = track `current_max` and `global_max`, reset `current_max` to 0 (or drop negative runs) as you go.

**Interview questions:** How would you find the maximum subarray sum in O(n)? How do you detect duplicates in O(n) time using O(n) space — and how would you do it in O(1) space if the array is sorted?

**End-of-day quiz:**
1. What's the time complexity of building a prefix sum array? (O(n))
2. Kadane's algorithm complexity? (O(n) time, O(1) space)
3. Why does `Product of Array Except Self` need two passes (or careful single-pass) instead of dividing by the element? (Division breaks on zeros, and isn't allowed in some variants)

### Capstone — Day 2: TaskForge v0.2 (Array-Based Task Store + Stats)

**Title:** TaskForge Stats Engine

**Objective:** Use array techniques to add a "stats" feature operating over the in-memory task list.

**Problem statement:** As tasks accumulate, you want fast answers to "how many tasks were created in date range X" and "what's the longest streak of consecutive days with at least one task completed."

**Functional requirements:** Mark a task done (toggle from Day 1's stretch goal); compute total tasks; compute tasks-completed-in-range using a prefix-sum-style structure over completion dates; compute the longest "completion streak."

**Database schema:** Still N/A (in-memory).

**API design:** N/A (CLI).

**Folder structure:** add `src/stats.py`.

**Implementation steps:**
1. Add `mark_done(task_id)` to the CLI.
2. In `stats.py`, build a function that buckets completed tasks by date and returns counts.
3. Implement the "longest streak" calculation (this is a Kadane's-style consecutive-run problem in disguise).
4. Wire a `stats` command into the CLI.
5. Write tests for streak calculation with a hand-crafted list of dates including gaps.

**Stretch goals:** Add a `range <start> <end>` command using your prefix-sum logic.

**GitHub commit milestones:** `feat: mark_done` → `feat: stats module` → `feat: streak calculation` → `test: stats edge cases`.

**Expected output:** `stats` command prints total tasks, completed count, and current streak.

**Estimated completion time:** 60–75 min.

---

## Day 3 — DSA: Two Pointers & Sliding Window

**Learning objectives:** Recognize the signal for two-pointer/sliding-window problems (sorted data, contiguous subarray/substring, "find a window satisfying condition X").

**Theory topics:** Two pointers (opposite-direction and same-direction variants), fixed-size vs variable-size sliding window, when sliding window beats brute force (O(n) vs O(n²)).

**Hands-on coding exercises:** Implement a generic variable-size sliding window template and adapt it to two different problems to feel the reuse; implement two-pointer palindrome check.

**DSA practice:** Easy: *Valid Palindrome* · Medium: *3Sum*, *Longest Substring Without Repeating Characters* · Hard: *Minimum Window Substring* (attempt with hints if stuck).

**SQL practice:** Not started.
**Database Design practice:** Not started.
**System Design concepts:** Not started.

**Revision tasks:** Redo yesterday's Kadane's problem from scratch, no notes, time yourself.

**Flashcards / cheat sheet:** Two pointers: start from both ends, move based on a comparison, used heavily with sorted arrays. Sliding window: expand the right edge, shrink the left edge when a constraint is violated; track a running state (count/sum/set) instead of recomputing.

**Interview questions:** When would two pointers fail and you'd need a different approach (e.g., unsorted data without extra structure)? How do you decide window size is "variable" vs "fixed" from the problem statement?

**End-of-day quiz:**
1. 3Sum's naive complexity vs optimized? (O(n³) naive → O(n²) with sort + two pointers)
2. What data structure usually backs a sliding window's "state"? (Hash map/set counting characters or elements)
3. Why sort first in 3Sum? (Enables two-pointer scan and easy duplicate skipping)

### Capstone — Day 3: TaskForge v0.3 (Deadline Window Search)

**Title:** TaskForge Deadline Radar

**Objective:** Add due dates to tasks and implement fast window-based queries over them.

**Problem statement:** A user wants to ask "what's due in the next N days" and "find the busiest N-day window in my upcoming tasks" — both are sliding-window problems over a sorted-by-date task list.

**Functional requirements:** Add `due_date` to `Task`; `add` command accepts an optional due date; `due_soon <n>` lists tasks due within n days (sliding window over sorted dates); `busiest_window <n>` returns which n-day window has the most due tasks.

**Database schema:** N/A (still in-memory) — but start sketching what the eventual SQL schema will look like in a `schema_notes.md` (no SQL yet, just jot the columns you're accumulating: `id, title, created_at, due_date, completed_at`).

**API design:** N/A.

**Folder structure:** add `src/queries.py`.

**Implementation steps:**
1. Add `due_date` field to `Task`, update CLI `add` to optionally accept it.
2. Sort tasks by `due_date` once; implement `due_soon` with a simple two-pointer/window scan.
3. Implement `busiest_window` using a sliding window over sorted due dates, tracking a count.
4. Tests: empty task list, all tasks on the same day, tasks with no due date (should be excluded from these queries, not crash).

**Stretch goals:** Make `busiest_window` return the actual list of tasks in that window, not just the count.

**GitHub commit milestones:** `feat: due_date field` → `feat: due_soon query` → `feat: busiest_window query` → `docs: schema_notes.md`.

**Expected output:** `due_soon 7` lists this week's tasks; `busiest_window 3` reports the 3-day span with the most due tasks.

**Estimated completion time:** 75–90 min.

---

## Day 4 — DSA: Hashing

**Learning objectives:** Default to hash-based lookups when you catch yourself writing a nested loop to "check if X exists" — this single habit fixes most O(n²) brute-force instincts.

**Theory topics:** Hash maps/sets for O(1) average lookup, collision handling at a conceptual level, using hashing for frequency counting, hashing for dedup, hashing for grouping (anagrams, etc.).

**Hands-on coding exercises:** Re-solve Day 2's "Contains Duplicate" using a set and prove the complexity drop; implement a simple LRU-cache-lite using `dict` + tracking insertion order, just to feel the data structure before the "real" LRU Cache problem later.

**DSA practice:** Easy: *Valid Anagram* · Medium: *Group Anagrams*, *Top K Frequent Elements* · Hard: *Longest Consecutive Sequence*.

**SQL practice:** Not started.
**Database Design practice:** Not started.
**System Design concepts:** Not started.

**Revision tasks:** Redo Day 3's sliding window template from memory on a new problem (*Permutation in String*) without looking at your old code.

**Flashcards / cheat sheet:** Hash map: O(1) avg insert/lookup/delete, O(n) worst case (rare with good hash functions). Use a `dict` for "value → metadata," a `set` for "have I seen this," a `defaultdict(list)`/`Counter` for grouping/counting.

**Interview questions:** Why is average-case dict lookup O(1) but worst-case O(n)? How would you implement your own hash map at a high level (buckets + collision resolution)?

**End-of-day quiz:**
1. What Python structure backs `Counter`? (A dict subclass)
2. Group Anagrams — what's a good hashable "key" for a group? (Sorted tuple of the string's characters, or a character-count signature)
3. Set vs list for membership checks at scale — why does it matter? (O(1) vs O(n) per check)

### Capstone — Day 4: TaskForge v0.4 (Tags & Dedup)

**Title:** TaskForge Tagging System

**Objective:** Add a tag system and duplicate-detection using hash-based structures.

**Problem statement:** As the task list grows, users want to tag tasks ("#urgent", "#work") and get warned if they're about to add a near-duplicate task title.

**Functional requirements:** `add <title> --tags urgent,work`; `by_tag <tag>` lists tasks with that tag in O(1) lookup (not a linear scan); duplicate-detection warns if a new task's title exactly matches an existing one (case-insensitive).

**Database schema:** Update `schema_notes.md` — tags will eventually need a many-to-many junction table (`tasks`, `tags`, `task_tags`). Note this now; you'll build it for real on Day 15.

**API design:** N/A.

**Folder structure:** add `src/tags.py`.

**Implementation steps:**
1. Add a `tags: set[str]` field to `Task`.
2. Maintain a `dict[str, set[task_id]]` index (tag → task ids) for O(1) tag lookups — don't scan all tasks every time.
3. Maintain a `set[str]` of normalized (lowercased, stripped) titles for O(1) duplicate checks.
4. Wire `by_tag` and the duplicate warning into the CLI.
5. Tests: same title different case is flagged as duplicate; tag index stays correct after adding/removing tasks.

**Stretch goals:** Support `by_tag` with multiple tags (AND logic) using set intersection.

**GitHub commit milestones:** `feat: tags field + index` → `feat: by_tag command` → `feat: duplicate detection` → `test: tag index integrity`.

**Expected output:** `by_tag urgent` instantly lists tagged tasks; adding "buy milk" twice (different case) triggers a duplicate warning.

**Estimated completion time:** 75–90 min.

---

## Day 5 — DSA: Stacks, Queues & Linked Lists

**Learning objectives:** Know when LIFO (stack) vs FIFO (queue) semantics are the right model; understand linked list pointer manipulation well enough to reverse one without looking it up.

**Theory topics:** Stack operations and use cases (undo, matching/parsing, DFS), queue operations and use cases (BFS, task processing in order), singly vs doubly linked lists, the "dummy node" and "two-pointer" tricks for linked list problems.

**Hands-on coding exercises:** Implement a singly linked list from scratch (no `collections.deque`) with `insert`, `delete`, `reverse`; implement an undo stack that stores "command" objects, not just raw states.

**DSA practice:** Easy: *Valid Parentheses* · Medium: *Reverse Linked List*, *Min Stack* · Hard: *Merge K Sorted Lists* (attempt with hints — heap-based approach is also a preview of Day 7).

**SQL practice:** Not started.
**Database Design practice:** Not started.
**System Design concepts:** Not started.

**Revision tasks:** Redo *Group Anagrams* (Day 4) from scratch in under 10 minutes.

**Flashcards / cheat sheet:** Stack = LIFO, push/pop O(1), good for "undo," "matching brackets," "DFS via explicit stack." Queue = FIFO, enqueue/dequeue O(1) with `deque` (not a plain list — `list.pop(0)` is O(n)!). Linked list reversal: track `prev`, `curr`, `next` pointers, three lines, memorize the pattern.

**Interview questions:** Why is `list.pop(0)` a bad way to implement a queue in Python? Walk through reversing a linked list iteratively, step by step. When would you use a stack instead of recursion to do a tree/graph traversal?

**End-of-day quiz:**
1. What Python structure gives O(1) append/pop from both ends? (`collections.deque`)
2. LIFO stands for? (Last In, First Out)
3. What are the 3 pointers you track when reversing a linked list? (`prev`, `curr`, `next`)

### Capstone — Day 5: TaskForge v0.5 (Undo/Redo + Notification Queue)

**Title:** TaskForge Action History & Notification Pipeline

**Objective:** Implement real undo/redo using a stack, and a FIFO queue for pending notifications.

**Problem statement:** Users make mistakes (mark the wrong task done, delete by accident) and want undo/redo. Separately, completing or creating a task should queue a "notification" to be processed in order (today: printed; later: actually sent).

**Functional requirements:** Every mutating action (add/done/delete/edit) pushes a `Command` object onto an undo stack with enough info to reverse it; `undo`/`redo` commands; a notification queue (FIFO) that accumulates events and a `process_notifications` command that drains it in order.

**Database schema:** N/A still — note in `schema_notes.md` that undo history and notifications will likely become their own tables later (`action_log`, `notifications`).

**API design:** N/A.

**Folder structure:** add `src/history.py`, `src/notifications.py`.

**Implementation steps:**
1. Define a `Command` base (action type + payload + inverse-action data).
2. Implement two stacks: `undo_stack`, `redo_stack`. Every mutation pushes to `undo_stack` and clears `redo_stack`.
3. Implement `undo`: pop from `undo_stack`, apply inverse, push to `redo_stack`. `redo`: the mirror.
4. Implement `notifications.py` with a `deque`-backed queue; every mutation also enqueues a notification event.
5. Tests: undo after delete restores the task; redo after undo re-applies it; notification queue preserves order under interleaved adds/dones.

**Stretch goals:** Limit undo history to the last 20 actions (bounded stack).

**GitHub commit milestones:** `feat: Command + undo stack` → `feat: redo` → `feat: notification queue` → `test: undo/redo correctness`.

**Expected output:** `delete 3` then `undo` brings task 3 back exactly as it was; `process_notifications` prints queued events in the order they occurred.

**Estimated completion time:** 90 min.

---

## Day 6 — DSA: Trees & Binary Search Trees

**Learning objectives:** Be fluent in the core traversals (DFS pre/in/post-order, BFS/level-order) and know when a BST gives you a complexity win over a flat list.

**Theory topics:** Tree terminology (root, leaf, depth, height), DFS traversals (recursive and iterative with an explicit stack), BFS/level-order traversal, BST invariant and why it gives O(log n) search/insert (on average — and why it degrades to O(n) without balancing).

**Hands-on coding exercises:** Implement all three DFS traversals both recursively and iteratively; implement BST `insert` and `search` from scratch; implement level-order traversal using a queue.

**DSA practice:** Easy: *Maximum Depth of Binary Tree*, *Invert Binary Tree* · Medium: *Validate Binary Search Tree*, *Binary Tree Level Order Traversal* · Hard: *Serialize and Deserialize Binary Tree* (attempt with hints).

**SQL practice:** Not started.
**Database Design practice:** Not started.
**System Design concepts:** Not started.

**Revision tasks:** Redo linked list reversal (Day 5) from memory, then immediately do it recursively too (new variant, same underlying pattern muscle).

**Flashcards / cheat sheet:** Pre-order = root→left→right (good for copying a tree). In-order on a BST = sorted output, always. Post-order = left→right→root (good for deletion/cleanup). BST insert/search = O(log n) average, O(n) worst case (degenerate/unbalanced tree, e.g. inserting sorted data).

**Interview questions:** Why does in-order traversal of a BST always yield sorted output? What's the worst-case input that turns a BST's O(log n) into O(n)? How would you check if a binary tree is a valid BST (common bug: only checking immediate children, not full subtree bounds)?

**End-of-day quiz:**
1. In-order traversal order? (left, root, right)
2. Worst-case BST search complexity, and when does it happen? (O(n), when the tree is effectively a linked list — e.g., inserting already-sorted data)
3. Which traversal would you use to delete an entire tree safely (children before parent)? (Post-order)

### Capstone — Day 6: TaskForge v0.6 (Project Hierarchy + Sorted Retrieval)

**Title:** TaskForge Projects & Sub-tasks

**Objective:** Model projects as a tree (project → sub-tasks → sub-sub-tasks) and add a BST-backed index for fast date-sorted retrieval.

**Problem statement:** Tasks need to belong to projects, and projects can have sub-projects (a tree). Separately, "give me tasks sorted by due date" should be fast even as the list grows, not a fresh sort every time.

**Functional requirements:** `Project` node with `children: list[Project]` and `tasks: list[Task]`; a `project_tree` command that prints the hierarchy (level-order or pre-order, your choice — justify it in a comment); a `% complete` calculation per project that recursively includes sub-projects; a BST keyed by due date for `next_due()` / `insert_task()` operations in better-than-O(n) time on average.

**Database schema:** Note in `schema_notes.md`: projects need a self-referencing foreign key (`parent_project_id`) — this is the adjacency-list tree pattern you'll implement for real in SQL on Day 15.

**API design:** N/A.

**Folder structure:** add `src/project_tree.py`, `src/due_date_bst.py`.

**Implementation steps:**
1. Implement `Project` as a tree node; build a small sample hierarchy by hand to test against.
2. Implement recursive `% complete` (completed tasks / total tasks, including all descendant sub-projects).
3. Implement `project_tree` printing using level-order traversal (queue-based) — note it explicitly reuses Day 5's queue.
4. Implement a basic (unbalanced, that's fine — note the tradeoff explicitly) BST keyed by `due_date`, supporting insert and "find next due task."
5. Tests: empty project has 0% (not divide-by-zero crash); deeply nested sub-projects compute correctly; BST returns the correct next-due task after several inserts.

**Stretch goals:** Add `find_overdue()` using in-order traversal up to "now."

**GitHub commit milestones:** `feat: Project tree model` → `feat: recursive % complete` → `feat: due_date_bst` → `test: hierarchy + BST correctness`.

**Expected output:** `project_tree` prints a readable nested view; `next_due` returns the single most urgent task in better than linear time on average.

**Estimated completion time:** 90–120 min.

---

## Day 7 — DSA: Heaps & Priority Queues — WEEKLY MILESTONE DAY

**Learning objectives:** Recognize "give me the top/smallest/most-urgent K" as a heap problem by reflex; know `heapq`'s API cold.

**Theory topics:** Heap property (min-heap/max-heap), array-backed heap representation, heap insert/extract complexity (O(log n)), use cases (priority scheduling, top-K problems, merge K sorted lists revisited).

**Hands-on coding exercises:** Implement a min-heap from scratch using an array (no `heapq`) with `push`/`pop`/`peek`, to actually understand the sift-up/sift-down mechanics; then redo it with `heapq` and compare code size.

**DSA practice:** Easy: *Last Stone Weight* · Medium: *Kth Largest Element in an Array*, *Top K Frequent Elements* (revisit Day 4's hash approach, now compare with a heap approach) · Hard: *Find Median from Data Stream*.

**SQL practice:** Not started.
**Database Design practice:** Not started.
**System Design concepts:** Not started.

**Revision tasks:** Full review day — see Weekly Milestone below instead of a single day's revision task.

**Flashcards / cheat sheet:** Min-heap: smallest element always at index 0; insert/extract are O(log n); building a heap from a list is O(n) (`heapify`), not O(n log n). `heapq` is min-heap only in Python — negate values for a max-heap.

**Interview questions:** Why is heap `heapify` O(n) and not O(n log n)? How would you find the K most frequent elements — compare the hashmap+sort approach (O(n log n)) vs hashmap+heap approach (O(n log k))? How would you maintain a running median efficiently? (Two heaps.)

**End-of-day quiz:**
1. Min-heap extract-min complexity? (O(log n))
2. `heapify` complexity? (O(n))
3. How do you simulate a max-heap with Python's `heapq`? (Push negated values)

### Capstone — Day 7: TaskForge v1.0 — "What's Next" Scheduler (Weekly Integration Build)

**Title:** TaskForge CLI v1 — Priority Scheduler & Week 1 Integration

**Objective:** Tie everything from Days 1–6 into one coherent, demoable CLI app, anchored by a heap-based priority scheduler.

**Problem statement:** A user wants one command — `next` — that tells them what to work on right now, factoring in priority level and due date, computed efficiently even as the task list grows into the thousands.

**Functional requirements:**
- Tasks now have a `priority` field (1=highest) in addition to everything from Days 1–6.
- A min-heap keyed by `(priority, due_date)` gives O(log n) insert and O(1) peek for "what's next."
- `next` command returns the single most urgent task.
- `next_n <k>` returns the top-k most urgent without destroying the heap (pop into a temp list, then restore, or use a heap-copy — be deliberate about which, and say why in a comment).
- All previous features (tags, due-date window queries, undo/redo, notifications, project hierarchy, BST due-date lookup) still work and are reachable from one CLI menu.

**Database schema:** Finalize `schema_notes.md` into a clean conceptual schema (still not implemented in SQL yet — that's Day 11): `tasks(id, title, created_at, due_date, completed_at, priority, project_id)`, `projects(id, name, parent_project_id)`, `tags(id, name)`, `task_tags(task_id, tag_id)`, `action_log(id, task_id, action_type, payload, timestamp)`.

**API design:** N/A still (CLI-only through Week 1 — the API layer is Days 18–20).

**Folder structure:**
```
taskforge/
├── README.md
├── requirements.txt
├── schema_notes.md
├── src/
│   ├── main.py
│   ├── models.py
│   ├── stats.py
│   ├── queries.py
│   ├── tags.py
│   ├── history.py
│   ├── notifications.py
│   ├── project_tree.py
│   ├── due_date_bst.py
│   └── scheduler.py     # new: heap-based priority scheduler
└── tests/
    └── (one test file per module)
```

**Implementation steps:**
1. Add `priority` field to `Task`.
2. Implement `scheduler.py`: a heap of `(priority, due_date, task_id)` tuples, kept in sync whenever a task is added/completed/deleted.
3. Wire `next` and `next_n` into the CLI.
4. Do a full pass wiring every prior day's feature into one consistent CLI menu (this is mostly integration glue, not new logic).
5. Write a README section: "Architecture so far" — one paragraph per module, explicitly naming which DSA pattern backs it (this becomes interview-ready talking points).
6. Tag the commit/release as `v1.0`.

**Stretch goals:** Make the heap auto-rebuild lazily (deletions just mark stale, rebuild on next `heapify` call) instead of eagerly removing from the heap (a real-world heap-with-deletions tradeoff worth being able to explain).

**GitHub commit milestones:** `feat: priority field` → `feat: heap scheduler` → `feat: next/next_n commands` → `chore: CLI integration pass` → `docs: architecture README` → `release: v1.0`.

**Expected output:** A single CLI session where you can add tagged, prioritized, due-dated tasks under hierarchical projects, undo mistakes, get notified of changes, and ask `next`/`next_n` for what to work on — all backed by the correct data structure for the job, and you can explain why for each one.

**Estimated completion time:** 2–2.5 hours (this is the heaviest day — budget extra time today, it's worth it).

---

## WEEKLY MILESTONE — End of Week 1

**Larger integrating project:** TaskForge CLI v1.0 (above) — already designed to be the integration point, so this *is* the milestone deliverable, not a separate piece of work.

**Mock interview (Day 7, 45 min):** Pick 2 problems cold from this week's reference list (one you haven't done, one you have but redo without notes). Talk out loud the entire time: clarify constraints → state approach → state complexity → code → test with an example → discuss edge cases. Record yourself.

**Code review checklist (apply to TaskForge as it stands):**
- [ ] Every data structure choice (list/dict/set/stack/queue/heap/tree) has a one-line comment justifying it
- [ ] No function mixes "business logic" and "printing to the CLI" — keep them separable (this matters more from Day 18 onward, start the habit now)
- [ ] Tests exist for every module's core happy path + at least one edge case
- [ ] No bare `except:` clauses — exceptions are specific
- [ ] README accurately describes how to run the project from a clean clone

**Performance analysis:** For each module, write down the Big-O of its main operation and whether that's actually the bottleneck given realistic data sizes (a 200-task to-do list doesn't need to worry about constant factors; be honest about what scale actually matters here vs. premature optimization).

**Knowledge gaps (fill in honestly, don't skip this):**
- Which DSA pattern from this week did you need to look at hints for more than once?
- Which `heapq`/linked-list/tree operation did you have to look up syntax for? (Fine on Day 1 of learning it, a flag if still true by Day 7)
- Is there a problem from the reference list this week you avoided entirely? Why?

**Revision checklist:**
- [ ] Redo one Easy and one Medium problem from each of this week's 6 patterns (Arrays, Two Pointers/Sliding Window, Hashing, Stack/Queue/LinkedList, Trees/BST, Heaps) — 12 problems total, timed, no notes
- [ ] Re-explain, out loud, why each data structure in TaskForge was chosen over the alternatives
- [ ] Confirm `git log` shows daily commits — if any day is missing commits, that's a process gap to fix in Week 2, not just a content gap
