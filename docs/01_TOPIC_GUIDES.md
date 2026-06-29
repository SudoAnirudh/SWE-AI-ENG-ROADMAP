# Topic Guides

Each of the 10 mandated topics, covering: why it matters, beginner explanation, core concepts, advanced concepts, visual intuition, real-world examples, common mistakes, interview questions, practice exercises, best free resources, and time required.

---

## 1. Programming Fundamentals

**Why it matters:** Every DSA problem and every backend service is bottlenecked by how well you actually know your language. Weak fundamentals show up as slow, bug-prone code under interview pressure.

**Beginner explanation:** Programming fundamentals = how data is stored (variables, types), how control flows (loops, conditionals, recursion), how code is organized (functions, classes), and how to reason about *cost* (time/space complexity) before you even run the code.

**Core concepts:** mutability vs immutability, pass-by-reference vs pass-by-value semantics in Python, list/dict/set/tuple internals, comprehensions, generators/iterators, `*args`/`**kwargs`, closures, decorators, exception handling, Big-O/Big-Ω/Big-Θ.

**Advanced concepts:** the GIL and what it actually restricts, memory model (stack vs heap, reference counting), generator-based coroutines, metaclasses (aware-of, not mastery-required), profiling (cProfile, time complexity vs real-world constant factors).

**Visual intuition:** think of Big-O as "how does the work grow if I double the input?" — O(1) stays flat, O(log n) barely grows, O(n) doubles, O(n²) quadruples, O(2ⁿ) explodes. Draw this as a literal graph once; it'll stick permanently.

**Real-world examples:** a dict lookup (O(1)) vs scanning a list (O(n)) is the difference between an app feeling instant and feeling broken at scale; Python's GIL is why CPU-bound Python services use multiprocessing, not threading, for parallelism.

**Common mistakes:** assuming `list.append` is O(n) (it's amortized O(1)); mutating a list while iterating it; using `==` vs `is` incorrectly; not knowing that string concatenation in a loop is O(n²) (use `''.join()`); confusing shallow vs deep copy.

**Interview questions:**
1. What's the difference between a list and a tuple, and when would you choose each?
2. Explain Python's GIL and its practical impact on multi-threaded code.
3. What's the time complexity of dict lookup, and why?
4. What's the difference between `is` and `==`?
5. How does Python handle memory management/garbage collection?

**Practice exercises:** implement your own `Stack`/`Queue` class from scratch using a list; write a decorator that times any function; write a generator that lazily produces the Fibonacci sequence; profile two implementations of the same function and compare.

**Best free resources:** *CS50P (Harvard, edX/YouTube)*, *Python official docs — Data Structures tutorial*, *"Big-O Cheat Sheet" (bigocheatsheet.com)*, *Corey Schafer's Python YouTube series*.

**Time required:** 1 day dedicated (Day 1), reinforced continuously.

---

## 2. Data Structures & Algorithms (DSA)

**Why it matters:** This is still the primary filter at every FAANG-tier company and most well-funded startups. It's not about memorizing 150 problems — it's about pattern recognition under time pressure.

**Beginner explanation:** A data structure is a way of organizing data (array, list, tree, graph, heap); an algorithm is a step-by-step procedure operating on that data (sort, search, traverse). Interview DSA is really "given new data, which structure/algorithm pattern applies?"

**Core concepts:** arrays/strings, two pointers, sliding window, hashing, stacks/queues, linked lists, trees, binary search trees, heaps/priority queues, graphs (BFS/DFS), recursion, backtracking, binary search, basic dynamic programming.

**Advanced concepts:** advanced DP (interval DP, bitmask DP, DP on trees), graph algorithms (Dijkstra, Union-Find, topological sort, Bellman-Ford), tries, segment trees/Fenwick trees, advanced greedy proofs, amortized analysis.

**Visual intuition:** trees = upside-down family trees; graphs = a social network (nodes=people, edges=friendships); heaps = a "priority line" where the most urgent item is always at the front regardless of arrival order; DP = filling in a table where each cell only needs answers to *smaller* versions of the same question.

**Real-world examples:** route-finding (Dijkstra/A*) in maps; autocomplete (tries); job schedulers (heaps); dependency resolution in build systems (topological sort/graphs); LRU cache (hashmap + doubly linked list) used in literally every browser and CDN.

**Common mistakes:** jumping to code before stating the approach out loud; not asking about input constraints (size, duplicates, sorted?) before choosing an algorithm; ignoring edge cases (empty input, single element); not stating time/space complexity unprompted; brute-forcing when a pattern is obviously sliding-window or two-pointer.

**Interview questions:** "Find the two numbers in this array that sum to a target" (Two Sum); "Find the longest substring without repeating characters"; "Detect a cycle in a linked list"; "Find the kth largest element"; "Number of islands in a grid"; "Top K frequent elements"; "Course schedule (can all courses be finished?)".

**Practice exercises:** see `02_REFERENCE_LISTS.md` for the full 150-problem list, organized by pattern.

**Best free resources:** *NeetCode (YouTube + neetcode.io, the 150 list)*, *Striver's A2Z DSA Course (YouTube/takeUforward)*, *LeetCode (free tier covers 80%+ of what you need)*, *VisuAlgo.net (algorithm visualizations)*, *"Grokking Algorithms" (book, very beginner-friendly)*.

**Time required:** ~9–10 dedicated days for first pass (Days 2–10), then daily practice reps for the rest of the 30 days.

---

## 3. SQL

**Why it matters:** Almost every backend role — and most AI Engineer roles, since you'll be querying feature stores and analytics tables — tests SQL directly, often via a live screen-share query exercise.

**Beginner explanation:** SQL is how you ask structured questions of a relational database: "give me," "where," "grouped by," "joined with." Once you can read a schema and translate an English question into a query, you're 80% there.

**Core concepts:** SELECT/WHERE/ORDER BY/LIMIT, all join types (INNER/LEFT/RIGHT/FULL/CROSS), GROUP BY + HAVING, aggregate functions, subqueries (scalar, correlated), set operations (UNION/INTERSECT/EXCEPT).

**Advanced concepts:** window functions (RANK, ROW_NUMBER, LAG/LEAD, running totals), common table expressions (CTEs) including recursive CTEs, query execution plans (EXPLAIN/EXPLAIN ANALYZE), indexing strategy, transaction isolation levels, query optimization (avoiding N+1, covering indexes).

**Visual intuition:** a JOIN is two tables laid side by side, glued by a matching key column — picture a Venn diagram for INNER vs LEFT vs FULL joins; a window function is "GROUP BY that doesn't collapse rows" — you keep every row but attach a calculation computed *across* a window of related rows.

**Real-world examples:** computing weekly active users (window functions + date bucketing); finding all orders without a corresponding payment (LEFT JOIN + IS NULL); leaderboard ranking (RANK()); org-chart traversal (recursive CTE).

**Common mistakes:** confusing WHERE vs HAVING (WHERE filters rows before grouping, HAVING after); forgetting NULL breaks `=` comparisons (`NULL = NULL` is not true); writing correlated subqueries that are accidentally O(n²); not indexing foreign keys; SELECT * in production code.

**Interview questions:** "Find the second-highest salary"; "Find duplicate emails"; "Find customers who never placed an order"; "Write a query to compute month-over-month growth"; "Explain the difference between RANK, DENSE_RANK, and ROW_NUMBER."

**Practice exercises:** see `02_REFERENCE_LISTS.md` for the 100-question list.

**Best free resources:** *LeetCode SQL 50 (free)*, *Mode Analytics SQL Tutorial (free, excellent for window functions)*, *PostgreSQL official docs/tutorial*, *SQLBolt (interactive, beginner-friendly)*, *"SQL Murder Mystery" (free, fun way to drill joins/filtering)*.

**Time required:** 4 dedicated days (Days 11–14), reinforced via every capstone day after.

---

## 4. Database Design

**Why it matters:** Knowing SQL syntax isn't the same as designing a schema that won't fall apart at scale or under concurrent writes — this is its own interview category ("design a database for X").

**Beginner explanation:** Database design = deciding what tables exist, what columns they have, how they relate (foreign keys), and what rules (constraints) keep the data honest.

**Core concepts:** entity-relationship (ER) modeling, primary/foreign keys, normalization (1NF/2NF/3NF) and *when to denormalize anyway*, data types and constraints, one-to-many/many-to-many relationships (junction tables).

**Advanced concepts:** ACID properties, transaction isolation levels (read committed, repeatable read, serializable) and the anomalies each prevents, indexing internals (B-tree vs hash index), sharding/partitioning strategies, SQL vs NoSQL tradeoffs, CAP theorem as it applies to data storage choices, event sourcing/CQRS basics.

**Visual intuition:** an ER diagram is a map — boxes are entities (nouns), lines are relationships (verbs), and the "crow's foot" notation on each end tells you the cardinality (one vs many). Normalization is "don't write the same fact in two places," denormalization is "duplicate it on purpose because reads matter more than write-simplicity here."

**Real-world examples:** Instagram's follower graph (many-to-many via a junction table); a bank's ledger (strict ACID, serializable isolation — you cannot have a race condition on money); a social feed's denormalized "feed cache" table (read-heavy, eventual consistency is fine).

**Common mistakes:** over-normalizing to the point every query needs 6 joins; under-normalizing and getting data integrity bugs (the same fact disagreeing in two rows); not modeling many-to-many relationships with a junction table; ignoring indexing until performance already hurts; choosing NoSQL because it's trendy rather than because the access pattern demands it.

**Interview questions:** "Design a database schema for a ride-sharing app"; "What's the difference between 2NF and 3NF?"; "When would you denormalize a table?"; "Explain ACID with an example where violating each property causes a real bug"; "How would you design a schema to support both a user's posts and their followers efficiently?"

**Practice exercises:** see `02_REFERENCE_LISTS.md` for 50 DB design questions.

**Best free resources:** *"Designing Data-Intensive Applications" by Martin Kleppmann (the single best book for this — invest in it even if you skip other books)*, *dbdiagram.io (free ER diagramming)*, *freeCodeCamp's "Relational Database" course*, *CMU Database Systems lectures (free on YouTube, advanced but excellent)*.

**Time required:** 3 dedicated days (Days 15–17).

---

## 5. Backend Development

**Why it matters:** This is where DSA + SQL + DB design actually become a shippable product. Most "SWE Intern" roles are backend-leaning, and AI Engineer roles increasingly require you to wrap models in production-grade APIs.

**Beginner explanation:** Backend development is building the server-side logic that receives requests (from a browser, app, or another service), does something with data (read/write a database, call another API), and sends a response back — usually as a REST API.

**Core concepts:** HTTP methods/status codes, REST API design (resources, nouns not verbs in URLs, idempotency), request validation, ORMs (SQLAlchemy), authentication (sessions vs JWT vs OAuth), authorization (RBAC), middleware, error handling patterns.

**Advanced concepts:** caching layers (Redis, cache invalidation strategies), rate limiting (token bucket/sliding window), background job queues (Celery/RQ/async workers), API versioning, idempotency keys for payment-style endpoints, webhooks, GraphQL as an alternative to REST.

**Visual intuition:** picture the backend as a restaurant kitchen — the API is the menu (what you can ask for), the controller/route is the waiter taking the order, the service layer is the chef doing the actual work, the database is the pantry, and middleware is the health inspector checking everything coming in and going out.

**Real-world examples:** a JWT-based login flow (stateless auth used everywhere); a Redis cache in front of a slow DB query (the pattern behind basically every "feels instant" app); a Celery worker sending emails asynchronously instead of blocking the request.

**Common mistakes:** putting business logic directly in route handlers (no service layer); not validating input at the API boundary; storing passwords without proper hashing (bcrypt/argon2, never plain or simple hash); blocking the main request thread on slow operations instead of queuing them; forgetting to set cache expiry (stale data forever).

**Interview questions:** "Walk me through what happens when a user logs in, end to end"; "How would you design rate limiting for a public API?"; "What's the difference between authentication and authorization?"; "When would you use a message queue vs a direct API call?"; "How do you handle a slow third-party API call in your backend?"

**Practice exercises:** build a CRUD API with auth from scratch (this is literally Days 18–20 of the plan); add Redis caching to a slow endpoint and benchmark before/after; implement rate limiting middleware.

**Best free resources:** *FastAPI official docs (excellent, doubles as a tutorial)*, *"Designing Data-Intensive Applications" (again — it covers backend-adjacent distributed concerns too)*, *freeCodeCamp's Backend/API courses*, *Real Python's API tutorials*.

**Time required:** 3 dedicated days (Days 18–20).

---

## 6. System Design

**Why it matters:** For internships this is tested lightly (often just "how would you scale X"), but it's the single highest-leverage topic for full-time conversion and for differentiating yourself as an intern candidate who thinks beyond "does it run."

**Beginner explanation:** System design is answering "how do you build this so it works for 10 users *and* 10 million users, stays up when parts fail, and stays fast?" It's about tradeoffs, not a single right answer.

**Core concepts:** scalability (vertical vs horizontal), load balancing, caching strategies (cache-aside, write-through), CAP theorem, database replication/sharding, CDNs, API gateways, the request lifecycle of a large-scale web app.

**Advanced concepts:** consistent hashing, consensus algorithms (Raft/Paxos at a conceptual level), eventual consistency patterns, rate limiting at scale, designing for multi-region failover, back-of-the-envelope capacity estimation (QPS, storage, bandwidth math).

**Visual intuition:** draw every system as boxes-and-arrows: client → load balancer → application servers (plural!) → cache → database (with a replica). Once you can draw that skeleton from memory in 60 seconds, every "design X" question is just "what's different/special about X" layered on top.

**Real-world examples:** a CDN caching static assets near users (why Netflix doesn't serve every video from one data center); database read replicas (why most apps can read-scale easily but write-scale is hard); consistent hashing (why adding a server to a cache cluster doesn't invalidate everything).

**Common mistakes:** jumping straight to a "perfect" architecture without doing requirements/capacity estimation first; not asking clarifying questions (read-heavy or write-heavy? how many users? consistency requirements?); over-engineering for scale you don't have; forgetting to mention monitoring/observability; ignoring failure modes (what happens when the cache dies?).

**Interview questions:** see `02_REFERENCE_LISTS.md` for 50 system design prompts (URL shortener, rate limiter, news feed, chat app, etc.)

**Practice exercises:** for each of 3–5 classic systems, do the full exercise: requirements → capacity estimate → high-level diagram → deep dive on one component → identify bottlenecks/failure modes.

**Best free resources:** *"Designing Data-Intensive Applications" (the whole book, honestly)*, *ByteByteGo (YouTube + free newsletter)*, *Gaurav Sen's System Design YouTube series*, *"System Design Primer" (github.com/donnemartin/system-design-primer — free, extremely thorough)*.

**Time required:** 3 dedicated days (Days 21–23).

---

## 7. Distributed Systems

**Why it matters:** Real production systems aren't one server — they're many machines coordinating, and that coordination is where the genuinely hard, genuinely interesting interview questions live (and where outages come from).

**Beginner explanation:** A distributed system is multiple computers working together to look like one system to the user, while dealing with the reality that networks are unreliable and machines can fail independently.

**Core concepts:** microservices vs monoliths, message queues (pub/sub vs point-to-point), service discovery, replication (leader-follower), idempotency in distributed retries, the fallacies of distributed computing (network is reliable — it isn't, etc.).

**Advanced concepts:** consensus (Raft/Paxos), distributed transactions (two-phase commit, saga pattern), eventual vs strong consistency tradeoffs in practice, circuit breakers, distributed tracing, exactly-once vs at-least-once delivery semantics.

**Visual intuition:** picture a relay race instead of one runner — the baton (the request/data) has to be handed off correctly even if one runner stumbles; a message queue is a mailbox that holds messages until the recipient is ready, decoupling sender and receiver in time.

**Real-world examples:** order processing using a saga pattern across inventory/payment/shipping microservices; Kafka as the backbone of event-driven architectures (e.g., every "user did X" event fanning out to multiple consumers); leader election in a database cluster (only one node accepts writes at a time).

**Common mistakes:** assuming network calls always succeed (no retry/timeout logic); building synchronous chains of microservice calls (one slow service cascades into a full outage); not designing for idempotency (a retried payment charging twice); ignoring clock skew when reasoning about event ordering.

**Interview questions:** "How would you design a system to process payments exactly once?"; "What's the difference between at-least-once and exactly-once delivery?"; "Why would you split a monolith into microservices, and what does it cost you?"; "Explain the CAP theorem with a concrete failure scenario."

**Practice exercises:** split a single service into two communicating over a message queue (this is Day 24's capstone step); simulate a network partition and observe how your system behaves.

**Best free resources:** *"Designing Data-Intensive Applications" (chapters 5, 8, 9 specifically)*, *MIT 6.824 Distributed Systems lectures (free, advanced, the gold standard)*, *Confluent's free Kafka tutorials*, *Martin Kleppmann's "Distributed Systems" lecture series on YouTube*.

**Time required:** 1 dedicated day (Day 24) — this is intentionally light for an intern-level plan; it's conceptual exposure, not mastery.

---

## 8. AWS Cloud

**Why it matters:** Almost every job posting lists "cloud experience" as a plus, and being able to say "I deployed and ran this myself" in an interview is disproportionately convincing versus saying "I learned the theory."

**Beginner explanation:** AWS rents you computers (EC2), storage (S3), managed databases (RDS), and dozens of other building blocks, on demand, billed by usage — so you build infrastructure without owning hardware.

**Core concepts:** EC2 (compute), S3 (object storage), RDS (managed relational DB), IAM (permissions/roles), VPC basics (networking/security groups), Elastic Beanstalk or simple EC2 deployment.

**Advanced concepts:** Lambda (serverless functions), API Gateway, auto-scaling groups, CloudWatch (monitoring/logging), basic CI/CD (CodePipeline or GitHub Actions deploying to AWS), cost optimization basics.

**Visual intuition:** think of AWS as a hardware store with infinite inventory — EC2 is "rent a computer," S3 is "rent infinite file cabinets," RDS is "rent a pre-configured database server someone else maintains," Lambda is "pay only for the seconds your code actually runs."

**Real-world examples:** hosting TaskForge's backend on EC2 behind a load balancer; storing user-uploaded files in S3; using RDS instead of self-managing Postgres; a Lambda function triggered by an S3 upload to process a file automatically.

**Common mistakes:** overly permissive IAM policies (`*` on everything); leaving an S3 bucket public by accident; not setting up budgets/billing alerts (real horror stories exist); treating EC2 as "set and forget" with no monitoring.

**Interview questions:** "What's the difference between EC2 and Lambda, and when would you choose each?"; "How does IAM work, conceptually?"; "What's the difference between S3 and EBS?"; "How would you set up a basic CI/CD pipeline to deploy a web app to AWS?"

**Practice exercises:** deploy TaskForge's backend to an EC2 instance manually (Day 25); then redo part of it serverlessly with Lambda + API Gateway (Day 26); set up a GitHub Actions pipeline that deploys on push to main.

**Best free resources:** *AWS Free Tier (use it directly — there's no substitute for doing this hands-on)*, *AWS Skill Builder (free courses)*, *freeCodeCamp's AWS Certified Cloud Practitioner course (YouTube, free, good baseline)*, *"AWS in Plain English" style blog posts for conceptual gaps*.

**Time required:** 2 dedicated days (Days 25–26).

---

## 9. Docker & Kubernetes

**Why it matters:** Containerization is the default deployment unit of the modern industry; even an intern is expected to know what a `Dockerfile` does and roughly how a pod/deployment works.

**Beginner explanation:** Docker packages your app plus everything it needs to run (dependencies, runtime, OS libraries) into one portable unit called a container, so "works on my machine" stops being a problem. Kubernetes (K8s) is the system that runs, restarts, and scales many containers across many machines automatically.

**Core concepts:** images vs containers, `Dockerfile` syntax, `docker-compose` for multi-container local setups, K8s pods/deployments/services, basic `kubectl` commands.

**Advanced concepts:** multi-stage Docker builds (smaller images), K8s ConfigMaps/Secrets, horizontal pod autoscaling, readiness/liveness probes, Helm charts, basic service mesh awareness.

**Visual intuition:** a Docker image is a recipe; a container is the dish made from that recipe — you can make many identical dishes (containers) from one recipe (image). Kubernetes is the restaurant manager deciding how many dishes to keep ready, replacing any that get dropped (crash), and routing customers (traffic) to whichever dish is ready.

**Real-world examples:** dockerizing TaskForge's FastAPI backend + Postgres + Redis with `docker-compose` for one-command local setup; a K8s deployment with 3 replicas of the API behind a service, auto-restarted if one crashes.

**Common mistakes:** building huge images by not using multi-stage builds or `.dockerignore`; baking secrets directly into images; not setting resource limits in K8s (one pod can starve the cluster); confusing a Deployment with a Pod (a Deployment manages Pods, you almost never create bare Pods).

**Interview questions:** "What's the difference between a Docker image and a container?"; "What does a Kubernetes Deployment actually manage?"; "How would you pass secrets to a containerized app safely?"; "What's the difference between a Service and an Ingress in K8s?"

**Practice exercises:** write a `Dockerfile` for TaskForge's API; write a `docker-compose.yml` running API + Postgres + Redis together; write K8s manifests (Deployment + Service) and run them on a local cluster (minikube/kind).

**Best free resources:** *Docker official "Get Started" docs*, *TechWorld with Nana's Docker & Kubernetes YouTube series (extremely well-regarded, free)*, *Kubernetes official docs tutorials*, *killercoda.com (free interactive K8s sandboxes)*.

**Time required:** 1 dedicated day (Day 27) — enough for working knowledge, not certification-depth.

---

## 10. AI System Design

**Why it matters:** This is your differentiator given your existing LLM/AI project background — but interviewers will test it as *engineering*, not just "I called an API." Expect questions on serving, evaluation, cost, and failure modes, not just prompting.

**Beginner explanation:** AI System Design is system design applied to systems where a model (often an LLM) is a core component — covering how you serve it, ground it in real data (RAG), keep it within latency/cost budgets, and evaluate whether it's actually working.

**Core concepts:** LLM inference basics (tokens, context windows, latency/cost tradeoffs), RAG architecture (chunking, embeddings, vector search, retrieval + generation), prompt engineering as an engineering discipline (not guesswork), basic evaluation (golden datasets, human-in-the-loop review).

**Advanced concepts:** agentic systems (tool use, multi-step planning, ReAct-style loops), vector database internals (HNSW/IVF indexing tradeoffs), fine-tuning vs RAG vs prompting decision framework, guardrails/safety filtering, observability for AI systems (logging prompts/outputs, drift detection), cost optimization (caching, model routing/cascading).

**Visual intuition:** RAG is "open-book exam" instead of "memorize everything" — the model doesn't need every fact baked in; it retrieves the relevant page first, then answers using it. An agent is a junior employee who can use tools (search, calculator, APIs) and decides *which* tool to use and when, in a loop, instead of answering in one shot.

**Real-world examples:** a customer support bot that retrieves your actual docs before answering (RAG) instead of hallucinating; an AI coding assistant deciding to run a linter, then a test suite, then summarize results (agentic tool use); caching identical prompts to cut LLM API costs at scale.

**Common mistakes:** treating prompting as the whole system (ignoring retrieval quality, which usually matters more than prompt wording); no evaluation harness (shipping changes based on vibes); not handling the model being wrong/unavailable (no fallback, no timeout); ignoring cost at scale (every request hitting the most expensive model by default); conflating "fine-tuning" and "RAG" as interchangeable when they solve different problems.

**Interview questions:** "When would you use RAG vs fine-tuning?"; "How would you evaluate whether a prompt change actually improved output quality?"; "Walk me through the architecture of a RAG system end to end"; "How would you design an AI agent that can fail safely?"; "How do you control cost when serving an LLM-backed feature at scale?"

**Practice exercises:** build the RAG-based "ask your tasks" feature (Day 28) and the auto-triage agent (Day 29) for TaskForge; write a small evaluation script that scores agent outputs against 10 hand-labeled examples.

**Best free resources:** *Anthropic's and OpenAI's own engineering blogs/docs (prompting + tool-use guides)*, *DeepLearning.AI's short courses on RAG/agents (free)*, *LangChain/LlamaIndex docs (even if you don't use the framework, the concepts transfer)*, *"Designing Machine Learning Systems" by Chip Huyen (book, the best single resource bridging ML and systems thinking)*.

**Time required:** 2 dedicated days (Days 28–29), building directly on your existing project experience.
