# DSA Engine

## Overview

The DSA Engine delivers **150 curated problems** organized by 15 patterns, aligned with the 30-day calendar. Problems progress Easy → Medium → Hard cumulatively — never skip reps after Day 10.

Source: [resources/dsa.md](../resources/dsa.md) (from `files/02_REFERENCE_LISTS.md`).

See [20_DSA_ENGINE.md](20_DSA_ENGINE.md), [17_LEARNING_ENGINE.md](17_LEARNING_ENGINE.md).

---

## Pattern Categories (15 × 10)

| # | Pattern | Intro Day | Example Problems |
|---|---|---|---|
| 1 | Arrays & Strings | 2 | Two Sum, Best Time to Buy/Sell Stock, Merge Intervals |
| 2 | Two Pointers | 3 | Valid Palindrome, 3Sum, Trapping Rain Water |
| 3 | Sliding Window | 3 | Longest Substring Without Repeating, Min Window Substring |
| 4 | Hashing | 4 | Group Anagrams, Top K Frequent, LRU Cache |
| 5 | Stacks & Queues | 5 | Valid Parentheses, Daily Temperatures, Largest Rectangle |
| 6 | Linked Lists | 5 | Reverse LL, Merge K Sorted Lists |
| 7 | Trees | 6 | Max Depth, Level Order, Serialize/Deserialize |
| 8 | Binary Search Trees | 6 | Validate BST, Kth Smallest, LCA |
| 9 | Heaps / Priority Queues | 7 | Kth Largest, Task Scheduler, Meeting Rooms II |
| 10 | Graphs | 8 | Number of Islands, Course Schedule, Dijkstra |
| 11 | Backtracking | 9 | Subsets, Permutations, N-Queens |
| 12 | Dynamic Programming | 10 | Climbing Stairs, Coin Change, LIS, Edit Distance |
| 13 | Greedy | 10 | Jump Game, Non-overlapping Intervals |
| 14 | Binary Search | 10+ | Search Rotated Array, Median of Two Sorted |
| 15 | Bit Manipulation / Trie / Design | 10+ | Implement Trie, Design Twitter, LFU Cache |

---

## Daily Problem Selection

For Day *N*:
1. Primary pattern = today's topic pattern
2. Include 1 Easy (warmup), 2 Medium, 1 Hard (stretch)
3. Include 1 "review" problem from prior week (spaced repetition)
4. Link to external platform (LeetCode/NeetCode URL in `dsa_problems.external_url`)

---

## Submission Tracking

```
POST /dsa/submissions
{
  "problem_id": 42,
  "status": "completed|attempted|skipped",
  "time_minutes": 35,
  "notes": "Used hashmap approach, O(n)"
}
```

Feeds [26_ANALYTICS.md](26_ANALYTICS.md) pattern weakness heatmap.

---

## TaskForge DSA Integration

| Pattern | TaskForge Feature |
|---|---|
| Heaps | Priority scheduler (`GET /tasks/next?n=`) |
| Graphs | Dependency DAG + cycle detection |
| Hashing | Tag deduplication |
| Trees | Project hierarchy |
| DP/Greedy | Optimal sprint planning |

Interview defense: "Why heap over sorting each time?" — O(log n) insert/extract vs O(n log n) full sort.

---

## Mock Interview Integration

- **Day 7:** DSA mock — arrays through heaps, 2 problems timed
- **Day 14:** DSA + SQL mock
- **Day 28:** Full mock includes 1 DSA problem

See [24_INTERVIEW_ENGINE.md](24_INTERVIEW_ENGINE.md).

---

## Related Documents

- [resources/dsa.md](../resources/dsa.md)
- [17_LEARNING_ENGINE.md](17_LEARNING_ENGINE.md)
- [24_INTERVIEW_ENGINE.md](24_INTERVIEW_ENGINE.md)
