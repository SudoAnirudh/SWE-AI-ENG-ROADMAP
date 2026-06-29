// 30-Day SWE/AI Engineer Interview Roadmap — Data Module

const ROADMAP_DATA = {
  curriculum: [
    {
      day: 1,
      phase: "Fundamentals",
      topic: "Python Internals & Big-O",
      objectives: [
        "Reason about code efficiency (time and space complexity) before executing it",
        "Understand Python's list, dict, set, and tuple memory structures under the hood",
        "Recognize mutable vs immutable behavior and shallow vs deep copy pitfalls"
      ],
      theory: `Big-O notation describes the upper bound of an algorithm's execution time or space usage as input size (n) grows. Python's data structures are built in C:
- **Lists** are dynamic arrays. Access is O(1). Appending is O(1) amortized, but inserting at index 0 is O(n) because all elements must shift.
- **Dicts & Sets** use open-addressing hash tables. Lookup, insertion, and deletion are O(1) average. In worst-case collisions (poor hashing), it degrades to O(n).
- **Tuples** are static arrays. They are immutable and take less memory than lists.
- **Mutability**: Mutable objects (lists, dicts, sets) can change value in place. Immutable objects (ints, strings, tuples) cannot. Passing mutables to functions passes references, causing accidental side-effects.
- **Copies**: A shallow copy constructs a new collection but references the same child objects. A deep copy recursively copies everything, preventing shared mutation.`,
      code: {
        language: "python",
        content: `import time
import copy

# Mutable modification side-effect example
def add_item(target_list, val=[]): # Bug: mutable default argument
    val.append(target_list)
    return val

# Correct shallow vs deep copy demo
original = [[1, 2], [3, 4]]
shallow = list(original)
deep = copy.deepcopy(original)

original[0][0] = 99
# shallow[0][0] is now 99! (Shares nested references)
# deep[0][0] is still 1. (Complete duplication)

# O(1) vs O(n) search timing
data_list = list(range(1000000))
data_set = set(data_list)

t0 = time.perf_counter()
999999 in data_list # O(n) scan
t_list = time.perf_counter() - t0

t0 = time.perf_counter()
999999 in data_set # O(1) lookup
t_set = time.perf_counter() - t0

print(f"List search: {t_list:.6f}s | Set search: {t_set:.6f}s")`
      },
      dsaPractice: [
        "Two Sum (Easy) — LeetCode 1",
        "Group Anagrams (Medium) — LeetCode 49"
      ],
      capstone: `### TaskForge CLI Bootstrap (v0.1)
- **Objective:** Establish the project folder structure and a basic loop.
- **Tasks:**
  1. Create folder structure: \`src/main.py\`, \`src/models.py\`.
  2. Implement a \`Task\` model in \`models.py\` with fields: \`id\`, \`title\`, \`created_at\`, \`completed\`.
  3. Write a CLI loop in \`main.py\` supporting \`add <title>\`, \`list\`, and \`exit\`. Store tasks in an in-memory Python list.
- **Stretch goal:** Add a boolean flag \`completed\` to the \`Task\` model.`,
      quiz: [
        {
          question: "What is the time complexity of inserting an element at the beginning of a Python list of size N?",
          options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
          answer: 2,
          explanation: "Python lists are dynamic arrays. Inserting at index 0 requires shifting all existing elements one position to the right, which takes O(N) time."
        },
        {
          question: "Which of the following objects is mutable in Python?",
          options: ["String", "Tuple", "List", "Integer"],
          answer: 2,
          explanation: "Lists are mutable, meaning their elements can be modified in place. Strings, tuples, and integers are immutable."
        },
        {
          question: "What does the 'is' operator verify in Python?",
          options: ["If the values are equal", "If they refer to the exact same object in memory", "If they have the same data type", "If they contain similar attributes"],
          answer: 1,
          explanation: "'is' checks object identity (whether two references point to the same memory address), whereas '==' checks value equality."
        }
      ]
    },
    {
      day: 2,
      phase: "Core DSA",
      topic: "Arrays & Strings",
      objectives: [
        "Scan arrays effectively using prefix sums and running accumulators",
        "Understand Kadane's algorithm for maximum subarray sums",
        "Optimize string operations in Python to avoid O(N^2) memory allocations"
      ],
      theory: `Arrays and strings represent contiguous memory allocations. Key patterns:
- **Prefix Sums**: Precompute running sums: \`P[i] = P[i-1] + A[i]\`. This allows Range Sum Queries \`sum(i, j)\` to be solved in O(1) time as \`P[j] - P[i-1]\`.
- **Kadane's Algorithm**: Solves the Maximum Subarray Sum problem in O(n) time. It tracks \`current_max = max(A[i], current_max + A[i])\` and records the global max.
- **String Immobility**: In Python, strings are immutable. Appending to a string in a loop creates a new copy each time, resulting in O(N^2) complexity. To optimize, append to a list and use \`"".join(list)\` which operates in O(N) time.`,
      code: {
        language: "python",
        content: `# Kadane's Algorithm for Maximum Subarray Sum
def max_sub_array(nums):
    max_so_far = nums[0]
    current_max = nums[0]
    for x in nums[1:]:
        current_max = max(x, current_max + x)
        max_so_far = max(max_so_far, current_max)
    return max_so_far

# Prefix Sum Range Queries
class PrefixSumTable:
    def __init__(self, arr):
        self.prefix = [0] * (len(arr) + 1)
        for i, val in enumerate(arr):
            self.prefix[i+1] = self.prefix[i] + val
            
    def query(self, i, j):
        # Sum of range [i, j] inclusive (0-indexed)
        return self.prefix[j+1] - self.prefix[i]`
      },
      dsaPractice: [
        "Contains Duplicate (Easy) — LeetCode 217",
        "Best Time to Buy and Sell Stock (Easy) — LeetCode 121",
        "Product of Array Except Self (Medium) — LeetCode 238",
        "Maximum Subarray (Medium) — LeetCode 53"
      ],
      capstone: `### TaskForge Stats Engine (v0.2)
- **Objective:** Add range queries and completed task streak calculation using array patterns.
- **Tasks:**
  1. Add a CLI command \`done <task_id>\` to mark tasks completed.
  2. Implement an in-memory bucket in \`stats.py\` that maps dates to completion counts.
  3. Write a Kadane-style algorithm to compute the longest continuous streak of days with at least one task completed.
  4. Write tests for streak logic using dummy date sequences.`,
      quiz: [
        {
          question: "What is the time and space complexity of Kadane's algorithm?",
          options: ["O(N) time, O(N) space", "O(N) time, O(1) space", "O(N^2) time, O(1) space", "O(log N) time, O(1) space"],
          answer: 1,
          explanation: "Kadane's algorithm requires a single pass over the array (O(N) time) and maintains only two variables to track maximums (O(1) auxiliary space)."
        },
        {
          question: "Why is string concatenation in a loop (e.g. str += char) a performance anti-pattern in Python?",
          options: ["Python doesn't support += on strings", "Strings are mutable and leak memory", "Strings are immutable, making each append allocate a new string copy costing O(K) where K is the current length", "It triggers a garbage collection scan on every step"],
          answer: 2,
          explanation: "Because strings are immutable, Python must copy the existing string into a newly allocated memory block on every concatenation. For a loop of N iterations, this takes O(N^2) total time."
        },
        {
          question: "Which array query is the Prefix Sum pattern designed to optimize?",
          options: ["Finding the maximum value in any range", "Finding the sum of elements in any range in O(1) time after O(N) preprocessing", "Sorting a range in O(N) time", "Finding the count of duplicate elements in O(1)"],
          answer: 1,
          explanation: "Prefix sums precompute running totals so that any subarray sum from index i to j can be computed instantly via subtraction."
        }
      ]
    },
    {
      day: 3,
      phase: "Core DSA",
      topic: "Two Pointers & Sliding Window",
      objectives: [
        "Deploy Two-Pointer strategies on sorted inputs to optimize O(N^2) searches",
        "Understand the template for variable-size sliding windows to track contiguous ranges",
        "Analyze the performance advantages of maintaining window states incrementally"
      ],
      theory: `These techniques reduce nested loop scans from O(N^2) to O(N):
- **Two Pointers (Opposite direction)**: Typically used on sorted arrays. Start one pointer at index 0 and another at \`len - 1\`. Move them inward based on comparisons (e.g., target sums).
- **Two Pointers (Same direction)**: Used for slow/fast pointer traversal (e.g., cycle detection, finding middle of a linked list).
- **Sliding Window (Fixed)**: Maintain a window of size K. Slide it by adding the next element on the right and removing the leftmost element.
- **Sliding Window (Variable)**: Expand the right pointer to find a valid state. Once constraints are violated, shrink from the left pointer to restore validity while updating maximum/minimum lengths.`,
      code: {
        language: "python",
        content: `# Variable Sliding Window: Longest Substring Without Repeating Characters
def length_of_longest_substring(s):
    seen = {}
    left = 0
    max_len = 0
    
    for right, char in enumerate(s):
        if char in seen and seen[char] >= left:
            left = seen[char] + 1
        seen[char] = right
        max_len = max(max_len, right - left + 1)
        
    return max_len

# Opposite Two Pointers: 3Sum Helper (2Sum on sorted input)
def two_sum_sorted(nums, target, start_idx):
    res = []
    left, right = start_idx, len(nums) - 1
    while left < right:
        curr = nums[left] + nums[right]
        if curr == target:
            res.append((nums[left], nums[right]))
            left += 1
            right -= 1
            while left < right and nums[left] == nums[left - 1]:
                left += 1 # skip duplicates
        elif curr < target:
            left += 1
        else:
            right -= 1
    return res`
      },
      dsaPractice: [
        "Valid Palindrome (Easy) — LeetCode 125",
        "3Sum (Medium) — LeetCode 15",
        "Longest Substring Without Repeating Characters (Medium) — LeetCode 3",
        "Minimum Window Substring (Hard) — LeetCode 76"
      ],
      capstone: `### TaskForge Deadline Radar (v0.3)
- **Objective:** Implement due dates and window-based queries.
- **Tasks:**
  1. Add \`due_date\` to the \`Task\` model.
  2. Implement \`due_soon <days>\` using a sorted task list scan.
  3. Write a sliding window algorithm in \`queries.py\` to identify the busiest N-day window based on task deadlines.
  4. Write a draft of the conceptual SQL database schema in \`schema_notes.md\`.`,
      quiz: [
        {
          question: "Under what general condition is the two-pointer target-sum scan guaranteed to work?",
          options: ["The input array must be sorted", "The array must contain positive integers only", "The array size must be even", "All elements must be unique"],
          answer: 0,
          explanation: "Opposite two-pointer scans for targets depend on the sorted property to determine whether moving the left pointer (increases sum) or right pointer (decreases sum) is correct."
        },
        {
          question: "What is the time complexity of the Sliding Window approach for 'Longest Substring Without Repeating Characters'?",
          options: ["O(N^2)", "O(N log N)", "O(N)", "O(1)"],
          answer: 2,
          explanation: "Both left and right pointers traverse the array at most once, performing O(1) hash map operations at each step, yielding O(N) overall time."
        },
        {
          question: "What distinguishes a Sliding Window approach from a raw Double Loop scan?",
          options: ["It requires more memory", "It avoids recomputing elements by incrementally sliding the boundaries", "It only works on numbers", "It relies on recursion"],
          answer: 1,
          explanation: "Sliding window updates state in O(1) on edge changes, avoiding the redundant recalculations of nested scans that recalculate from scratch."
        }
      ]
    },
    {
      day: 4,
      phase: "Core DSA",
      topic: "Hashing & Frequencies",
      objectives: [
        "Leverage hash maps and sets for amortized O(1) search and insertion",
        "Understand hash collisions and their worst-case complexity impacts",
        "Use hashing to deduplicate items and group keys efficiently"
      ],
      theory: `Hash maps translate keys into array indices using a hash function.
- **Amortized O(1)**: Average case lookup/insert is O(1). If multiple keys hash to the same bucket (collision), standard chains (linked lists/BSTs) or open addressing resolver is used.
- **Sets vs Lists**: Checking if an element exists in a list takes O(n) time. In a set, it takes O(1) time because the element is hashed to its index directly.
- **Frequency Tables**: Use \`collections.defaultdict\` or \`collections.Counter\` to store frequencies for instant lookups during iterations.
- **Hashability**: Only immutable types (strings, integers, tuples containing only immutables) can be hashed. Mutable items (lists, sets, dicts) are not hashable because their value changes, which would break the hash table index lookup.`,
      code: {
        language: "python",
        content: `from collections import defaultdict, Counter

# Group Anagrams using Hashing
def group_anagrams(strs):
    groups = defaultdict(list)
    for s in strs:
        # A sorted tuple of characters serves as a hashable key
        char_key = tuple(sorted(s))
        groups[char_key].append(s)
    return list(groups.values())

# Top K Frequent Elements using Counter
def top_k_frequent(nums, k):
    counts = Counter(nums)
    # Using hash map frequencies + bucket sort (O(N)) or heap (O(N log K))
    return [item for item, _ in counts.most_common(k)]`
      },
      dsaPractice: [
        "Valid Anagram (Easy) — LeetCode 242",
        "Group Anagrams (Medium) — LeetCode 49",
        "Top K Frequent Elements (Medium) — LeetCode 347",
        "Longest Consecutive Sequence (Medium) — LeetCode 128"
      ],
      capstone: `### TaskForge Tagging & Deduplication (v0.4)
- **Objective:** Add categorization and check for duplicates.
- **Tasks:**
  1. Add \`tags: set[str]\` to the \`Task\` model.
  2. Implement an in-memory \`dict[str, set[int]]\` in \`tags.py\` (tag -> task_ids) for O(1) filtering.
  3. Maintain a \`set[str]\` of normalized titles (lowercased) for O(1) duplicate checks.
  4. Warn users immediately in the CLI if they add a task with an existing title.`,
      quiz: [
        {
          question: "Which of the following cannot be used as a key in a Python dictionary?",
          options: ["('apple', 1)", "'apple'", "[1, 2]", "42"],
          answer: 2,
          explanation: "Lists are mutable and therefore unhashable. A dictionary key must be hashable, which requires it to be immutable."
        },
        {
          question: "What is the worst-case lookup time complexity of a hash table with poor collision resolution?",
          options: ["O(1)", "O(log N)", "O(N)", "O(N^2)"],
          answer: 2,
          explanation: "If all elements hash to the same bucket (extreme collision), lookup degrades to a linear scan of a linked list, costing O(N) time."
        },
        {
          question: "What is the time complexity of checking if an item exists in a set vs a list of size N?",
          options: ["Set: O(N), List: O(1)", "Set: O(1), List: O(N)", "Set: O(1), List: O(1)", "Set: O(log N), List: O(N)"],
          answer: 1,
          explanation: "Sets use hash tables to locate items in O(1) time, while lists require a linear scan of up to N elements (O(N) time)."
        }
      ]
    },
    {
      day: 5,
      phase: "Core DSA",
      topic: "Stacks, Queues & Linked Lists",
      objectives: [
        "Apply LIFO (Stack) and FIFO (Queue) logic to processing pipelines",
        "Manipulate pointers to reverse and merge linked lists",
        "Choose correct structures to avoid costly array shifts"
      ],
      theory: `Linear structures dictate access rules:
- **Stacks (LIFO)**: Last In, First Out. Push/pop operate in O(1). Perfect for backtracking, matching parentheses, and undo-redo histories.
- **Queues (FIFO)**: First In, First Out. In Python, use \`collections.deque\` for O(1) enqueue and dequeue operations. Using a standard list for a queue makes dequeueing at index 0 cost O(N) time.
- **Linked Lists**: Nodes connected by pointers. Easy insertion/deletion at pointers (O(1)) but lack random access (O(N) lookup).
- **List Reversal**: Done iteratively by tracking three pointers: \`prev\`, \`curr\`, and \`next_node\`. Update references in place to avoid allocating extra memory.`,
      code: {
        language: "python",
        content: `from collections import deque

# Reversing a Singly Linked List
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverse_list(head):
    prev = None
    curr = head
    while curr:
        next_node = curr.next # save next node
        curr.next = prev      # reverse connection
        prev = curr           # step forward prev
        curr = next_node      # step forward curr
    return prev

# Undo Stack + Bounded Deque Queue
undo_history = []
redo_history = []
notification_queue = deque(maxlen=100) # O(1) double-ended operations`
      },
      dsaPractice: [
        "Valid Parentheses (Easy) — LeetCode 20",
        "Reverse Linked List (Easy) — LeetCode 206",
        "Min Stack (Medium) — LeetCode 155",
        "Merge K Sorted Lists (Hard) — LeetCode 23"
      ],
      capstone: `### TaskForge Action History & Notification Queue (v0.5)
- **Objective:** Implement undo/redo features and an event pipeline.
- **Tasks:**
  1. Define a \`Command\` class (stores action type, payload, and inverse operations).
  2. Implement an \`undo_stack\` and \`redo_stack\` in \`history.py\`.
  3. Add an event queue using \`collections.deque\` in \`notifications.py\`.
  4. Enqueue a notification whenever tasks are added, completed, or deleted, and add a \`process_notifications\` command to clear the queue in order.`,
      quiz: [
        {
          question: "Why is 'list.pop(0)' inefficient for implementing a Queue in Python?",
          options: ["It throws an index error if the list has elements", "It is an O(N) operation because all subsequent elements must shift left in memory", "It requires converting values to strings", "It is not allowed by the Python interpreter"],
          answer: 1,
          explanation: "Because Python lists are dynamic arrays, removing the first element leaves a hole at index 0, requiring the system to shift all remaining elements left by one index (O(N) time)."
        },
        {
          question: "Which data structure is most appropriate for verifying matched brackets (e.g. nested html tags)?",
          options: ["Queue", "Stack", "Min-Heap", "Linked List"],
          answer: 1,
          explanation: "A stack is perfect because opening brackets are pushed, and closing brackets must match the most recently opened bracket (Last In, First Out)."
        },
        {
          question: "When reversing a linked list iteratively, why do we need a third 'next' pointer?",
          options: ["To count nodes", "To create a double link", "To preserve the reference to the rest of the list before modifying 'curr.next'", "To allocate new memory blocks"],
          answer: 2,
          explanation: "Once 'curr.next = prev' is executed, the link to the remaining part of the list is severed. We must save a reference to the next node before modifying it."
        }
      ]
    },
    {
      day: 6,
      phase: "Core DSA",
      topic: "Trees & Binary Search Trees",
      objectives: [
        "Traverse tree nodes recursively and iteratively (DFS and BFS)",
        "Understand BST properties for sorted insertion and logarithmic search",
        "Avoid degradation to O(N) in unbalanced configurations"
      ],
      theory: `Trees represent hierarchical, non-cyclic data graphs:
- **Depth-First Search (DFS)**:
  - *Pre-order* (Root, Left, Right): Best for cloning/copying trees.
  - *In-order* (Left, Root, Right): Returns sorted values when run on a Binary Search Tree (BST).
  - *Post-order* (Left, Right, Root): Best for bottom-up tasks like calculating tree heights or deleting nodes.
- **Breadth-First Search (BFS)**: Traverses level-by-level using a FIFO queue.
- **BST Invariant**: For every node, all values in its left subtree are smaller, and all values in its right subtree are larger.
- **Search Complexity**: O(log N) average. If elements are inserted in sorted order, an unbalanced tree degrades to a linear structure (like a linked list), resulting in O(N) complexity.`,
      code: {
        language: "python",
        content: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

# Validate if a tree is a valid BST
def is_valid_bst(root, min_val=float('-inf'), max_val=float('inf')):
    if not root:
        return True
    if not (min_val < root.val < max_val):
        return False
    # Validate left subtree with upper bound, right subtree with lower bound
    return (is_valid_bst(root.left, min_val, root.val) and
            is_valid_bst(root.right, root.val, max_val))

# Level Order Traversal (BFS)
from collections import deque
def level_order(root):
    if not root: return []
    res, queue = [], deque([root])
    while queue:
        level_size = len(queue)
        curr_level = []
        for _ in range(level_size):
            node = queue.popleft()
            curr_level.append(node.val)
            if node.left: queue.append(node.left)
            if node.right: queue.append(node.right)
        res.append(curr_level)
    return res`
      },
      dsaPractice: [
        "Maximum Depth of Binary Tree (Easy) — LeetCode 104",
        "Invert Binary Tree (Easy) — LeetCode 226",
        "Validate Binary Search Tree (Medium) — LeetCode 98",
        "Binary Tree Level Order Traversal (Medium) — LeetCode 102"
      ],
      capstone: `### TaskForge Project Hierarchy & BST (v0.6)
- **Objective:** Implement project/sub-task hierarchies and a search index.
- **Tasks:**
  1. Add a \`Project\` class forming a tree structure (each project contains sub-projects and tasks).
  2. Implement a recursive \`get_progress()\` function that aggregates completed tasks across all child projects.
  3. Write a CLI command \`project_tree\` that prints the nested project hierarchy.
  4. Write a simple (unbalanced) BST in \`due_date_bst.py\` that indexes tasks by due dates to allow fast date lookups.`,
      quiz: [
        {
          question: "Which traversal of a Binary Search Tree (BST) visits nodes in ascending, sorted order?",
          options: ["Pre-order", "In-order", "Post-order", "Level-order"],
          answer: 1,
          explanation: "An In-order traversal processes the left child, then the root, then the right child. Because of the BST invariant, this always prints elements in ascending order."
        },
        {
          question: "Under what condition does inserting N elements into a standard BST result in O(N^2) total time complexity?",
          options: ["When elements are inserted in random order", "When elements are inserted in sorted (or reverse sorted) order", "When all elements are negative", "When the tree is perfectly balanced"],
          answer: 1,
          explanation: "Inserting sorted elements makes the BST grow in one direction like a linked list, degrading height search times from O(log N) to O(N). N insertions then take O(N^2) time."
        },
        {
          question: "Which traversal is best suited for deleting a tree, parent node last?",
          options: ["Pre-order", "In-order", "Post-order", "BFS"],
          answer: 2,
          explanation: "Post-order processes children first (Left, Right) and parent nodes last (Root), ensuring child nodes are cleared before freeing the parent node."
        }
      ]
    },
    {
      day: 7,
      phase: "Core DSA",
      topic: "Heaps & Priority Queues",
      objectives: [
        "Understand heap properties and array-backed binary tree storage layouts",
        "Perform O(log N) insertion and deletion using sift-up and sift-down operations",
        "Compare the O(N) heapify process with sorting for Top-K extraction problems"
      ],
      theory: `Heaps are binary trees stored in arrays where parents satisfy key inequalities:
- **Min-Heap**: Parent value is less than or equal to child values. Max-Heap is the opposite.
- **Array Storage**: Node at index \`i\` has children at \`2i + 1\` and \`2i + 2\`. Parent is at \`(i-1) // 2\`.
- **Operations**:
  - \`push\`: Add element to end of array and sift-up (heapify up) until heap invariant is restored. Takes O(log N) time.
  - \`pop\`: Replace root with last element and sift-down (heapify down). Takes O(log N) time.
- **Heapify**: Converting an unsorted list into a heap takes O(N) time. This is more efficient than sorting the list (which takes O(N log N) time).
- **Top-K Problems**: Finding the K largest elements in a dataset of size N takes O(N log K) time with a heap of size K, which is more efficient than sorting the entire list (O(N log N) time).`,
      code: {
        language: "python",
        content: `import heapq

# Min-Heap usage in Python
data = [12, 3, 5, 7, 19, 1]
# O(N) in-place transformation
heapq.heapify(data) 

# Insert element: O(log N)
heapq.heappush(data, 2) 

# Extract smallest element: O(log N)
smallest = heapq.heappop(data) 

# Max-Heap workaround (negate values)
max_heap = []
for val in [10, 20, 5]:
    heapq.heappush(max_heap, -val)
    
largest = -heapq.heappop(max_heap) # Returns 20`
      },
      dsaPractice: [
        "Kth Largest Element in an Array (Medium) — LeetCode 215",
        "Top K Frequent Elements (Medium) — LeetCode 347",
        "Find Median from Data Stream (Hard) — LeetCode 295",
        "Last Stone Weight (Easy) — LeetCode 1046"
      ],
      capstone: `### TaskForge Priority Scheduler (v1.0)
- **Objective:** Integrate Week 1 modules and add a priority scheduler.
- **Tasks:**
  1. Add a \`priority\` field (1 = highest) to tasks.
  2. Implement a heap scheduler in \`scheduler.py\` using Python's \`heapq\`. It should store task tuples as \`(priority, due_date, task_id)\`.
  3. Add a CLI command \`next\` that pops and displays the most urgent task from the heap.
  4. Write a README outlining the project's architecture, including which data structures power each feature.`,
      quiz: [
        {
          question: "What is the time complexity of building a heap from an unsorted array of size N using the heapify operation?",
          options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
          answer: 2,
          explanation: "Converting an unsorted array into a heap in place takes O(N) time, as node sift-down costs scale with distance to leaves (bottom-up heap construction)."
        },
        {
          question: "How does Python's built-in heapq library implement a Max-Heap?",
          options: ["By setting heapq.MAX_HEAP = True", "It only supports min-heaps; you must negate numerical values to simulate a max-heap", "Using the heapq.maxheapify() function", "By wrapping values in a MaxObject class"],
          answer: 1,
          explanation: "The 'heapq' module implements min-heaps. To build a max-heap, you negate key values before pushing and negate again when popping."
        },
        {
          question: "In a min-heap stored in a 0-indexed array, what is the parent index of a node at index 10?",
          options: ["5", "4", "9", "3"],
          answer: 1,
          explanation: "The parent of a node at index i is located at index (i - 1) // 2. For i = 10, parent is at (10 - 1) // 2 = 9 // 2 = 4."
        }
      ]
    },
    {
      day: 8,
      phase: "Remaining DSA",
      topic: "Graphs (BFS/DFS, Topological Sort)",
      objectives: [
        "Represent graphs using adjacency lists and grids",
        "Traverse graphs using DFS for connectivity and BFS for shortest paths",
        "Detect cycles and resolve task dependency orders using topological sort"
      ],
      theory: `Graphs are networks of nodes connected by edges. They can be represented using adjacency matrices or adjacency lists (which are more space-efficient for sparse graphs).
- **Graph Traversals**:
  - **DFS**: Uses a recursion stack to explore as deep as possible. Ideal for pathfinding and cycle detection.
  - **BFS**: Uses a queue to explore layer-by-layer. Finding the shortest path in an unweighted graph is a classic BFS application.
- **Topological Sort**: An ordering of vertices in a Directed Acyclic Graph (DAG) such that for every directed edge \`U -> V\`, node \`U\` comes before \`V\`.
  - **Kahn's Algorithm (BFS)**: Uses indegrees (incoming edges). Nodes with 0 indegree are placed in a queue, processed, and their neighbors' indegrees decremented. If the output list size is less than the number of nodes, a cycle exists.`,
      code: {
        language: "python",
        content: `from collections import deque, defaultdict

# Topological Sort (Kahn's Algorithm) for DAG Task Scheduling
def topological_sort(num_tasks, dependencies):
    adj_list = defaultdict(list)
    indegree = {i: 0 for i in range(num_tasks)}
    
    # Build graph and count incoming edges
    for dest, src in dependencies:
        adj_list[src].append(dest)
        indegree[dest] += 1
        
    # Queue nodes with 0 incoming edges
    queue = deque([k for k, v in indegree.items() if v == 0])
    order = []
    
    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbor in adj_list[node]:
            indegree[neighbor] -= 1
            if indegree[neighbor] == 0:
                queue.append(neighbor)
                
    if len(order) != num_tasks:
        raise ValueError("Cycle detected in task dependencies!")
    return order`
      },
      dsaPractice: [
        "Number of Islands (Medium) — LeetCode 200",
        "Course Schedule (Medium) — LeetCode 207",
        "Clone Graph (Medium) — LeetCode 133",
        "Pacific Atlantic Water Flow (Medium) — LeetCode 417"
      ],
      capstone: `### TaskForge Dependency Graph (v0.8)
- **Objective:** Model task dependencies and prevent circular blocking.
- **Tasks:**
  1. Add a \`dependencies\` list of task IDs to tasks in \`models.py\`.
  2. Implement cycle-detection logic using DFS (tracking recursion states: visiting and visited).
  3. Validate new dependencies upon creation; block them if they would introduce a circular reference.
  4. Write a command \`suggest_order\` that returns a topologically sorted list of tasks.`,
      quiz: [
        {
          question: "Which data structure is used to manage node exploration in a Breadth-First Search (BFS)?",
          options: ["Stack", "Queue", "Min-Heap", "Set"],
          answer: 1,
          explanation: "BFS explores neighbors level-by-level, requiring a FIFO Queue to process nodes in the order they were discovered."
        },
        {
          question: "What type of graph is required to perform a Topological Sort?",
          options: ["Undirected Graph", "Cyclic Graph", "Directed Acyclic Graph (DAG)", "Bipartite Graph"],
          answer: 2,
          explanation: "A Topological Sort requires direction to establish ordering and must be acyclic (no loops) to avoid deadlocks (e.g., Task A blocking Task B which blocks Task A)."
        },
        {
          question: "In DFS cycle detection, what does encountering a node currently in the 'visiting' (recursion stack) state mean?",
          options: ["The graph is disconnected", "We found a shortest path", "A cycle exists in the graph", "We completed the traversal successfully"],
          answer: 2,
          explanation: "If you encounter a node that is already on the recursion stack (state 'visiting'), it means a node's path points back to one of its ancestors, confirming a cycle."
        }
      ]
    },
    {
      day: 9,
      phase: "Remaining DSA",
      topic: "Recursion & Backtracking",
      objectives: [
        "Formulate recursive solutions with base cases and recursive steps",
        "Implement backtracking algorithms using state changes, recursion, and restorations",
        "Apply pruning strategies to reduce search space sizes"
      ],
      theory: `Backtracking is an algorithmic approach for finding all (or optimal) solutions by building candidates incrementally and abandoning them ('backtracking') when they cannot be completed:
- **Recursive Structure**:
  - **Base Case**: End of search space, target reached, or invalid configuration.
  - **Recursive Case**: Loop through options, apply state change, recurse, then undo state change (backtrack).
- **Pruning**: Terminating search paths early when they violate constraints (e.g., in Sudoku, if a number is already present in a row/column/box).
- **Combinatorial Complexities**: Often factorial O(N!) or exponential O(2^N). Pruning is critical to keep execution times reasonable.`,
      code: {
        language: "python",
        content: `# Backtracking template: Find all subsets of a set
def subsets(nums):
    res = []
    
    def backtrack(start_idx, current_path):
        # Base case: add copy of current path
        res.append(list(current_path))
        
        for i in range(start_idx, len(nums)):
            # 1. Choose option
            current_path.append(nums[i])
            # 2. Recurse with state step
            backtrack(i + 1, current_path)
            # 3. Backtrack (undo choice)
            current_path.pop()
            
    backtrack(0, [])
    return res`
      },
      dsaPractice: [
        "Subsets (Medium) — LeetCode 78",
        "Combination Sum (Medium) — LeetCode 39",
        "Word Search (Medium) — LeetCode 79",
        "N-Queens (Hard) — LeetCode 51"
      ],
      capstone: `### TaskForge Scheduler Solver (v0.9)
- **Objective:** Automatically assign tasks to daily slots using backtracking.
- **Tasks:**
  1. Add a constraint-solving helper in \`scheduler_solver.py\`.
  2. Implement a backtracking solver that assigns N tasks to M developer slots, ensuring that tasks are completed before their due dates and that dependencies are resolved in order.
  3. Add a CLI command \`solve_sprint\` to print the optimal schedule or report if the constraints are impossible to satisfy.`,
      quiz: [
        {
          question: "What is the primary purpose of the 'backtrack' step in backtracking algorithms?",
          options: ["To allocate new memory blocks", "To reset variables to their previous states so other paths can be explored", "To skip base cases", "To optimize sorting operations"],
          answer: 1,
          explanation: "Backtracking restores state after a recursive call returns. This lets you try alternative paths using shared resources (like lists or sets) without side-effects from failed path attempts."
        },
        {
          question: "What is the typical time complexity of backtracking algorithms that generate all permutations of size N?",
          options: ["O(N)", "O(N log N)", "O(2^N)", "O(N!)"],
          answer: 3,
          explanation: "Permutations of N items total N! possibilities. A backtracking search visiting all permutation states runs in O(N!) time."
        },
        {
          question: "What does search space 'pruning' mean in backtracking?",
          options: ["Sorting the input list first", "Truncating the recursion stack by throwing exceptions", "Stopping search paths early once they violate constraints", "Iterating backward from the end"],
          answer: 2,
          explanation: "Pruning checks constraints at intermediate states and terminates search branches early when they cannot lead to valid solutions, avoiding wasted computation."
        }
      ]
    },
    {
      day: 10,
      phase: "Remaining DSA",
      topic: "Dynamic Programming & Greedy",
      objectives: [
        "Identify overlapping subproblems and optimal substructures",
        "Optimize algorithms using Memoization (Top-down) and Tabulation (Bottom-up)",
        "Apply Greedy strategies and verify local optimal decisions"
      ],
      theory: `Optimization strategies for complex problems:
- **Dynamic Programming (DP)**: Used when problems have:
  - *Overlapping Subproblems*: The same subproblems are solved repeatedly.
  - *Optimal Substructure*: The optimal solution can be constructed from optimal solutions of its subproblems.
- **Approaches**:
  - **Memoization (Top-down)**: Recursion with a cache table (e.g., a dictionary) to store subproblem results.
  - **Tabulation (Bottom-up)**: Fill a table (usually an array/matrix) iteratively, building up from base cases.
- **Greedy Algorithms**: Make the locally optimal choice at each step, hoping to find the global optimum. They run faster than DP but require proofs to confirm correctness.`,
      code: {
        language: "python",
        content: `# Coin Change (DP Tabulation: Bottom-up)
def coin_change(coins, amount):
    # Initialize DP table with large default value
    dp = [amount + 1] * (amount + 1)
    dp[0] = 0 # Base case: 0 coins needed for 0 amount
    
    for val in range(1, amount + 1):
        for coin in coins:
            if val - coin >= 0:
                dp[val] = min(dp[val], dp[val - coin] + 1)
                
    return dp[amount] if dp[amount] <= amount else -1

# Greedy selection: Interval Scheduling (Select max non-overlapping intervals)
def max_meetings(meetings):
    # Sort meetings by their end times
    meetings.sort(key=lambda x: x[1])
    count = 0
    last_end = -1
    for start, end in meetings:
        if start >= last_end:
            count += 1
            last_end = end
    return count`
      },
      dsaPractice: [
        "Climbing Stairs (Easy) — LeetCode 70",
        "Coin Change (Medium) — LeetCode 322",
        "Longest Increasing Subsequence (Medium) — LeetCode 300",
        "Jump Game (Medium) — LeetCode 55"
      ],
      capstone: `### TaskForge Sprint Planner (v1.0)
- **Objective:** Solve sprint capacity planning using the knapsack algorithm.
- **Tasks:**
  1. Add a \`duration\` (hours) and \`value\` (importance score) to tasks.
  2. Implement a 0-1 Knapsack DP algorithm in \`sprint.py\`.
  3. Given a developer's daily capacity (e.g., 8 hours), select the subset of tasks that maximizes total value.
  4. Wire the \`plan_sprint\` command into the CLI.`,
      quiz: [
        {
          question: "What distinguishes Dynamic Programming from divide-and-conquer (e.g., Merge Sort)?",
          options: ["DP uses iteration instead of recursion", "DP resolves overlapping subproblems, whereas divide-and-conquer splits into disjoint subproblems", "DP takes O(1) space", "Divide-and-conquer only works on sorted lists"],
          answer: 1,
          explanation: "Divide-and-conquer splits inputs into independent subproblems. Dynamic Programming is designed for overlapping subproblems, caching results to avoid recalculation."
        },
        {
          question: "What is the difference between Memoization and Tabulation?",
          options: ["Memoization is bottom-up (iterative); Tabulation is top-down (recursive)", "Memoization is top-down (recursive); Tabulation is bottom-up (iterative)", "Memoization does not use storage cache", "Tabulation has worse time complexity"],
          answer: 1,
          explanation: "Memoization starts with the main problem and recursively solves smaller subproblems, caching values. Tabulation builds solutions bottom-up, filling an iterative table starting from base cases."
        },
        {
          question: "When is a Greedy algorithm preferred over Dynamic Programming?",
          options: ["When subproblems do not overlap", "When making local optimal choices leads to a globally optimal solution, resulting in faster O(N) or O(N log N) runs", "When the input size is small", "When exact accuracy is not required"],
          answer: 1,
          explanation: "Greedy algorithms make the local optimal choice at each step. If this greedy choice property yields the global optimum, it runs faster and uses less memory than DP."
        }
      ]
    },
    {
      day: 11,
      phase: "SQL",
      topic: "SELECT, Filters & Joins",
      objectives: [
        "Write structured queries with projection, filtering, and sorting clauses",
        "Differentiate and join tables using INNER, LEFT, RIGHT, and FULL joins",
        "Manage SQL constraints and NULL values during evaluation steps"
      ],
      theory: `Relational databases use SQL to query normalized tables:
- **Order of Execution**: SQL execution order differs from syntax order:
  \`FROM -> JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY -> LIMIT\`
- **Joins**:
  - \`INNER JOIN\`: Returns matching rows in both tables.
  - \`LEFT JOIN\`: Returns all rows from left table, and matching rows from right (fills with NULL if unmatched).
  - \`FULL OUTER JOIN\`: Returns all rows from both tables, filling mismatches with NULL.
- **NULL Handling**: NULL indicates missing/unknown values. Expressions like \`column = NULL\` fail; use \`column IS NULL\` or \`COALESCE(column, fallback)\` instead.`,
      code: {
        language: "sql",
        content: `-- Joining tasks and projects with NULL fallback
SELECT 
    t.id AS task_id,
    t.title AS task_title,
    COALESCE(p.name, 'No Project') AS project_name
FROM tasks t
LEFT JOIN projects p ON t.project_id = p.id
WHERE t.completed_at IS NULL
ORDER BY t.due_date ASC, t.priority DESC;`
      },
      dsaPractice: [
        "Employees Earning More Than Their Managers — LeetCode 181",
        "Customers Who Never Order — LeetCode 183",
        "Combine Two Tables — LeetCode 175"
      ],
      capstone: `### TaskForge SQL Migration (v1.1)
- **Objective:** Migrate in-memory storage to a relational Postgres database.
- **Tasks:**
  1. Set up a local Postgres instance and write database schemas in SQL files.
  2. Implement \`CREATE TABLE\` commands for \`tasks\` and \`projects\`.
  3. Replace in-memory list storage with the Python \`psycopg2\` database driver.
  4. Rewrite the \`add\`, \`list\`, and \`done\` CLI operations to query the database.`,
      quiz: [
        {
          question: "Which of the following queries correctly filters rows where a project_id column has no value?",
          options: ["WHERE project_id = NULL", "WHERE project_id IS NULL", "WHERE project_id == NULL", "WHERE project_id IS EMPTY"],
          answer: 1,
          explanation: "In SQL, NULL represents an unknown value, and comparisons with '=' return NULL (not TRUE). You must use the 'IS NULL' operator."
        },
        {
          question: "In standard SQL, which clause is executed first during query execution?",
          options: ["SELECT", "WHERE", "FROM", "JOIN"],
          answer: 2,
          explanation: "SQL execution starts with 'FROM' (identifying the target tables) before applying joins, filtering rows with WHERE, or extracting fields with SELECT."
        },
        {
          question: "What is the result of a LEFT JOIN if a row in the left table has no matching row in the right table?",
          options: ["The row is filtered out and omitted", "The query returns an database error", "The row is kept, and the right table's columns are filled with NULL", "The query crashes the transaction"],
          answer: 2,
          explanation: "A LEFT JOIN preserves all rows from the left table. If no match exists in the right table, columns from the right table are filled with NULL values."
        }
      ]
    },
    {
      day: 12,
      phase: "SQL",
      topic: "Aggregations & GROUP BY",
      objectives: [
        "Aggregate numerical rows using SUM, AVG, COUNT, MIN, and MAX",
        "Group results using GROUP BY clauses",
        "Filter aggregated outputs using HAVING clauses"
      ],
      theory: `Aggregating and grouping data:
- **GROUP BY**: Collapses rows with matching keys into a single row. Every column in the \`SELECT\` clause must be an aggregate function or listed in the \`GROUP BY\` clause.
- **WHERE vs HAVING**:
  - \`WHERE\`: Filters rows *before* aggregations run.
  - \`HAVING\`: Filters group summaries *after* aggregations run.
- **COUNT(col) vs COUNT(*)**:
  - \`COUNT(col)\` counts only non-null values in that column.
  - \`COUNT(*)\` counts all rows in the group, including nulls.`,
      code: {
        language: "sql",
        content: `-- Calculate task metrics per project
SELECT 
    p.name AS project_name,
    COUNT(t.id) AS total_tasks,
    COUNT(t.completed_at) AS completed_tasks,
    AVG(t.priority) AS avg_priority
FROM projects p
LEFT JOIN tasks t ON p.id = t.project_id
GROUP BY p.id, p.name
HAVING COUNT(t.id) > 5
ORDER BY total_tasks DESC;`
      },
      dsaPractice: [
        "Product Sales Analysis III — LeetCode 1068",
        "Project Employees I — LeetCode 1075",
        "Actors and Directors Who Cooperated At Least Three Times — LeetCode 1050"
      ],
      capstone: `### TaskForge Dashboard Metrics (v1.2)
- **Objective:** Add aggregation reports to the CLI dashboard.
- **Tasks:**
  1. Implement a \`dashboard\` command in the CLI.
  2. Write SQL aggregate queries to compute: total tasks, completed tasks, tasks completed per week, and the busiest projects.
  3. Display the computed values in a clean table in the CLI.`,
      quiz: [
        {
          question: "What is the key difference between the WHERE and HAVING clauses?",
          options: ["WHERE filters groups, HAVING filters rows", "WHERE filters rows before grouping, while HAVING filters groups after GROUP BY execution", "There is no difference; they are interchangeable", "HAVING only works with join statements"],
          answer: 1,
          explanation: "WHERE filters raw table rows before grouping is performed. HAVING filters the grouped aggregates after GROUP BY has run."
        },
        {
          question: "If a SELECT clause includes both 'project_id' and 'AVG(duration)', what must the GROUP BY clause contain?",
          options: ["AVG(duration)", "project_id", "Both columns", "No GROUP BY is required"],
          answer: 1,
          explanation: "Any column in the SELECT list that is not part of an aggregate function (like project_id) must be listed in the GROUP BY clause."
        },
        {
          question: "What is the behavior of COUNT(completed_at) when some rows contain NULL in the completed_at column?",
          options: ["It returns an error", "It counts the rows, treating NULL as 0", "It ignores the rows with NULL, counting only rows with values", "It returns NULL overall"],
          answer: 2,
          explanation: "COUNT(column) counts only rows where the specified column is NOT NULL. To count all rows regardless of NULL values, use COUNT(*)."
        }
      ]
    },
    {
      day: 13,
      phase: "SQL",
      topic: "Window Functions & CTEs",
      objectives: [
        "Use window partitions to calculate metrics without collapsing rows",
        "Write Common Table Expressions (CTEs) for query readability",
        "Traverse tree schemas using Recursive CTEs"
      ],
      theory: `Advanced SQL capabilities:
- **Window Functions**: Perform calculations across a set of table rows related to the current row, without collapsing them (unlike GROUP BY). Syntax: \`FUNCTION() OVER (PARTITION BY x ORDER BY y)\`.
  - \`ROW_NUMBER()\`: Returns sequential row indexes.
  - \`RANK()\`: Assigns ranks, leaving gaps if ties occur.
  - \`DENSE_RANK()\`: Assigns ranks, leaving no gaps.
  - \`LAG() / LEAD()\`: Accesses data from preceding/succeeding rows.
- **CTEs (Common Table Expressions)**: Temporary result sets defined using \`WITH\`, which improve query readability.
- **Recursive CTEs**: Self-referencing queries that traverse hierarchical structures, like organization charts or project trees.`,
      code: {
        language: "sql",
        content: `-- Calculate running total of completed tasks by date
WITH DailyStats AS (
    SELECT 
        completed_at::date AS completion_date,
        COUNT(*) AS daily_count
    FROM tasks
    WHERE completed_at IS NOT NULL
    GROUP BY completed_at::date
)
SELECT 
    completion_date,
    daily_count,
    SUM(daily_count) OVER (ORDER BY completion_date ASC) AS running_total
FROM DailyStats;

-- Recursive CTE to build project tree path
WITH RECURSIVE ProjectHierarchy AS (
    -- Anchor member
    SELECT id, name, parent_project_id, name::text AS path
    FROM projects
    WHERE parent_project_id IS NULL
    
    UNION ALL
    
    -- Recursive member
    SELECT p.id, p.name, p.parent_project_id, (ph.path || ' > ' || p.name)
    FROM projects p
    JOIN ProjectHierarchy ph ON p.parent_project_id = ph.id
)
SELECT * FROM ProjectHierarchy;`
      },
      dsaPractice: [
        "Department Top Three Salaries — LeetCode 185",
        "Rank Scores — LeetCode 178",
        "Consecutive Numbers — LeetCode 180"
      ],
      capstone: `### TaskForge Window Reports & Tree (v1.3)
- **Objective:** Replace manual tree traversals with SQL query logic.
- **Tasks:**
  1. Write a recursive CTE query to generate nested project structures and display hierarchical paths.
  2. Implement a running-total SQL metric to display cumulative task completions over time.
  3. Wire the CTE and window statistics queries into the CLI report view.`,
      quiz: [
        {
          question: "How does a Window Function differ from a GROUP BY aggregation?",
          options: ["Window functions are faster to execute", "GROUP BY collapses multiple rows into a single summary row, while window functions retain all individual rows in the output", "Window functions can only be used in UPDATE queries", "GROUP BY cannot use JOIN statements"],
          answer: 1,
          explanation: "Window functions perform calculations across a partition of rows but keep every row intact, whereas GROUP BY collapses matching rows into a single aggregate row."
        },
        {
          question: "Which window function assigns ranks without leaving gaps (e.g. 1, 2, 2, 3 instead of 1, 2, 2, 4)?",
          options: ["ROW_NUMBER()", "RANK()", "DENSE_RANK()", "LAG()"],
          answer: 2,
          explanation: "DENSE_RANK() assigns consecutive integers to tied ranks, leaving no gaps. RANK() leaves gaps corresponding to the number of tied elements."
        },
        {
          question: "What is the primary construct used to build a Recursive CTE?",
          options: ["A nested subquery inside a WHERE clause", "An anchor query combined with a recursive query using UNION or UNION ALL", "A loop in a stored procedure", "A window function partition"],
          answer: 1,
          explanation: "A recursive CTE consists of an anchor member (retrieves the base case) and a recursive member (joins with the CTE itself), combined via UNION or UNION ALL."
        }
      ]
    },
    {
      day: 14,
      phase: "SQL",
      topic: "Indexing & Query Optimization",
      objectives: [
        "Analyze SQL queries using EXPLAIN and EXPLAIN ANALYZE execution plans",
        "Create B-tree indexes to optimize lookup and join performance",
        "Avoid index scans that bypass indexing, such as leading wildcards"
      ],
      theory: `Optimizing databases for speed:
- **B-Tree Indexes**: The default index type. They support equality lookups, range queries, and sorted order retrievals in O(log N) time.
- **Sequential Scan vs Index Scan**:
  - *Sequential Scan (Seq Scan)*: The database reads every row from the table on disk. Slow on large datasets.
  - *Index Scan*: The database queries the index tree to locate matching rows, then fetches them. Much faster.
- **Composite Indexes**: An index covering multiple columns, e.g., \`INDEX(colA, colB)\`. Column order matters: queries must filter by the leftmost column (\`colA\`) to use the index.
- **Index Bypasses**: Functions or expressions applied to columns (e.g., \`WHERE LOWER(name) = 'task'\`) bypass indexes unless a functional/expression index is created. Wildcards at the beginning of patterns (e.g., \`LIKE '%task'\`) also bypass indexes.`,
      code: {
        language: "sql",
        content: `-- Examine query plan
EXPLAIN ANALYZE 
SELECT * FROM tasks 
WHERE project_id = 45 AND due_date < '2026-07-31';

-- Create index to optimize project search
CREATE INDEX idx_tasks_project_id ON tasks(project_id);

-- Create composite index optimizing both filters (leftmost column first)
CREATE INDEX idx_tasks_proj_due ON tasks(project_id, due_date);

-- Functional index (used when LOWER() is called)
CREATE INDEX idx_tasks_lower_title ON tasks(LOWER(title));`
      },
      dsaPractice: [
        "Delete Duplicate Emails — LeetCode 196",
        "Big Countries — LeetCode 584",
        "SQL Query Optimization drill (CMU Database course guides)"
      ],
      capstone: `### TaskForge Query Performance Optimization (v1.4)
- **Objective:** Add indexes and analyze query execution plans.
- **Tasks:**
  1. Write a script to seed the Postgres database with 15,000 tasks and 500 projects.
  2. Use \`EXPLAIN ANALYZE\` to check search and list queries.
  3. Create B-tree indexes for foreign keys (\`project_id\`) and sort columns (\`due_date\`, \`priority\`).
  4. Compare execution times before and after creating indexes.`,
      quiz: [
        {
          question: "In PostgreSQL, what does EXPLAIN ANALYZE do that standard EXPLAIN does not?",
          options: ["It rewrites the query automatically to be faster", "It actually executes the query to measure real runtime on disk, rather than just estimating cost", "It lists missing indexes", "It checks syntax errors"],
          answer: 1,
          explanation: "EXPLAIN returns the query plan and cost estimates. EXPLAIN ANALYZE runs the query, measuring actual execution times and row counts."
        },
        {
          question: "If you have a composite index on (project_id, priority), which query can leverage this index?",
          options: ["WHERE priority = 1", "WHERE project_id = 5", "WHERE due_date = '2026-07-01'", "WHERE completed = true"],
          answer: 1,
          explanation: "Composite indexes require queries to filter on the leftmost column (project_id) to traverse the index tree. Queries filtering on only priority cannot use it."
        },
        {
          question: "Which of the following WHERE filters will bypass a standard B-tree index on the 'title' column?",
          options: ["WHERE title = 'Buy Milk'", "WHERE title LIKE 'Buy%'", "WHERE LOWER(title) = 'buy milk'", "WHERE title IS NULL"],
          answer: 2,
          explanation: "LOWER(title) applies a function to the column, which prevents the database from matching values directly in the B-tree. To fix this, create a functional index: CREATE INDEX ON tasks(LOWER(title))."
        }
      ]
    },
    {
      day: 15,
      phase: "Database Design",
      topic: "ER Modeling & Normalization",
      objectives: [
        "Design Entity-Relationship Diagrams (ERD) with primary, foreign, and composite keys",
        "Normalize databases to Third Normal Form (3NF) to eliminate duplicates",
        "Decide when to denormalize for read performance trade-offs"
      ],
      theory: `Designing relational databases:
- **Normalization Rules**:
  - **1NF (First Normal Form)**: Atomic values; no repeating groups or arrays in columns.
  - **2NF (Second Normal Form)**: Meets 1NF, and all non-key columns depend on the entire primary key (no partial dependencies on parts of a composite key).
  - **3NF (Third Normal Form)**: Meets 2NF, and all columns depend *only* on the primary key (no transitive dependencies, e.g., column B depending on column C, which depends on primary key A).
- **Denormalization**: Duplicating data intentionally to reduce expensive joins. Useful in read-heavy applications where calculating aggregations on the fly is too slow.`,
      code: {
        language: "sql",
        content: `-- Schema in 3NF: tasks, tags, and junction table
CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tags (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL
);

-- Junction table resolving Many-to-Many relationship
CREATE TABLE task_tags (
    task_id INT REFERENCES tasks(id) ON DELETE CASCADE,
    tag_id INT REFERENCES tags(id) ON DELETE CASCADE,
    PRIMARY KEY (task_id, tag_id)
);`
      },
      dsaPractice: [
        "Design a Schema for mutual friendships",
        "Design a Schema for multi-level comments threads",
        "Read DB Normalization theory guides"
      ],
      capstone: `### TaskForge Database Normalization & ERD (v1.5)
- **Objective:** Finalize the database schema in 3NF and build a visual ERD.
- **Tasks:**
  1. Create a visual ER diagram using \`dbdiagram.io\` and save it to \`docs/erd.png\`.
  2. Implement a many-to-many relationship using a junction table (\`task_tags\`) to replace comma-separated string tags.
  3. Ensure foreign keys have cascading delete constraints (\`ON DELETE CASCADE\`).
  4. Write migration scripts to transition the schema without losing existing data.`,
      quiz: [
        {
          question: "A table has columns (StudentID, CourseID, InstructorName, InstructorRoom). If StudentID and CourseID form the primary key, and InstructorRoom depends on InstructorName, what normalization form does this violate?",
          options: ["1NF", "2NF", "3NF", "BCNF"],
          answer: 2,
          explanation: "It violates 3NF because there is a transitive dependency: InstructorRoom depends on InstructorName, which in turn depends on the primary key. Instructor details should be moved to their own table."
        },
        {
          question: "What is a junction table (or bridge table) used for in database design?",
          options: ["To speed up simple queries", "To resolve many-to-many relationships between two entities", "To act as a cache", "To merge duplicate tables"],
          answer: 1,
          explanation: "Relational databases cannot link multiple values directly in a single row without violating 1NF. A junction table stores foreign key pairs, resolving many-to-many relationships."
        },
        {
          question: "When is denormalizing a database schema justified?",
          options: ["When you want to save storage space", "To simplify insert queries", "In high-read systems to optimize query performance by reducing joins", "To guarantee strict transactional consistency"],
          answer: 2,
          explanation: "Denormalization duplicates data, which increases write complexity but speeds up reads by avoiding expensive join operations on large datasets."
        }
      ]
    },
    {
      day: 16,
      phase: "Database Design",
      topic: "Transactions, ACID & Isolation",
      objectives: [
        "Group operations using transactions to ensure database consistency",
        "Differentiate transaction isolation levels and the anomalies they prevent",
        "Prevent race conditions using pessimistic and optimistic locking"
      ],
      theory: `Ensuring database reliability under concurrent access:
- **ACID Properties**:
  - **Atomicity**: All operations in a transaction succeed, or the entire transaction is rolled back.
  - **Consistency**: Transactions transition the database from one valid state to another, respecting all constraints.
  - **Isolation**: Concurrent transactions do not interfere with each other.
  - **Durability**: Committed data is permanently written to disk (e.g., via the Write-Ahead Log) and survives crashes.
- **Read Anomalies**:
  - *Dirty Read*: Reading uncommitted data from another transaction.
  - *Non-Repeatable Read*: Re-reading a row in the same transaction returns different values because another transaction modified it.
  - *Phantom Read*: Re-running a query returns new rows because another transaction inserted them.
- **Isolation Levels**:
  - \`Read Committed\`: Default in Postgres. Prevents dirty reads.
  - \`Repeatable Read\`: Prevents dirty and non-repeatable reads.
  - \`Serializable\`: Highest isolation level. Transactions run as if executed sequentially, preventing all anomalies but reducing performance.
- **Locking**:
  - *Pessimistic*: Locks rows explicitly (\`SELECT ... FOR UPDATE\`) to block concurrent writes.
  - *Optimistic*: Uses a version column. Writes check if the version has changed; if it has, the update is rejected.`,
      code: {
        language: "sql",
        content: `-- Pessimistic Locking: Block concurrent modification of same task
BEGIN;

SELECT id, title, completed_at 
FROM tasks 
WHERE id = 12 
FOR UPDATE; -- Locks row until transaction commits

UPDATE tasks 
SET completed_at = NOW() 
WHERE id = 12;

COMMIT;

-- Optimistic Locking check (application code check)
-- UPDATE tasks SET title = 'New Title', version = version + 1 WHERE id = 12 AND version = 5;
-- (If rows affected is 0, another transaction updated it first; rollback and retry)`
      },
      dsaPractice: [
        "Design a transaction flow for transferring bank balances",
        "Investigate deadlock logs in PostgreSQL databases"
      ],
      capstone: `### TaskForge ACID Transactions & Locking (v1.6)
- **Objective:** Wrap multi-step tasks in transactions and handle race conditions.
- **Tasks:**
  1. Wrap task updates and audit logging in a single SQL transaction.
  2. Write a script to simulate concurrent updates to a single task and demonstrate a race condition.
  3. Resolve the race condition using pessimistic locking (\`SELECT ... FOR UPDATE\`).
  4. Test transaction rollbacks by intentionally raising database errors mid-transaction.`,
      quiz: [
        {
          question: "Which ACID property guarantees that committed transaction data is not lost even if the system crashes immediately after?",
          options: ["Atomicity", "Consistency", "Isolation", "Durability"],
          answer: 3,
          explanation: "Durability guarantees that once a transaction commits, its changes are written to non-volatile memory (like disk) and survive system crashes."
        },
        {
          question: "What anomaly is prevented by the 'Repeatable Read' isolation level that is present in 'Read Committed'?",
          options: ["Dirty Read", "Non-Repeatable Read", "Phantom Read", "Write Skew"],
          answer: 1,
          explanation: "Repeatable Read prevents non-repeatable reads, ensuring that reading the same row multiple times within a transaction yields the same data even if other transactions commit modifications."
        },
        {
          question: "How does Optimistic Locking differ from Pessimistic Locking?",
          options: ["It relies on database-level row locks", "It assumes conflicts are rare, using a version field to detect changes during updates instead of blocking other transactions", "It only works at the Serializable isolation level", "It does not support rollbacks"],
          answer: 1,
          explanation: "Optimistic locking does not hold locks on the database. It uses a version counter to verify at update time that the record was not changed by another transaction."
        }
      ]
    },
    {
      day: 17,
      phase: "Database Design",
      topic: "NoSQL & Caching (Redis)",
      objectives: [
        "Evaluate use cases for Relational vs NoSQL databases",
        "Cache database queries using the cache-aside pattern",
        "Manage cache invalidation and prevent stale data"
      ],
      theory: `Caching data in memory:
- **NoSQL Categories**: Key-value (Redis), Document (MongoDB), Column-family (Cassandra), Graph (Neo4j).
- **Cache-Aside Pattern**:
  1. Check if the requested data exists in the cache.
  2. If cached (Cache Hit), return it immediately.
  3. If missing (Cache Miss), query the database, write the result to the cache with an expiration time (TTL), and return the data.
- **Cache Invalidation**: Keeping the cache in sync with the database. When data is modified in the database, delete or update the corresponding cache keys immediately to prevent stale reads.
- **Thundering Herd**: When a popular cache key expires, multiple concurrent requests attempt to query the database and populate the cache at the same time, overloading the database. Solve this using locking or background refreshing.`,
      code: {
        language: "python",
        content: `import redis
import json

r = redis.Redis(host='localhost', port=6379, db=0)

def get_project_stats_cached(project_id):
    cache_key = f"project_stats:{project_id}"
    
    # 1. Try cache
    cached_data = r.get(cache_key)
    if cached_data:
        return json.loads(cached_data) # Cache Hit
        
    # 2. Cache Miss: Query DB (mock query)
    db_data = {"project_id": project_id, "tasks_count": 42, "completed": 20}
    
    # 3. Write to cache with 5-minute Time-To-Live (TTL)
    r.setex(cache_key, 300, json.dumps(db_data))
    return db_data

def invalidate_project_cache(project_id):
    # Invalidate cache key immediately on write
    r.delete(f"project_stats:{project_id}")`
      },
      dsaPractice: [
        "Design a cache invalidation strategy for a news feed",
        "Review LRU Cache (LeetCode 146) — mock in-memory version"
      ],
      capstone: `### TaskForge Redis Integration (v1.7)
- **Objective:** Add Redis to cache slow dashboard queries.
- **Tasks:**
  1. Install \`redis-py\` and connect to a local Redis server.
  2. Implement the cache-aside pattern for the \`dashboard\` statistics query.
  3. Invalidate cached dashboard stats immediately when tasks are added, completed, or deleted.
  4. Write log messages to print 'Cache Hit' or 'Cache Miss' to the terminal.`,
      quiz: [
        {
          question: "What is the Cache-Aside pattern flow when requesting data?",
          options: ["Write to cache first, then write to database later", "Check cache; if hit, return; if miss, read database, update cache, and return", "Query database first, then write to cache on every read", "Let the database automatically update the cache when data changes"],
          answer: 1,
          explanation: "Cache-aside checks the cache first. On a miss, it queries the database, writes the retrieved data to the cache, and returns it."
        },
        {
          question: "What does setting a Time-To-Live (TTL) on cache keys help prevent?",
          options: ["Cache key collisions", "Out-of-memory errors and indefinitely stale data if cache invalidation calls fail", "Database deadlocks", "Transaction rollbacks"],
          answer: 1,
          explanation: "TTL ensures cached data eventually expires, freeing up memory and preventing stale data from persisting forever if application-level invalidation fails."
        },
        {
          question: "Which NoSQL database category is Redis?",
          options: ["Document Store", "Graph Database", "Key-Value Store", "Wide-Column Store"],
          answer: 2,
          explanation: "Redis is an in-memory key-value database that supports data structures like strings, hashes, lists, sets, and sorted sets."
        }
      ]
    },
    {
      day: 18,
      phase: "Backend Development",
      topic: "REST API Design & FastAPI",
      objectives: [
        "Design REST APIs using resources and appropriate HTTP verbs",
        "Validate API requests and serialize responses using schemas",
        "Leverage HTTP status codes to communicate errors"
      ],
      theory: `REST (Representational State Transfer) structures APIs around resources:
- **HTTP Verbs**:
  - \`GET\`: Retrieve a resource. Safe and idempotent.
  - \`POST\`: Create a resource. Neither safe nor idempotent.
  - \`PUT\`: Replace a resource. Idempotent.
  - \`PATCH\`: Modify a resource partially. Idempotent.
  - \`DELETE\`: Remove a resource. Idempotent.
- **Status Codes**:
  - \`200 OK\`: Success.
  - \`201 Created\`: Resource created successfully.
  - \`400 Bad Request\`: Client-side validation error.
  - \`401 Unauthorized\`: Authentication is missing or invalid.
  - \`403 Forbidden\`: Authenticated client lacks permissions.
  - \`404 Not Found\`: Resource does not exist.
  - \`500 Internal Server Error\`: Server-side error.
- **FastAPI & Pydantic**: FastAPI uses Pydantic schemas to validate incoming request data and serialize outgoing responses automatically.`,
      code: {
        language: "python",
        content: `from fastapi import FastAPI, HTTPException, status
from pydantic import BaseModel, Field
from typing import Optional

app = FastAPI()

# Pydantic schema validating input
class TaskCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=100)
    priority: int = Field(default=3, ge=1, le=5)
    project_id: Optional[int] = None

# API endpoint returning 201 Created on success
@app.post("/tasks", status_code=status.HTTP_201_CREATED)
def create_task(task_in: TaskCreate):
    if task_in.project_id == -1: # Mock validation rule
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, 
            detail="Invalid project reference"
        )
    return {"id": 99, "title": task_in.title, "priority": task_in.priority}`
      },
      dsaPractice: [
        "Design API Endpoints for a shopping cart",
        "Review HTTP Headers, CORS, and content negotiation"
      ],
      capstone: `### TaskForge Web API (v1.8)
- **Objective:** Wrap TaskForge database operations in a REST API.
- **Tasks:**
  1. Install \`fastapi\` and \`uvicorn\`.
  2. Define Pydantic validation schemas for task inputs and outputs.
  3. Implement API endpoints for CRUD operations on tasks and projects: \`GET /tasks\`, \`POST /tasks\`, \`PATCH /tasks/{id}\`, \`DELETE /tasks/{id}\`.
  4. Test validation errors by sending empty task titles or invalid priority values.`,
      quiz: [
        {
          question: "Which of the following HTTP methods is safe and idempotent?",
          options: ["POST", "PATCH", "GET", "PUT"],
          answer: 2,
          explanation: "GET is a read-only method that does not modify resource state, making it both safe and idempotent."
        },
        {
          question: "Which HTTP status code should be returned when a client submits an invalid payload that fails schema validation?",
          options: ["400 Bad Request", "401 Unauthorized", "403 Forbidden", "500 Internal Server Error"],
          answer: 0,
          explanation: "400 Bad Request indicates that the server cannot process the request due to client-side errors (such as malformed syntax or schema validation failures)."
        },
        {
          question: "How does FastAPI leverage Pydantic?",
          options: ["To connect to the database", "To validate request payloads and serialize response schemas automatically", "To encrypt user passwords", "To deploy the web server"],
          answer: 1,
          explanation: "FastAPI uses Pydantic to validate incoming JSON data against Python type declarations, generating validation errors (422 Unprocessable Entity) for bad input."
        }
      ]
    },
    {
      day: 19,
      phase: "Backend Development",
      topic: "Auth & Authorization (JWT)",
      objectives: [
        "Secure APIs using JSON Web Tokens (JWT)",
        "Differentiate authentication (who you are) from authorization (permissions)",
        "Securely store passwords using bcrypt hashing"
      ],
      theory: `Securing web applications:
- **Authentication (AuthN)**: Verifying user identity. In modern APIs, this is often done using stateless tokens like JWTs (JSON Web Tokens).
- **Authorization (AuthZ)**: Verifying user permissions (e.g., checking user roles like Admin or Member).
- **JWT Anatomy**: Consists of three base64url-encoded parts separated by dots:
  - *Header*: Algorithm used to sign the token.
  - *Payload*: Claims containing user data (e.g., \`user_id\`, \`exp\` expiration time).
  - *Signature*: Generated by hashing header + payload with a secret key. This prevents tampering; clients cannot modify payload claims without breaking the signature.
- **Password Hashing**: Store passwords as hashes using secure, slow algorithms like \`bcrypt\` or \`argon2\` with a unique salt to protect against dictionary attacks. Never store passwords in plain text.`,
      code: {
        language: "python",
        content: `import jwt
import datetime
import bcrypt

SECRET_KEY = "my-super-secret-key"

# Hash password securely
def hash_password(password: str) -> str:
    salt = bcrypt.gensalt()
    return bcrypt.hashpw(password.encode('utf-8'), salt).decode('utf-8')

# Verify password attempt
def verify_password(password: str, hashed: str) -> bool:
    return bcrypt.checkpw(password.encode('utf-8'), hashed.encode('utf-8'))

# Generate stateless JWT token
def create_access_token(user_id: int, expires_delta_mins: int = 60):
    payload = {
        "sub": str(user_id),
        "exp": datetime.datetime.utcnow() + datetime.timedelta(minutes=expires_delta_mins)
    }
    return jwt.encode(payload, SECRET_KEY, algorithm="HS256")`
      },
      dsaPractice: [
        "Implement a token-refresh mechanism flow",
        "Review OAuth2 authorization grant flows"
      ],
      capstone: `### TaskForge Auth & Protected API (v1.9)
- **Objective:** Add user registration, login, and secure API endpoints.
- **Tasks:**
  1. Add a \`users\` table to the Postgres database.
  2. Implement register (\`POST /auth/register\`) and login (\`POST /auth/login\`) endpoints. Hash passwords using \`bcrypt\`.
  3. Write a FastAPI dependency to validate JWTs in authorization headers.
  4. Update task endpoints to require authentication, returning only tasks owned by the logged-in user.`,
      quiz: [
        {
          question: "What prevents clients from modifying the user ID claim inside a JWT token?",
          options: ["The payload is encrypted", "The token is checked only on the client side", "The server verifies the token signature using a secret key, which fails if the payload changes", "JWT tokens cannot be read by clients"],
          answer: 2,
          explanation: "JWT signatures are generated using the token header, payload, and a secret key. If a client modifies the payload, the signature no longer matches, and the server rejects the token."
        },
        {
          question: "Which algorithm is recommended for hashing user passwords?",
          options: ["MD5", "SHA-256", "bcrypt", "Base64"],
          answer: 2,
          explanation: "Bcrypt is a slow hashing algorithm designed specifically for passwords. It is resistant to brute-force attacks, unlike MD5 and SHA-256, which are optimized for speed."
        },
        {
          question: "What is the difference between Authentication and Authorization?",
          options: ["They are identical concepts", "Authentication determines user permissions; Authorization verifies user identity", "Authentication verifies who the user is; Authorization verifies what resources they are allowed to access", "Authentication happens only in databases"],
          answer: 2,
          explanation: "Authentication (AuthN) verifies a user's identity (e.g., login). Authorization (AuthZ) verifies their access rights (e.g., role checks)."
        }
      ]
    },
    {
      day: 20,
      phase: "Backend Development",
      topic: "Background Jobs & Rate Limiting",
      objectives: [
        "Offload slow tasks to background worker queues",
        "Protect API endpoints from abuse using rate-limiting middleware",
        "Differentiate message queues from pub/sub messaging patterns"
      ],
      theory: `Ensuring backend responsiveness and stability:
- **Background Jobs**: Offloading long-running tasks (e.g., sending emails, processing uploads, invoking LLMs) from the request-response thread to background workers using message queues like Celery or Redis-RQ. This keeps API response times fast.
- **Rate Limiting**: Limiting the number of requests a user can make in a given timeframe to prevent abuse (such as DOS attacks or brute-force requests). Common algorithms include *Token Bucket* and *Sliding Window Counter*.
- **Message Queues vs Pub/Sub**:
  - *Message Queues (Point-to-point)*: Each message is consumed by exactly one worker. Used to distribute work.
  - *Pub/Sub (Publish/Subscribe)*: Each message is broadcast to all active subscribers. Used for event-driven updates.`,
      code: {
        language: "python",
        content: `# FastAPI Rate Limiting Middleware (Token Bucket approximation)
import time
from fastapi import Request, HTTPException, status

class RateLimiter:
    def __init__(self, capacity: int, fill_rate: float):
        self.capacity = capacity
        self.fill_rate = fill_rate # tokens per second
        self.tokens = capacity
        self.last_updated = time.time()
        
    def allow_request(self) -> bool:
        now = time.time()
        elapsed = now - self.last_updated
        self.last_updated = now
        
        # Add new tokens based on elapsed time
        self.tokens = min(self.capacity, self.tokens + elapsed * self.fill_rate)
        
        if self.tokens >= 1:
            self.tokens -= 1
            return True
        return False

# Usage in FastAPI middleware:
# if not limiter.allow_request():
#     raise HTTPException(status_code=429, detail="Too Many Requests")`
      },
      dsaPractice: [
        "Implement a sliding-window rate limiter in Python",
        "Review Celery task routing configurations"
      ],
      capstone: `### TaskForge Task Queue & Rate Limiter (v2.0)
- **Objective:** Offload notification deliveries to a background worker and rate limit endpoints.
- **Tasks:**
  1. Implement a rate-limiter middleware in FastAPI that limits users to 60 requests per minute.
  2. Implement an asynchronous task queue in \`worker.py\` using Redis.
  3. Modify task creation to enqueue notification tasks instead of processing them during the HTTP request.
  4. Run the worker process in the background and verify that notifications are processed asynchronously.`,
      quiz: [
        {
          question: "Why should email dispatch or image processing be offloaded to background workers?",
          options: ["HTTP protocols cannot send email data", "To keep the main request-response cycle fast and prevent slow network requests from blocking the API thread", "Background workers automatically encrypt database columns", "They cannot be run in the main application"],
          answer: 1,
          explanation: "Offloading slow I/O or CPU-heavy tasks keeps API response times fast and prevents blocking the web server's request threads."
        },
        {
          question: "Which HTTP status code is used to indicate that a client has exceeded their rate limit?",
          options: ["400 Bad Request", "403 Forbidden", "429 Too Many Requests", "503 Service Unavailable"],
          answer: 2,
          explanation: "HTTP 429 Too Many Requests is the standard status code returned when a client sends too many requests in a given time period."
        },
        {
          question: "What is the primary difference between a Message Queue and a Pub/Sub system?",
          options: ["Message queues do not use memory", "Message queues deliver a message to exactly one consumer, while Pub/Sub broadcasts messages to all subscribers", "Pub/Sub is only used for caching", "They are identical"],
          answer: 1,
          explanation: "Message queues deliver messages to a single worker in a point-to-point fashion, while Pub/Sub distributes messages to all registered subscribers."
        }
      ]
    },
    {
      day: 21,
      phase: "System Design",
      topic: "Scalability & CAP Theorem",
      objectives: [
        "Analyze scale requirements and scale systems vertically vs horizontally",
        "Differentiate Consistency, Availability, and Partition tolerance tradeoffs",
        "Identify and address single points of failure in distributed architectures"
      ],
      theory: `Designing systems that scale to millions of users:
- **Scaling Styles**:
  - *Vertical Scaling (Scale Up)*: Adding more CPU/RAM to a single server. Limited by hardware capacity and cost.
  - *Horizontal Scaling (Scale Out)*: Adding more servers to the system. Requires load balancers and stateless applications.
- **CAP Theorem**: A distributed system can guarantee at most two of the following three properties:
  - **Consistency**: Every read returns the most recent write or an error.
  - **Availability**: Every request receives a non-error response (without guaranteeing it contains the most recent write).
  - **Partition Tolerance**: The system continues to operate despite network partitions (dropped or delayed messages between nodes).
- **CP vs AP tradeoffs**: In the real world, network partitions are inevitable. Thus, distributed systems must choose between Consistency (CP) or Availability (AP) when a partition occurs.`,
      code: {
        language: "markdown",
        content: `# System Design Document Outline (Scaling TaskForge to 1M DAU)

## 1. Capacity Estimation
- **DAU**: 1,000,000 users.
- **Write QPS**: Assume each user creates 5 tasks per day:
  (1,000,000 * 5) / 86400 ≈ 58 writes/sec.
- **Read QPS**: Assume each user checks their tasks 10 times per day:
  (1,000,000 * 10) / 86400 ≈ 116 reads/sec.
- **Storage Requirement**: Each task is ~200 bytes. Daily storage:
  5,000,000 * 200 bytes = 1 GB/day.

## 2. System Architecture
- Stateless Web Servers (scaled horizontally)
- Nginx Load Balancers (configured for high availability)
- PostgreSQL Master (writes) + 2 Read Replicas (reads)
- Redis Cache Cluster for session storage and stats query caching`
      },
      dsaPractice: [
        "Design a System Design schema for a URL shortener",
        "Perform capacity estimations for a chat app"
      ],
      capstone: `### TaskForge Scaling Document (v2.1)
- **Objective:** Write a system design document outlining how to scale TaskForge to 1 million daily active users.
- **Tasks:**
  1. Create a system architecture design document at \`docs/system_design.md\`.
  2. Estimate QPS, write volumes, and database storage requirements.
  3. Document scaling strategies, such as using read replicas, sharding, and caching.
  4. Identify potential single points of failure in the architecture and propose mitigation strategies.`,
      quiz: [
        {
          question: "According to the CAP theorem, which property MUST a distributed system support if network partitions are inevitable?",
          options: ["Consistency", "Availability", "Partition Tolerance", "None of the above"],
          answer: 2,
          explanation: "In distributed networks, physical connection failures are inevitable. A system must support Partition Tolerance, meaning it must choose between Consistency (CP) or Availability (AP) when a network partition occurs."
        },
        {
          question: "What is horizontal scaling?",
          options: ["Upgrading a server's CPU and RAM", "Adding more servers to a cluster, distributing traffic using a load balancer", "Moving database tables to a NoSQL store", "Optimizing index structures"],
          answer: 1,
          explanation: "Horizontal scaling involves adding more machine instances to run code in parallel, distributing requests across them using load balancers."
        },
        {
          question: "In a Master-Replica database setup, where do write operations get routed?",
          options: ["To any random replica", "To the Master database node only", "To all nodes simultaneously in a round-robin style", "To the cache layer first"],
          answer: 1,
          explanation: "In standard replication setups, write operations are processed by the Master node, which replicates changes to secondary Replica nodes. Reads can be routed to replicas to scale read capacity."
        }
      ]
    },
    {
      day: 22,
      phase: "System Design",
      topic: "Load Balancers & CDNs",
      objectives: [
        "Distribute traffic across web servers using load balancers",
        "Cache static assets closer to users using Content Delivery Networks (CDNs)",
        "Configure load balancing algorithms and monitor health checks"
      ],
      theory: `Distributing work and static assets:
- **Load Balancers (LBs)**: Sit between clients and servers. They distribute incoming requests to healthy backend nodes.
  - *Algorithms*: Round Robin (requests rotated sequentially), Least Connections (routes to server with fewest active connections), and IP Hashing (maps client IP to a sticky server node).
  - *Health Checks*: LBs periodically query ping endpoints (e.g. \`GET /health\`) on servers, routing traffic away from failed nodes.
- **CDNs (Content Delivery Networks)**: A network of edge servers distributed globally. They cache static resources (like HTML, CSS, JS, images, videos) closer to the user's location, reducing latency and backend bandwidth.`,
      code: {
        language: "nginx",
        content: `# Nginx Simple Load Balancer Configuration Example
upstream backend_servers {
    least_conn; # Route to server with fewest connections
    server 127.0.0.1:8001 max_fails=3 fail_timeout=10s;
    server 127.0.0.1:8002 max_fails=3 fail_timeout=10s;
}

server {
    listen 80;
    
    location / {
        proxy_pass http://backend_servers;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
    
    # Static files served directly (conceptually offloaded to CDN/S3)
    location /static/ {
        root /var/www/assets;
    }
}`
      },
      dsaPractice: [
        "Design Nginx configurations for reverse proxy setups",
        "Review CDN edge cache-control policies"
      ],
      capstone: `### TaskForge Local Load Balancer (v2.2)
- **Objective:** Run multiple API instances behind an Nginx load balancer.
- **Tasks:**
  1. Add a \`/health\` endpoint to the FastAPI app.
  2. Write an Nginx configuration file (\`nginx.conf\`) to load-balance traffic between two API ports (e.g., 8001 and 8002).
  3. Start two instances of the API server locally on separate ports.
  4. Verify that requests sent to Nginx are distributed between both instances, and that traffic is automatically routed away from an instance if it is stopped.`,
      quiz: [
        {
          question: "Which load-balancing algorithm is best suited for keeping user sessions on a single server without using a central session cache?",
          options: ["Round Robin", "Least Connections", "IP Hashing / Sticky Sessions", "Random Selection"],
          answer: 2,
          explanation: "IP Hashing hashes the client's IP address to map their requests to a specific backend server, ensuring session state is preserved on that instance."
        },
        {
          question: "What is the primary purpose of a Content Delivery Network (CDN)?",
          options: ["To execute database queries faster", "To cache static assets globally near users, reducing latency and server load", "To encrypt API response payloads", "To load-balance application servers"],
          answer: 1,
          explanation: "CDNs use a network of edge servers located around the world to cache and serve static files (like images, styles, and scripts) close to users, which improves load times."
        },
        {
          question: "What does a load balancer's health check do?",
          options: ["Measures database query optimization levels", "Checks if the server is healthy by periodically querying a specific endpoint, routing traffic away if it fails", "Reports security vulnerabilities", "Auto-reboots servers"],
          answer: 1,
          explanation: "Health checks query an endpoint (like '/health') at set intervals. If a server fails to respond, the load balancer removes it from the pool of active nodes until it recovers."
        }
      ]
    },
    {
      day: 23,
      phase: "System Design",
      topic: "Mock Practice & Architectures",
      objectives: [
        "Analyze requirements and estimate capacity bounds for new systems",
        "Design system architectures using standard boxes-and-arrows diagrams",
        "Identify bottlenecks and discuss scalability trade-offs"
      ],
      theory: `Mastering the system design interview:
- **System Design Framework**:
  1. **Define Requirements**: Clarify functional requirements (e.g., post tweet) and non-functional requirements (e.g., high availability, low latency, 100M users).
  2. **Capacity Estimation**: Estimate write QPS, read QPS, network bandwidth, storage growth over 5 years, and memory cache requirements.
  3. **High-Level Design**: Draw boxes-and-arrows diagrams: Client -> Load Balancer -> Web Server -> Cache -> Database.
  4. **Deep Dive**: Drill down into specific components (e.g., how the feed is generated, partitioning strategies).
  5. **Identify Bottlenecks**: Discuss database scaling, caching, rate limiting, CDNs, and single points of failure.
- **Trade-offs**: Explain *why* you chose a specific technology or architecture over another (e.g., SQL vs NoSQL, synchronous vs asynchronous communication).`,
      code: {
        language: "markdown",
        content: `# System Design Cheat Sheet

## Scalability Patterns
- **Read-heavy systems**: Add database read replicas, cache hot keys using Redis/Memcached, and serve static assets via CDNs.
- **Write-heavy systems**: Use message queues to buffer writes, aggregate updates in memory before writing to disk, and shard databases by a user key.
- **Low latency requirements**: Use CDNs, cache aggressively, optimize SQL queries, and implement connection pooling.`
      },
      dsaPractice: [
        "Design a Rate Limiter system",
        "Design a Chat Application (WhatsApp-style)"
      ],
      capstone: `### TaskForge Mock Architectures (v2.3)
- **Objective:** Practice system design prompts and review architectures.
- **Tasks:**
  1. Write detailed design documents for two system design prompts (e.g., "Design a URL shortener" and "Design a rate limiter").
  2. Save these design documents to the \`docs/mock_designs/\` folder.
  3. Include capacity estimations, high-level diagrams (using ASCII or Mermaid), and a discussion of bottlenecks.`,
      quiz: [
        {
          question: "What is the first step you should take when starting a system design interview?",
          options: ["Draw the database schema", "Clarify requirements and define the scope of the system", "Write an Nginx config file", "Estimate storage capacity"],
          answer: 1,
          explanation: "Always clarify functional and non-functional requirements first. Understanding scope, scale, and constraints is critical before designing the architecture."
        },
        {
          question: "If a system requires 100,000 writes/second, which database scaling strategy is most appropriate?",
          options: ["Adding a single index", "Setting up a read replica", "Database sharding (partitioning writes across multiple primary nodes)", "Enabling transaction isolation levels"],
          answer: 2,
          explanation: "Read replicas only scale read queries. For massive write QPS, you must shard/partition the database to distribute writes across multiple database nodes."
        },
        {
          question: "What does 'single point of failure' mean in system architecture?",
          options: ["An optimized query plan", "A single component that, if it fails, causes the entire system to stop functioning", "A code file with linting errors", "A slow network connection"],
          answer: 1,
          explanation: "A single point of failure (SPOF) is any component in the system that has no redundancy. If it fails, the entire application goes down (e.g., having a single database instance with no replicas)."
        }
      ]
    },
    {
      day: 24,
      phase: "Distributed Systems",
      topic: "Queues & Microservices split",
      objectives: [
        "Decompose monolithic applications into microservices",
        "Establish asynchronous communication using message brokers",
        "Maintain data consistency across services without distributed locks"
      ],
      theory: `Splitting monolithic applications:
- **Monolith vs Microservices**:
  - *Monolith*: Single codebase, shared database, simple to deploy. Can become hard to manage and scale as the team grows.
  - *Microservices*: Independent services with their own databases. They communicate over APIs or message queues. Easier to scale, but increases operational complexity.
- **Asynchronous Communication**: Instead of blocking on synchronous HTTP requests, services send events to message queues (like RabbitMQ, ActiveMQ, or Redis streams) for asynchronous processing.
- **Data Consistency**: In a microservice architecture, databases are separated by service. Avoid distributed transactions (like 2-Phase Commit) if possible; instead, use eventual consistency patterns like the **Saga Pattern** (a sequence of local transactions where each step publishes an event that triggers the next step).`,
      code: {
        language: "python",
        content: `# Microservices communications via Redis Pub/Sub
import redis
import time

r = redis.Redis(host='localhost', port=6379, db=0)

# Microservice 1: Core API publishing an event
def publish_task_event(task_id, action):
    event = {"task_id": task_id, "action": action, "timestamp": time.time()}
    # Publish to Redis channel
    r.publish("task_events", json.dumps(event))

# Microservice 2: Notification Service listening for events
def listen_for_events():
    pubsub = r.pubsub()
    pubsub.subscribe("task_events")
    
    print("Listening for task events...")
    for message in pubsub.listen():
        if message['type'] == 'message':
            data = json.loads(message['data'])
            # Process event (e.g., generate email notification)
            print(f"Notification Service processed: {data}")`
      },
      dsaPractice: [
        "Design a Saga Pattern transaction flow for an e-commerce order system",
        "Review distributed tracing patterns (Jaeger)"
      ],
      capstone: `### TaskForge Microservice Split (v2.4)
- **Objective:** Separate notifications into a microservice using Redis pub/sub.
- **Tasks:**
  1. Create a standalone service in \`notification_service.py\`.
  2. Modify the main API to publish events to a Redis channel (\`task_events\`) when tasks are created or completed.
  3. Configure \`notification_service.py\` to subscribe to the channel and process incoming events in the background.
  4. Run both services locally and verify that task actions trigger notifications via Redis.`,
      quiz: [
        {
          question: "What is the primary benefit of microservice architectures over monoliths?",
          options: ["They are simpler to design and debug", "They allow teams to scale, develop, and deploy services independently, matching resources to each service's load", "They guarantee transactional consistency across all tables", "They do not require API schemas"],
          answer: 1,
          explanation: "Microservices allow independent scaling and deployment of services by isolating boundaries, preventing a change in one domain from breaking another unrelated domain."
        },
        {
          question: "How does the Saga pattern manage distributed transactions across multiple microservices?",
          options: ["By holding global database locks", "Using a sequence of local transactions, publishing events to trigger subsequent steps, and running compensating transactions to roll back changes on failure", "By consolidating all data into a single database", "By running all queries synchronously"],
          answer: 1,
          explanation: "The Saga pattern avoids distributed locks. It executes a series of local transactions, triggering each step via events, and runs compensating transactions to undo prior steps if a failure occurs."
        },
        {
          question: "Which communication pattern is best suited for immediate, blocking queries (e.g., checking user credentials during login)?",
          options: ["Asynchronous Message Queue", "Publish/Subscribe", "Synchronous REST/gRPC HTTP request", "Database batch replication"],
          answer: 2,
          explanation: "Synchronous HTTP (REST or gRPC) is best for interactive requests where the client must wait for an immediate response (like authentication verification) before proceeding."
        }
      ]
    },
    {
      day: 25,
      phase: "AWS Cloud",
      topic: "EC2, S3 & RDS",
      objectives: [
        "Configure AWS compute instances, object storage, and managed databases",
        "Manage IAM users, roles, and resource access permissions",
        "Deploy virtual networks, subnets, and security group firewall rules"
      ],
      theory: `Core infrastructure on Amazon Web Services (AWS):
- **EC2 (Elastic Compute Cloud)**: Virtual servers (compute instances) running in the cloud. You configure the OS, memory, storage, and networking.
- **RDS (Relational Database Service)**: Managed databases (Postgres, MySQL, Oracle) that handle backups, patching, scaling, and replication automatically.
- **S3 (Simple Storage Service)**: Object storage designed for files, media assets, and backups. Highly durable, offering O(1) retrieval speeds.
- **IAM (Identity and Access Management)**: Manages permissions. Best practice is the *principle of least privilege*: assign specific permissions to roles, and attach those roles to EC2 instances or services rather than using root credentials.
- **VPC & Security Groups**: Virtual networks. Security groups act as virtual firewalls, controlling inbound and outbound traffic to instances (e.g., allowing port 80/443 for web traffic but restricting database port 5432 to the API servers).`,
      code: {
        language: "bash",
        content: `# AWS CLI commands for deploying services

# 1. Create an S3 bucket for task file attachments
aws s3api create-bucket \\
    --bucket taskforge-attachments-99 \\
    --region us-east-1

# 2. Upload file to S3 bucket
aws s3 cp document.pdf s3://taskforge-attachments-99/user-12/document.pdf

# 3. Create a Postgres database instance in RDS
aws rds create-db-instance \\
    --db-instance-identifier taskforge-db \\
    --db-instance-class db.t3.micro \\
    --engine postgres \\
    --allocated-storage 20 \\
    --master-username tf_admin \\
    --master-user-password SuperSecretPassword123 \\
    --backup-retention-period 7`
      },
      dsaPractice: [
        "Design IAM policies for S3 bucket access",
        "Map VPC subnets for secure backend separation"
      ],
      capstone: `### TaskForge AWS Deployment Architecture (v2.5)
- **Objective:** Deploy TaskForge resources to AWS.
- **Tasks:**
  1. Document your AWS deployment plan in \`docs/aws_deployment.md\`.
  2. Configure an RDS Postgres instance and update the API connection strings.
  3. Create an S3 bucket for task file attachments, and implement S3 upload logic in the API.
  4. Write IAM policy JSON templates that grant the API access to the S3 bucket using the principle of least privilege.`,
      quiz: [
        {
          question: "What is the difference between AWS Security Groups and Network Access Control Lists (NACLs)?",
          options: ["Security Groups are stateless; NACLs are stateful", "Security Groups act as firewalls at the instance level (stateful), while NACLs act as firewalls at the subnet level (stateless)", "They are identical", "NACLs only apply to S3 buckets"],
          answer: 1,
          explanation: "Security Groups are stateful firewalls applied to individual EC2 instances, automatically allowing response traffic. NACLs are stateless firewalls applied to subnets, requiring explicit inbound and outbound rules."
        },
        {
          question: "Under the principle of least privilege, how should an API running on EC2 access an S3 bucket?",
          options: ["Hardcode AWS root credentials in the app configuration files", "Attach an IAM Role with specific S3 permissions to the EC2 instance, letting the AWS SDK fetch temporary credentials automatically", "Make the S3 bucket completely public", "Use SSH keys to transfer files"],
          answer: 1,
          explanation: "Attaching an IAM Role to the EC2 instance allows the application to access AWS resources securely using temporary credentials, avoiding the risk of leaking hardcoded secrets."
        },
        {
          question: "Which AWS storage service is best suited for hosting static files, user uploads, and database backups?",
          options: ["EBS (Elastic Block Store)", "EFS (Elastic File System)", "S3 (Simple Storage Service)", "RDS Storage volumes"],
          answer: 2,
          explanation: "S3 is object storage designed for unstructured data like backups, files, and images, offering high durability and cost-effective scaling."
        }
      ]
    },
    {
      day: 26,
      phase: "AWS Cloud",
      topic: "Serverless (Lambda) & CI/CD",
      objectives: [
        "Write event-driven serverless functions in AWS Lambda",
        "Expose Lambda functions over HTTP using API Gateway",
        "Build deployment pipelines using GitHub Actions"
      ],
      theory: `Modern deployment automation:
- **Serverless (AWS Lambda)**: Execute code in response to events (HTTP requests, file uploads, database changes) without provisioning or managing servers. You pay only for the compute time consumed, in milliseconds.
- **API Gateway**: A managed service that makes it easy to create, publish, and secure APIs. Acts as the entry point, routing requests to Lambda functions or backend services.
- **Cold Starts**: The delay that occurs when a serverless function is invoked after being idle, as the platform initializes the container container environment. Optimized by keeping package sizes small or using provisioned concurrency.
- **CI/CD Pipelines**:
  - *Continuous Integration (CI)*: Automatically run tests and lints on every code push/PR.
  - *Continuous Delivery (CD)*: Automatically build artifacts and deploy code to servers/clouds when changes are merged to the main branch.`,
      code: {
        language: "yaml",
        content: `# GitHub Actions CI/CD Pipeline Configuration (.github/workflows/deploy.yml)
name: TaskForge CI/CD

on:
  push:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - name: Set up Python
      uses: actions/setup-python@v4
      with:
        python-version: '3.11'
    - name: Install dependencies
      run: |
        pip install -r backend/requirements.txt
    - name: Run Tests
      run: |
        pytest backend/tests/

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
    - name: Deploy to Serverless/AWS (e.g. Serverless Framework or AWS SAM)
      run: |
        echo "Running deployment scripts..."
        # sls deploy or sam deploy --non-interactive`
      },
      dsaPractice: [
        "Write a GitHub Actions file to run code linter checks",
        "Design a Lambda handler to resize images on S3 uploads"
      ],
      capstone: `### TaskForge Serverless & GitHub Actions (v2.6)
- **Objective:** Build a deployment pipeline and implement a serverless notification trigger.
- **Tasks:**
  1. Create a GitHub Actions workflow in \`.github/workflows/test.yml\` that runs tests on every pull request.
  2. Reimplement the notification sender as a standalone serverless function in \`lambda_handler.py\`.
  3. Document how to deploy the Lambda function and integrate it with AWS API Gateway in \`docs/serverless.md\`.
  4. Write a unit test verifying that the Lambda handler processes events correctly.`,
      quiz: [
        {
          question: "What is a 'cold start' in AWS Lambda?",
          options: ["A server crash due to low temperature", "The initialization delay that occurs when a Lambda function runs for the first time or after being idle, as a new execution environment is provisioned", "A compilation error in the function", "An authentication failure"],
          answer: 1,
          explanation: "Cold starts happen when a serverless function has no hot container instances available, requiring the platform to set up a new environment and load the code, which adds latency to the request."
        },
        {
          question: "What is the primary difference between Continuous Integration (CI) and Continuous Delivery (CD)?",
          options: ["CI is manual; CD is automated", "CI focuses on building and testing code on updates; CD automates the deployment of tested code to production", "CI only works with databases", "They are identical"],
          answer: 1,
          explanation: "CI automates code building and testing, ensuring changes integrate cleanly. CD extends this by automatically deploying the verified changes to the target environment."
        },
        {
          question: "What role does API Gateway play in serverless architectures?",
          options: ["It acts as the primary database cache", "It accepts public HTTP requests and routes them to private backend services like Lambda, handling routing, rate limits, and authentication", "It compile python code", "It scales virtual servers"],
          answer: 1,
          explanation: "API Gateway acts as the entry point for clients, routing public HTTP traffic to backend resources like Lambda functions, and handles rate limiting, CORS, and authentication."
        }
      ]
    },
    {
      day: 27,
      phase: "Docker & K8s",
      topic: "Containerization & Orchestration",
      objectives: [
        "Package applications and dependencies into Docker container images",
        "Orchestrate multi-container environments using docker-compose",
        "Deploy applications to local Kubernetes clusters using deployments and services"
      ],
      theory: `Standardizing and managing runtime environments:
- **Docker**: Containerizes applications, packaging code, runtimes, dependencies, and system libraries into a portable image. This ensures the application runs identically on development, staging, and production environments.
  - *Image*: A read-only template with instructions for creating a container.
  - *Container*: A runnable instance of an image.
  - *Multi-stage Build*: A technique used to keep image sizes small by building the application in one stage and copying only the compiled artifacts into a smaller runtime image.
- **docker-compose**: A tool for defining and running multi-container applications (e.g., API + database + cache) using a single configuration file.
- **Kubernetes (K8s)**: An container orchestration system for automating deployment, scaling, and management of containerized applications across a cluster of servers.
  - *Pod*: The smallest deployable unit in K8s, containing one or more containers sharing network resources.
  - *Deployment*: Manages replica sets, ensuring a specified number of pods are running and handling updates.
  - *Service*: Defines a logical set of pods and a policy for accessing them, acting as an internal load balancer.`,
      code: {
        language: "dockerfile",
        content: `# Multi-stage Dockerfile for FastAPI App

# Stage 1: Build dependencies
FROM python:3.11-slim AS builder
WORKDIR /app
COPY requirements.txt .
RUN pip install --user --no-cache-dir -r requirements.txt

# Stage 2: Runtime image
FROM python:3.11-slim AS runner
WORKDIR /app
COPY --from=builder /root/.local /root/.local
COPY src/ ./src
ENV PATH=/root/.local/bin:$PATH

EXPOSE 8000
CMD ["uvicorn", "src.main:app", "--host", "0.0.0.0", "--port", "8000"]`
      },
      dsaPractice: [
        "Write docker-compose configurations for API + DB + Cache setups",
        "Deploy a local Kubernetes manifest in Minikube"
      ],
      capstone: `### TaskForge Containerization (v2.7)
- **Objective:** Dockerize the application and run it using docker-compose.
- **Tasks:**
  1. Write a \`Dockerfile\` for the FastAPI backend using multi-stage builds.
  2. Create a \`docker-compose.yml\` file that starts the API server, a Postgres database, and a Redis cache.
  3. Ensure that the database container uses a persistent volume to store data.
  4. Write Kubernetes manifest files (\`deployment.yaml\` and \`service.yaml\`) and run them on a local K8s cluster (minikube or kind).`,
      quiz: [
        {
          question: "What is the primary benefit of multi-stage Docker builds?",
          options: ["They make the container execute faster", "They reduce the final production image size by separating build tools from the runtime environment", "They bypass the need for a Dockerfile", "They automatically write tests"],
          answer: 1,
          explanation: "Multi-stage builds allow you to use large compiler/builder images in intermediate steps, then copy only the compiled binaries into a slim runtime image, keeping the final container small."
        },
        {
          question: "What is a Kubernetes Pod?",
          options: ["A database table index", "The smallest deployable unit in K8s, representing one or more tightly coupled containers sharing network and storage", "A docker build script", "A type of load balancer"],
          answer: 1,
          explanation: "A Pod is the basic execution unit in K8s. It hosts one or more containers that share the same network IP, port space, and storage volumes."
        },
        {
          question: "In docker-compose.yml, what are volumes used for?",
          options: ["To increase container memory limits", "To persist data on the host machine so it is not lost when containers are stopped or deleted", "To compile libraries", "To route network traffic"],
          answer: 1,
          explanation: "Containers are ephemeral by default. Volumes mount a directory on the host machine to the container, preserving database files and state across restarts."
        }
      ]
    },
    {
      day: 28,
      phase: "AI System Design",
      topic: "RAG & Vector Databases",
      objectives: [
        "Design Retrieval-Augmented Generation (RAG) pipelines for grounding LLM outputs",
        "Chunk, embed, and index documents using vector database search metrics",
        "Optimize vector search performance using index configurations"
      ],
      theory: `Building AI systems with external knowledge:
- **RAG (Retrieval-Augmented Generation)**: Grounding LLMs in external knowledge. Instead of fine-tuning the model, RAG retrieves relevant documents from a database based on a user query, inserts them into the prompt context, and lets the model generate an answer grounded in that data. This reduces hallucinations.
- **RAG Pipeline**:
  1. **Ingestion**: Split documents into chunks, generate vector embeddings using an embedding model, and store them in a vector database.
  2. **Retrieval**: Embed the user query, search the vector database for the most similar chunks, and retrieve them.
  3. **Generation**: Combine the user query and retrieved chunks into a prompt, and send it to the LLM to generate the final response.
- **Vector Indexing**: High-dimensional vector searches are optimized using indexes:
  - *HNSW (Hierarchical Navigable Small World)*: Builds a multi-layer graph index. Offers fast search speeds but uses more memory.
  - *IVF (Inverted File Index)*: Clusters vectors to narrow the search space. Uses less memory but is slightly slower.`,
      code: {
        language: "python",
        content: `# RAG Query Implementation (Conceptual helper using Cosine Similarity)
import numpy as np

def cosine_similarity(v1, v2):
    return np.dot(v1, v2) / (np.linalg.norm(v1) * np.linalg.norm(v2))

class VectorStoreLite:
    def __init__(self):
        self.storage = [] # stores {"text": txt, "embedding": vec}
        
    def add_document(self, text, embedding):
        self.storage.append({"text": text, "embedding": embedding})
        
    def search(self, query_vector, k=3):
        results = []
        for doc in self.storage:
            sim = cosine_similarity(query_vector, doc["embedding"])
            results.append((sim, doc["text"]))
            
        # Sort by similarity score descending
        results.sort(key=lambda x: x[0], reverse=True)
        return [text for _, text in results[:k]]`
      },
      dsaPractice: [
        "Design a RAG prompt template avoiding hallucinations",
        "Review vector database indexing parameters"
      ],
      capstone: `### TaskForge RAG Q&A Interface (v2.8)
- **Objective:** Add RAG-based Q&A over task data.
- **Tasks:**
  1. Write a script in \`rag_service.py\` to chunk task descriptions and generate vector embeddings.
  2. Set up a local vector store (or mock it in memory using cosine similarity).
  3. Implement the \`POST /ai/ask\` endpoint. It should query the vector store for tasks relevant to the user's question, construct a prompt with the task context, and call an LLM (or mock model API) to generate an answer.
  4. Write tests to verify that the query context is correctly extracted.`,
      quiz: [
        {
          question: "How does Retrieval-Augmented Generation (RAG) reduce LLM hallucinations?",
          options: ["By retraining the model weights", "By retrieving relevant source documents and adding them to the prompt context, grounding the model's answer in real data", "By increasing the model's temperature parameter", "By translating prompts to SQL queries"],
          answer: 1,
          explanation: "RAG retrieves reference text from a database and passes it to the LLM as context. This ensures the model answers using the provided facts, rather than relying on its weights."
        },
        {
          question: "What is the role of an Embedding Model in a RAG pipeline?",
          options: ["To compile code", "To convert text chunks into high-dimensional numerical vectors that represent semantic meaning", "To store binary files", "To balance load across APIs"],
          answer: 1,
          explanation: "Embedding models translate text into dense vectors of numbers. Text with similar semantic meaning is mapped to vectors that are close to each other in vector space."
        },
        {
          question: "Which vector index type is known for offering very fast search times at the expense of high memory usage?",
          options: ["IVF (Inverted File)", "B-Tree Index", "HNSW (Hierarchical Navigable Small World)", "Hash Index"],
          answer: 2,
          explanation: "HNSW builds a multi-layer graph index for vector search. It is fast and accurate, but its graph structure requires significant memory (RAM)."
        }
      ]
    },
    {
      day: 29,
      phase: "AI System Design",
      topic: "AI Agents & Evaluations",
      objectives: [
        "Build autonomous AI agents using ReAct loops and tool-use patterns",
        "Define agent execution paths that degrade gracefully on failure",
        "Evaluate agent outputs using structured test datasets"
      ],
      theory: `Designing and evaluating autonomous AI systems:
- **AI Agents**: Systems that use an LLM to decide on actions, use tools (like databases, APIs, or calculators), and analyze results in a loop (Reasoning -> Action -> Observation) to accomplish a task.
- **ReAct (Reason-Action) Loop**:
  1. **Thought**: Reason about the current state.
  2. **Action**: Choose a tool and execute it with specific arguments.
  3. **Observation**: Read the tool's output.
  4. Repeat until the task is complete.
- **Graceful Degradation**: Agents can fail (e.g., calling invalid tools, infinite loops). Implement timeouts, strict loop limits, and fallback rules (e.g., default values) to prevent the application from hanging.
- **Agent Evaluation**: Evaluating agents on vibes is unsafe. Maintain a **golden dataset** of hand-labeled inputs and expected outputs, run regression tests, and score agent performance automatically (e.g., accuracy, tool usage correctness).`,
      code: {
        language: "python",
        content: `# ReAct Loop Agent mock framework
class MockTriageAgent:
    def __init__(self, tools):
        self.tools = tools
        
    def run(self, task_description):
        steps = 0
        state = "init"
        
        while steps < 5: # Guard against infinite loops
            steps += 1
            # 1. Thought: Reason about the state (mocked decision)
            if state == "init":
                tool_name = "suggest_priority"
                args = task_description
                print(f"Thought: I need to evaluate priority. Action: call {tool_name}")
                
                # 2. Action: Call tool
                observation = self.tools[tool_name](args)
                state = "triage_done"
            elif state == "triage_done":
                # 3. Final Answer
                return {"priority": observation, "reasoning": "Determined via tool check"}
                
        return {"priority": 3, "reasoning": "Degraded to default"} # Fallback`
      },
      dsaPractice: [
        "Design agent prompts with JSON output constraints",
        "Write evaluation metrics measuring retrieval accuracy"
      ],
      capstone: `### TaskForge Auto-Triage Agent (v2.9)
- **Objective:** Build an auto-triage agent and evaluate its performance.
- **Tasks:**
  1. Implement the \`POST /ai/triage\` endpoint. It should take a task description, call an LLM (or mock) to suggest priority, tags, and dependencies, and return a structured JSON response.
  2. Write an evaluation harness in \`tests/test_agent_eval.py\`.
  3. Define a test set of 10 sample task descriptions with expected labels.
  4. Run the evaluation script, calculate the accuracy score, and log the results.`,
      quiz: [
        {
          question: "What does the ReAct framework stand for in AI Agents?",
          options: ["Reactive Action", "Reasoning and Acting", "Reciprocal Activity", "Recursive Actor"],
          answer: 1,
          explanation: "ReAct stands for Reasoning and Acting, where an LLM alternates between explaining its thoughts ('Thought') and executing tool actions ('Action') in a loop."
        },
        {
          question: "How do you prevent an AI agent from running in an infinite loop during execution?",
          options: ["By using a larger context window", "By setting a strict limit on the number of loop iterations and adding timeouts", "By using a temperature of 0", "By deleting the database connection"],
          answer: 1,
          explanation: "Setting a maximum number of steps (e.g., max 5 iterations) and configuring time-limits prevents agents from getting stuck in endless loops when tools fail."
        },
        {
          question: "What is a 'golden dataset' in AI evaluation?",
          options: ["A dataset containing database credentials", "A set of high-quality, hand-labeled test cases used to evaluate model outputs and detect regressions", "A cache database in Redis", "A dataset containing only positive integers"],
          answer: 1,
          explanation: "A golden dataset is a curated benchmark set of test inputs paired with expected outputs, used to measure agent performance metrics objectively."
        }
      ]
    },
    {
      day: 30,
      phase: "Final Capstone",
      topic: "Hardening & Integration",
      objectives: [
        "Integrate API, database, cache, workers, and AI services",
        "Implement logging, health checks, and monitoring systems",
        "Harden configurations and write production documentation"
      ],
      theory: `Finalizing and hardening software for production:
- **System Integration**: Connect the API, database, Redis cache, task workers, and vector stores, ensuring they share configurations via environment variables instead of hardcoded strings.
- **Monitoring & Logging**:
  - *Structured Logging*: Write logs in structured formats (like JSON) instead of using plain print statements. This allows centralized logging tools to parse and query logs easily.
  - *Health Checks*: Expose a \`/health\` endpoint that verifies database and cache connectivity, letting load balancers identify failed instances.
- **Production Checklist**:
  - Run database migrations systematically.
  - Turn off debug modes (e.g., set FastAPI's \`debug=False\`).
  - Configure CORS rules, restricting access to trusted domains.
  - Set up resource limits on Docker containers to prevent memory exhaustion.`,
      code: {
        language: "python",
        content: `# Production structured logging and health checks
import logging
from fastapi import FastAPI, HTTPException
import psycopg2

app = FastAPI(debug=False) # Disable debug mode in production

# Configure structured logging
logging.basicConfig(
    format='{"timestamp":"%(asctime)s", "level":"%(levelname)s", "message":"%(message)s"}',
    level=logging.INFO
)
logger = logging.getLogger("taskforge")

@app.get("/health")
def health_check():
    # Verify Database Connection
    try:
        conn = psycopg2.connect("dbname=taskforge user=tf_admin password=secret host=localhost")
        conn.close()
    except Exception as e:
        logger.error(f"Database health check failed: {str(e)}")
        raise HTTPException(status_code=500, detail="Database connection failed")
        
    # Return healthy state
    logger.info("Health check passed")
    return {"status": "healthy", "database": "connected"}`
      },
      dsaPractice: [
        "Review production checklist items",
        "Write Docker compose profiles for scaling API instances"
      ],
      capstone: `### TaskForge Integration & Hardening (v2.0)
- **Objective:** Finalize the application and prepare it for production.
- **Key Design Decisions:**
  * **Postgres over NoSQL**: Relational integrity for tasks/projects/dependencies.
  * **Redis Cache + Pub/Sub**: Fast caching and async tasks buffer.
  * **Isolated AI Service**: Slow LLM calls won't block core CRUD.
- **Core API Endpoints:**
  * **Auth**: \`POST /auth/register\`, \`POST /auth/login\`
  * **Projects & Tasks**: \`GET/POST /projects\`, \`GET/POST/PATCH/DELETE /tasks\`, \`GET /projects/{id}/tree\`
  * **Scheduler & Stats**: \`GET /tasks/next?n=\`, \`GET /dashboard/stats\`
  * **AI & Health**: \`POST /ai/ask\` (RAG), \`POST /ai/triage\` (Agent), \`GET /health\`
- **Database ER Schema:**
  * \`users\` (id, email, password_hash, created_at)
  * \`projects\` (id, name, parent_project_id, owner_id)
  * \`tasks\` (id, project_id, title, description, priority, due_date, completed_at, created_at)
  * \`tags\` & \`task_tags\` (junction table for task-tag relationships)
  * \`task_dependencies\` (DAG mapping task-to-task prerequisites)
  * \`action_log\` (audit log tracking undo/redo history)
  * \`notifications\` & \`agent_evaluations\` (storing notification history and AI triage labels)
- **Hardening Tasks:**
  1. Implement the \`/health\` check endpoint verifying DB & Redis connections.
  2. Configure structured JSON logging throughout the FastAPI app.
  3. Load all credentials and JWT keys strictly from environment variables.
  4. Write a comprehensive deployment guide and test startup via \`docker-compose up\`.`,
      quiz: [
        {
          question: "Why should you use structured logging (e.g. JSON format) in production instead of plain print statements?",
          options: ["JSON logs are smaller in file size", "Structured logs are easily parsed, indexed, and searched by centralized logging systems like Elasticsearch", "Print statements are block-level elements in Python", "JSON formatting is faster to write"],
          answer: 1,
          explanation: "Structured logs output data in a consistent format (like JSON), which lets log analysis and aggregation tools filter, query, and alert on specific fields (e.g., filtering for ERROR levels)."
        },
        {
          question: "What is the purpose of a health check endpoint (e.g., /health) in production?",
          options: ["To measure query execution plans", "To let monitoring tools and load balancers verify that the application and its dependencies (DB, cache) are running correctly", "To reset user session storage", "To run unit tests automatically"],
          answer: 1,
          explanation: "Health checks query the app's status and dependency connections. If the database or cache fails, the health check returns an error, prompting load balancers to route traffic away from the unhealthy node."
        },
        {
          question: "Where should database credentials and API secret keys be stored in production?",
          options: ["Hardcoded in main.py files", "In the Git repository index", "In environment variables or managed secrets stores (e.g., AWS Secrets Manager)", "In public settings files"],
          answer: 2,
          explanation: "Secrets should never be committed to Git. Storing them in environment variables or managed secrets stores keeps them secure and allows configurations to change across environments without modifying code."
        }
      ]
    }
  ],
  topicGuides: [
    {
      id: 1,
      name: "Programming Fundamentals",
      why: "Every DSA problem and backend service is bottlenecked by how well you know your language. Weak fundamentals show up as slow, bug-prone code under pressure.",
      explanation: "Programming fundamentals govern how data is stored (variables, structures), how logic is controlled (loops, conditionals), and how to reason about execution cost (time/space complexity) before running code.",
      core: ["mutability vs immutability", "pass-by-reference vs value", "list/dict/set/tuple memory internals", "comprehensions & generators", "closures & decorators", "exception handling", "Big-O notation principles"],
      advanced: ["Python's Global Interpreter Lock (GIL)", "stack vs heap memory allocation", "coroutine-based async programming", "metaclasses", "cProfile profiling metrics"],
      intuition: "Think of Big-O as 'how does the work grow if I double the input?' — O(1) stays flat, O(log N) barely rises, O(N) doubles, O(N^2) quadruples, and O(2^N) explodes.",
      example: "Using a dict lookup (O(1)) instead of scanning a list (O(N)) makes your application feel instant rather than sluggish as your dataset grows.",
      mistakes: ["Assuming list.append() is O(N) (it is amortized O(1))", "Mutating a list while iterating over it", "Confusing 'is' and '=='", "Concatenating strings in a loop (O(N^2)) instead of using join() (O(N))"],
      questions: [
        "What is the difference between a list and a tuple in Python, and when should you choose each?",
        "Explain Python's GIL and its practical impact on multi-threaded code.",
        "What is the time complexity of dict lookup, and why?",
        "How does Python handle memory management and garbage collection?"
      ],
      exercises: "Implement Stack/Queue classes using lists; write a timing decorator; write a Fibonacci generator; profile functions.",
      resources: "CS50P (Harvard, YouTube), Python official tutorials, bigocheatsheet.com, Corey Schafer Python series.",
      time: "1 Day (Day 1), reinforced daily."
    },
    {
      id: 2,
      name: "Data Structures & Algorithms (DSA)",
      why: "This is the primary technical filter at major tech companies. It's not about memorizing solutions, but mastering pattern recognition.",
      explanation: "Data structures organize data (arrays, lists, trees, graphs, heaps); algorithms are step-by-step procedures to process that data (sorting, searching, traversing).",
      core: ["Arrays & Strings", "Two Pointers", "Sliding Window", "Hashing", "Stacks & Queues", "Linked Lists", "Trees & BSTs", "Heaps / Priority Queues", "Graphs (BFS/DFS)", "Recursion & Backtracking"],
      advanced: ["Advanced DP (interval, bitmask)", "Graph algorithms (Dijkstra, Topological sort, Union-Find)", "Tries", "Segment Trees", "Amortized analysis"],
      intuition: "Trees look like inverted organizational charts. Graphs are networks (nodes connected by lines). Heaps are lines where the most urgent item is always at the front. DP is filling out a grid where each block builds on smaller completed blocks.",
      example: "Route-finding in maps (Dijkstra/A*), autocomplete suggestions (Tries), job schedulers (Heaps), and dependency resolution in compilers (Topological sort).",
      mistakes: ["Writing code before outlining the approach", "Neglecting boundary checks (empty inputs, single elements)", "Not stating time and space complexity", "Brute-forcing when a window/pointer pattern applies"],
      questions: [
        "Find the two numbers in an array that sum to a target (Two Sum).",
        "Detect a cycle in a linked list.",
        "Find the number of islands in a grid.",
        "Solve the course scheduling problem (topological sort)."
      ],
      exercises: "Complete the LeetCode 150 patterns lists.",
      resources: "NeetCode.io, Strivers A2Z DSA course, VisuAlgo.net, Grokking Algorithms.",
      time: "9-10 Days (Days 2-10), reinforced with daily practice."
    },
    {
      id: 3,
      name: "SQL",
      why: "Almost every backend and AI engineering role requires querying databases. SQL is often tested directly in live coding challenges.",
      explanation: "SQL is the standard language for querying relational databases, translating questions like 'give me items joined with X where Y' into queries.",
      core: ["SELECT, filtering, and sorting", "Join types (INNER, LEFT, RIGHT, FULL, CROSS)", "GROUP BY and HAVING aggregates", "Subqueries (scalar and correlated)", "Set operations (UNION, EXCEPT)"],
      advanced: ["Window functions (RANK, ROW_NUMBER, LAG/LEAD)", "Common Table Expressions (CTEs)", "Recursive CTEs", "Transaction Isolation Levels", "N+1 query resolution"],
      intuition: "A JOIN is lining two tables side-by-side by matching keys. A window function computes calculations across a group of related rows while keeping every row intact.",
      example: "Calculating Weekly Active Users (window functions), finding customers with no orders (LEFT JOIN + IS NULL), and building leaderboard rankings (RANK()).",
      mistakes: ["Confusing WHERE (filters rows) with HAVING (filters groups)", "Forgetting that comparisons with NULL require 'IS NULL'", "Writing correlated subqueries that cause O(N^2) scans", "SELECT * in production queries"],
      questions: [
        "Write a query to find the second-highest salary.",
        "Find duplicate records in a table.",
        "Calculate month-over-month sales growth using window functions.",
        "Explain the difference between RANK, DENSE_RANK, and ROW_NUMBER."
      ],
      exercises: "LeetCode SQL 50, SQL Murder Mystery.",
      resources: "Mode Analytics SQL Tutorial, SQLBolt, PostgreSQL documentation.",
      time: "4 Days (Days 11-14)."
    },
    {
      id: 4,
      name: "Database Design",
      why: "Designing database schemas that remain performant under heavy load and concurrent writes is a crucial skill for backend developers.",
      explanation: "Database design involves defining tables, column types, primary/foreign keys, and constraints to ensure data integrity.",
      core: ["ER modeling", "Primary & Foreign keys", "Normalization (1NF, 2NF, 3NF)", "Many-to-many relationships (junction tables)", "Constraints & Data types"],
      advanced: ["ACID properties", "Transaction Isolation levels", "B-tree vs Hash indexes", "Sharding & Partitioning", "NoSQL trade-offs", "CAP theorem in storage"],
      intuition: "An Entity-Relationship Diagram is a map. Boxes are tables, lines are relations, and indicators show cardinality. Normalization avoids redundancy, while denormalization intentionally duplicates data to speed up reads.",
      example: "Designing an Instagram follower graph (junction table), or building a transaction ledger requiring strict serializable isolation to prevent double-spending.",
      mistakes: ["Over-normalizing (requiring too many joins)", "Storing arrays in columns (violating 1NF)", "Neglecting foreign key indexes", "Choosing NoSQL simply because it is trending"],
      questions: [
        "Design a database schema for a ride-sharing app (like Uber).",
        "Explain ACID properties with examples.",
        "When would you choose a NoSQL database over a relational one?",
        "Explain the trade-offs of using UUIDs as primary keys."
      ],
      exercises: "Create schemas on dbdiagram.io; normalize schemas.",
      resources: "Designing Data-Intensive Applications (Kleppmann), dbdiagram.io, CMU Database Lectures.",
      time: "3 Days (Days 15-17)."
    },
    {
      id: 5,
      name: "Backend Development",
      why: "This is where data structures, database designs, and system architectures are integrated into a shippable product.",
      explanation: "Backend development involves building the server-side application logic that processes API requests, runs business rules, and communicates with databases.",
      core: ["HTTP methods & status codes", "REST API modeling", "Request validation", "ORMs (SQLAlchemy)", "Authentication (JWT)", "Middleware & Error handling"],
      advanced: ["Redis caching layers", "Rate-limiting algorithms", "Asynchronous task queues (Celery)", "API versioning", "Idempotency keys"],
      intuition: "Think of the backend as a restaurant kitchen. The API is the menu, the controller/route is the waiter, the service layer is the chef, and the database is the pantry.",
      example: "Implementing JWT login flows, caching slow database queries in Redis, and offloading email delivery to background workers.",
      mistakes: ["Putting business logic in route handlers", "Skipping input validation at the API boundary", "Storing passwords without hashing", "Blocking the main thread with slow I/O calls"],
      questions: [
        "Explain the difference between authentication and authorization.",
        "How would you implement rate limiting for a public API?",
        "When should you offload work to a background queue?",
        "Walk through a JWT login flow end-to-end."
      ],
      exercises: "Build a FastAPI CRUD API with JWT auth, Redis cache, and Celery tasks.",
      resources: "FastAPI Documentation, Real Python, freeCodeCamp backend paths.",
      time: "3 Days (Days 18-20)."
    },
    {
      id: 6,
      name: "System Design",
      why: "System Design interviews evaluate your ability to architect scalable, resilient systems that can support millions of users.",
      explanation: "System design involves defining the architecture, components, modules, interfaces, and data for a system to satisfy specific requirements.",
      core: ["Vertical vs Horizontal scaling", "Load balancing", "Caching strategies", "CAP theorem", "Database replication", "CDNs & API Gateways"],
      advanced: ["Consistent hashing", "Consensus algorithms (Raft/Paxos)", "Eventual consistency patterns", "Multi-region deployments", "Capacity estimation math"],
      intuition: "Draw systems as boxes-and-arrows: Client -> Load Balancer -> Web Servers -> Cache -> Database. System design is adjusting these boxes based on specific workloads.",
      example: "Caching static video files on CDNs (Netflix), scaling read capacity using database replicas, and routing users to servers using round-robin load balancing.",
      mistakes: ["Jumping to solutions without clarifying requirements", "Neglecting capacity estimates", "Over-engineering simple requirements", "Ignoring single points of failure"],
      questions: [
        "Design a URL shortener.",
        "Design a news feed system (like Twitter).",
        "Design a web crawler.",
        "How would you scale a system to support 10 million daily users?"
      ],
      exercises: "Draw architectures for URL shorteners, news feeds, and chat apps.",
      resources: "System Design Primer (GitHub), ByteByteGo, Gaurav Sen YouTube series.",
      time: "3 Days (Days 21-23)."
    },
    {
      id: 7,
      name: "Distributed Systems",
      why: "Production applications run across multiple machines. Coordinating these nodes while handling network partitions is where systems engineering gets challenging.",
      explanation: "A distributed system is a collection of independent computers that appears to its users as a single coherent system.",
      core: ["Microservices vs Monoliths", "Message Queues", "Service Discovery", "Replication models", "Eventual consistency", "Distributed Fallacies"],
      advanced: ["Consensus protocols (Raft)", "Two-Phase Commit (2PC)", "Saga Pattern", "Circuit Breakers", "Distributed Tracing", "Delivery semantics (exactly-once)"],
      intuition: "Think of a distributed system as a relay race. The baton (data) must be passed correctly even if a runner trips. Message queues act as mailboxes that buffer communications.",
      example: "Processing payments exactly once using idempotency keys, coordinating order fulfillment across microservices using Sagas, and routing messages with Kafka.",
      mistakes: ["Assuming the network is reliable", "Chaining synchronous microservice calls (causing cascading failures)", "Not designing APIs to be idempotent", "Ignoring clock drift in event ordering"],
      questions: [
        "How do you design a payment system to guarantee exactly-once processing?",
        "Explain the Saga pattern with an example.",
        "What are the trade-offs of microservices vs monoliths?",
        "Explain the difference between strong and eventual consistency."
      ],
      exercises: "Split a CRUD service into API and notification services using Redis streams.",
      resources: "Designing Data-Intensive Applications, MIT 6.824 Distributed Systems lectures.",
      time: "1 Day (Day 24)."
    },
    {
      id: 8,
      name: "AWS Cloud",
      why: "Cloud providers run the modern internet. Having hands-on experience deploying and securing resources is critical for developers.",
      explanation: "AWS provides on-demand cloud computing platforms and APIs, offering virtual servers (EC2), databases (RDS), and storage (S3).",
      core: ["EC2 Compute instances", "S3 Object storage", "RDS Managed databases", "IAM permissions & roles", "VPC & Security Groups"],
      advanced: ["Lambda serverless computing", "API Gateway", "Auto-scaling groups", "CloudWatch logging", "CI/CD pipeline automation"],
      intuition: "AWS is a hardware store. EC2 is renting a computer, S3 is renting infinite filing cabinets, RDS is renting a pre-configured database server, and Lambda is paying only for the seconds your code runs.",
      example: "Hosting a web application on EC2, storing attachments in S3, using RDS Postgres for data, and triggering Lambda functions to process files.",
      mistakes: ["Using wildcard '*' permissions in IAM policies", "Leaving S3 buckets public", "Not setting up billing alerts", "Treating EC2 instances as static, unmonitored servers"],
      questions: [
        "What is the difference between EC2 and Lambda?",
        "Explain the principle of least privilege in AWS IAM.",
        "How do you secure a database in a VPC?",
        "What is the difference between S3 and block storage (EBS)?"
      ],
      exercises: "Deploy an API to EC2; configure S3 file uploads; set up RDS Postgres.",
      resources: "AWS Free Tier, AWS Skill Builder, freeCodeCamp AWS courses.",
      time: "2 Days (Days 25-26)."
    },
    {
      id: 9,
      name: "Docker & Kubernetes",
      why: "Containers standardize application runtimes, eliminating configuration drifts and simplifying deployments.",
      explanation: "Docker packages code and dependencies into container images. Kubernetes orchestrates, scales, and manages these containers across server clusters.",
      core: ["Images vs Containers", "Dockerfile syntax", "docker-compose multi-container configurations", "K8s Pods, Deployments, and Services"],
      advanced: ["Multi-stage Docker builds", "K8s ConfigMaps & Secrets", "Horizontal Pod Autoscaling", "Readiness & Liveness probes", "Helm charts"],
      intuition: "A Docker image is a recipe, and a container is the dish. Kubernetes is the head chef, managing how many dishes are prepared, replacing dropped ones, and routing orders.",
      example: "Packaging a FastAPI app, Postgres DB, and Redis cache in docker-compose for one-command local setup, or running replicas in Kubernetes.",
      mistakes: ["Creating bloated images by neglecting multi-stage builds", "Baking secrets directly into Docker images", "Running containers as root", "Confusing K8s Pods with Deployments"],
      questions: [
        "What is the difference between a Docker image and a container?",
        "What is the purpose of a Kubernetes Deployment?",
        "How do you pass secrets to containerized applications securely?",
        "Explain the difference between a K8s Service and an Ingress."
      ],
      exercises: "Dockerize a FastAPI app; write docker-compose.yml; deploy to Minikube.",
      resources: "Docker Documentation, TechWorld with Nana, killercoda.com.",
      time: "1 Day (Day 27)."
    },
    {
      id: 10,
      name: "AI System Design",
      why: "AI engineering requires applying system design principles to models. You must design for latency, cost, and output evaluations.",
      explanation: "AI system design covers how models are served, grounded with data (RAG), run in loops (agents), evaluated, and monitored in production.",
      core: ["LLM serving constraints (tokens, latency)", "RAG architecture (embeddings, search)", "Vector stores (Pinecone, PGVector)", "Prompt engineering templates"],
      advanced: ["Agentic systems (tool-use, ReAct loops)", "Vector indexing (HNSW vs IVF)", "RAG vs Fine-tuning decision frameworks", "Guardrails & Safety", "Agent evaluations"],
      intuition: "RAG is an open-book exam: the model retrieves relevant pages from a vector database before answering. An agent is a worker that uses tools in a loop to complete tasks.",
      example: "Adding a document-retrieval Q&A feature to a chat assistant, caching prompts to reduce API costs, and building auto-triage tools.",
      mistakes: ["Treating prompting as the entire system", "Ignoring retrieval quality and evaluation", "Not handling model downtime or API errors", "Using expensive models when cheaper options suffice"],
      questions: [
        "Explain the difference between RAG and Fine-tuning.",
        "How do you evaluate whether an agent's output is improving?",
        "Explain the trade-offs of HNSW vs IVF vector indexing.",
        "How would you design a system to prevent prompt injection?"
      ],
      exercises: "Build a RAG pipeline and an auto-triage agent with an evaluation harness.",
      resources: "Anthropic/OpenAI Developer guides, DeepLearning.AI courses, Chip Huyen ML Systems book.",
      time: "2 Days (Days 28-29)."
    }
  ],
  references: {
    dsa: [
      {
        category: "Arrays & Strings",
        problems: [
          "Two Sum (Easy)", "Best Time to Buy and Sell Stock (Easy)", "Contains Duplicate (Easy)",
          "Product of Array Except Self (Medium)", "Maximum Subarray (Medium)", "Merge Intervals (Medium)",
          "Rotate Array (Medium)", "Move Zeroes (Easy)", "Find All Duplicates in an Array (Medium)", "Spiral Matrix (Medium)"
        ]
      },
      {
        category: "Two Pointers",
        problems: [
          "Valid Palindrome (Easy)", "3Sum (Medium)", "Container With Most Water (Medium)",
          "Sort Colors (Medium)", "Remove Duplicates from Sorted Array (Easy)", "Trapping Rain Water (Hard)",
          "Two Sum II - Input is Sorted (Medium)", "4Sum (Medium)", "Linked List Cycle (Easy)", "Boats to Save People (Medium)"
        ]
      },
      {
        category: "Sliding Window",
        problems: [
          "Best Time to Buy and Sell Stock II (Medium)", "Longest Substring Without Repeating Characters (Medium)",
          "Minimum Window Substring (Hard)", "Longest Repeating Character Replacement (Medium)",
          "Sliding Window Maximum (Hard)", "Permutation in String (Medium)", "Fruit Into Baskets (Medium)",
          "Max Consecutive Ones III (Medium)", "Subarray Product Less Than K (Medium)", "Find All Anagrams in a String (Medium)"
        ]
      },
      {
        category: "Hashing",
        problems: [
          "Group Anagrams (Medium)", "Top K Frequent Elements (Medium)", "Longest Consecutive Sequence (Medium)",
          "Valid Anagram (Easy)", "Subarray Sum Equals K (Medium)", "Isomorphic Strings (Easy)",
          "Word Pattern (Easy)", "Copy List with Random Pointer (Medium)", "LRU Cache (Medium)",
          "Longest Substring with At Most K Distinct Characters (Medium)"
        ]
      },
      {
        category: "Stacks & Queues",
        problems: [
          "Valid Parentheses (Easy)", "Min Stack (Medium)", "Evaluate Reverse Polish Notation (Medium)",
          "Daily Temperatures (Medium)", "Next Greater Element I (Easy)", "Largest Rectangle in Histogram (Hard)",
          "Implement Queue using Stacks (Easy)", "Decode String (Medium)", "Asteroid Collision (Medium)", "Basic Calculator (Hard)"
        ]
      },
      {
        category: "Linked Lists",
        problems: [
          "Reverse Linked List (Easy)", "Merge Two Sorted Lists (Easy)", "Linked List Cycle II (Medium)",
          "Remove Nth Node From End of List (Medium)", "Reorder List (Medium)", "Add Two Numbers (Medium)",
          "Merge K Sorted Lists (Hard)", "Flatten a Multilevel Doubly Linked List (Medium)",
          "Odd Even Linked List (Medium)", "Swap Nodes in Pairs (Medium)"
        ]
      },
      {
        category: "Trees",
        problems: [
          "Maximum Depth of Binary Tree (Easy)", "Invert Binary Tree (Easy)", "Diameter of Binary Tree (Easy)",
          "Balanced Binary Tree (Easy)", "Same Tree (Easy)", "Subtree of Another Tree (Easy)",
          "Binary Tree Level Order Traversal (Medium)", "Binary Tree Right Side View (Medium)",
          "Construct Binary Tree from Preorder and Inorder Traversal (Medium)", "Serialize and Deserialize Binary Tree (Hard)"
        ]
      },
      {
        category: "Binary Search Trees",
        problems: [
          "Validate Binary Search Tree (Medium)", "Lowest Common Ancestor of a BST (Medium)",
          "Kth Smallest Element in a BST (Medium)", "Insert into a BST (Medium)", "Delete Node in a BST (Medium)",
          "Convert Sorted Array to Binary Search Tree (Easy)", "Binary Search Tree Iterator (Medium)",
          "Two Sum IV - Input is a BST (Easy)", "Range Sum of BST (Easy)", "Trim a Binary Search Tree (Medium)"
        ]
      },
      {
        category: "Heaps / Priority Queues",
        problems: [
          "Kth Largest Element in an Array (Medium)", "Find Median from Data Stream (Hard)", "Task Scheduler (Medium)",
          "K Closest Points to Origin (Medium)", "Ugly Number II (Medium)", "Sliding Window Median (Hard)",
          "Reorganize String (Medium)", "Last Stone Weight (Easy)", "Top K Frequent Words (Medium)", "Meeting Rooms II (Medium)"
        ]
      },
      {
        category: "Graphs",
        problems: [
          "Number of Islands (Medium)", "Clone Graph (Medium)", "Course Schedule (Medium)",
          "Pacific Atlantic Water Flow (Medium)", "Word Ladder (Hard)", "Graph Valid Tree (Medium)",
          "Number of Connected Components in an Undirected Graph (Medium)", "Rotting Oranges (Medium)",
          "Network Delay Time (Medium)", "Alien Dictionary (Hard)"
        ]
      },
      {
        category: "Backtracking",
        problems: [
          "Subsets (Medium)", "Permutations (Medium)", "Combination Sum (Medium)", "Word Search (Medium)",
          "N-Queens (Hard)", "Palindrome Partitioning (Medium)", "Letter Combinations of a Phone Number (Medium)",
          "Generate Parentheses (Medium)", "Sudoku Solver (Hard)", "Restore IP Addresses (Medium)"
        ]
      },
      {
        category: "Dynamic Programming",
        problems: [
          "Climbing Stairs (Easy)", "House Robber (Medium)", "Coin Change (Medium)",
          "Longest Increasing Subsequence (Medium)", "Longest Common Subsequence (Medium)", "Word Break (Medium)",
          "Edit Distance (Hard)", "Unique Paths (Medium)", "Partition Equal Subset Sum (Medium)", "Maximum Product Subarray (Medium)"
        ]
      },
      {
        category: "Greedy",
        problems: [
          "Jump Game (Medium)", "Gas Station (Medium)", "Jump Game II (Medium)", "Partition Labels (Medium)",
          "Minimum Number of Arrows to Burst Balloons (Medium)", "Non-overlapping Intervals (Medium)",
          "Candy (Hard)", "Lemonade Change (Easy)", "Maximum Subarray (Medium)", "Queue Reconstruction by Height (Medium)"
        ]
      },
      {
        category: "Binary Search",
        problems: [
          "Binary Search (Easy)", "Search in Rotated Sorted Array (Medium)", "Find Minimum in Rotated Sorted Array (Medium)",
          "Search a 2D Matrix (Medium)", "Median of Two Sorted Arrays (Hard)", "Find Peak Element (Medium)",
          "Koko Eating Bananas (Medium)", "Time Based Key-Value Store (Medium)", "Capacity to Ship Packages Within D Days (Medium)",
          "Split Array Largest Sum (Hard)"
        ]
      },
      {
        category: "Bit Manipulation & Tries",
        problems: [
          "Single Number (Easy)", "Number of 1 Bits (Easy)", "Counting Bits (Easy)",
          "Implement Trie - Prefix Tree (Medium)", "Word Search II (Hard)", "Insert Interval (Medium)",
          "Meeting Rooms (Easy)", "Design Twitter (Medium)", "Design HashMap (Medium)", "LFU Cache (Hard)"
        ]
      }
    ],
    sql: [
      {
        category: "SELECT & Filters",
        queries: [
          "Combine Two Tables", "Employees Earning More Than Their Managers", "Customers Who Never Order",
          "Find Customer Referee", "Big Countries", "Article Views I", "Invalid Tweets",
          "Recyclable and Low Fat Products", "Calculate Special Bonus", "Find Followers Count"
        ]
      },
      {
        category: "Joins",
        queries: [
          "Employee Bonus", "Sales Person", "Customer Placing the Largest Order", "Product Sales Analysis I",
          "Triangle Judgement", "Replace Employee ID with Unique Identifier", "Students and Examinations",
          "List Products Ordered in a Period", "Find the Team Size", "Rising Temperature"
        ]
      },
      {
        category: "Aggregations",
        queries: [
          "Group Sold Products by Date", "Daily Leads and Partners", "Actors and Directors Who Cooperated At Least Three Times",
          "Reformat Department Table", "Number of Unique Subjects Taught by Each Teacher", "Project Employees I",
          "Average Selling Price", "Total Sales Amount by Year", "Count Salary Categories", "Sales Analysis III"
        ]
      },
      {
        category: "Subqueries",
        queries: [
          "Second Highest Salary", "Department Highest Salary", "Employees Whose Manager Left the Company",
          "Customers Who Bought All Products", "Exchange Seats", "Find Users With Valid E-Mails",
          "Game Play Analysis I-IV", "Friend Requests: Overall Acceptance Rate", "Market Analysis I", "Find the Quiet Students in All Exams"
        ]
      },
      {
        category: "Window Functions",
        queries: [
          "Rank Scores", "Department Top Three Salaries", "Consecutive Numbers", "Cumulative Salary of an Employee",
          "Sales Analysis (running totals)", "Nth Highest Salary", "Median Employee Salary for Each Company",
          "Moving Average calculations", "Rank Teams by Votes", "Last Person to Fit in the Elevator/Bus"
        ]
      }
    ],
    dbDesign: [
      "Design a database schema for a ride-sharing app (Uber-style).",
      "Design a schema for a social media platform with posts, likes, and comments.",
      "What's the difference between 1NF, 2NF, and 3NF? Give an example violating each.",
      "When would you deliberately denormalize a schema?",
      "How would you model a many-to-many relationship? Give a concrete example.",
      "Design a schema for an e-commerce order system, including inventory.",
      "Explain ACID properties with one real-world example per property.",
      "What's the difference between a primary key, unique key, and foreign key?",
      "How do you handle soft deletes in a schema, and what are the tradeoffs?",
      "Design a schema to support a multi-level comment thread (nested replies)."
    ],
    systemDesign: [
      "Design a URL shortener (e.g., bit.ly).",
      "Design a rate limiter.",
      "Design a news feed (e.g., Facebook/Instagram feed).",
      "Design a chat application (e.g., WhatsApp).",
      "Design a notification system (push/email/SMS fan-out).",
      "Design a key-value store.",
      "Design a distributed cache.",
      "Design a web crawler.",
      "Design a ride-sharing dispatch system (Uber).",
      "Design a video streaming service (Netflix/YouTube)."
    ],
    resources: {
      books: [
        "Designing Data-Intensive Applications — Martin Kleppmann (SQL, DB design, systems, distributed)",
        "Grokking Algorithms — Aditya Bhargava (Visual introduction to DSA)",
        "Designing Machine Learning Systems — Chip Huyen (AI system design and pipelines)"
      ],
      youtube: [
        "NeetCode (DSA patterns)",
        "ByteByteGo (System design concepts)",
        "TechWorld with Nana (Docker, Kubernetes, and DevOps)"
      ]
    }
  },
  milestones: [
    {
      week: 1,
      checklist: [
        "All 7 days' theory + capstone increments implemented and verified.",
        "Weekly integration project (TaskForge CLI v1.0) runs without error.",
        "Completed first DSA mock interview session.",
        "Apply code review checks: justify data structure selections with comments; separate logic from CLI display functions."
      ],
      mockType: "DSA mock (45 min)",
      focus: "Arrays, Strings, Two Pointers, Hashing, Stacks, Queues, Linked Lists, Trees, and Heaps."
    },
    {
      week: 2,
      checklist: [
        "Remaining DSA topics (Graphs, backtracking, DP) and SQL modules completed.",
        "Database successfully migrated from in-memory lists to PostgreSQL.",
        "Dashboard statistics, recursive project tree, and running total queries written in SQL.",
        "Completed second mock interview session."
      ],
      mockType: "DSA + SQL mock (60 min)",
      focus: "1 DSA graph/backtracking problem + 2 SQL window function queries."
    },
    {
      week: 3,
      checklist: [
        "Database normalization (3NF) and ERD completed.",
        "Transactions, ACID boundaries, and Redis cache layer integrated.",
        "FastAPI REST endpoints and JWT authentication fully functional.",
        "Completed third mock interview session."
      ],
      mockType: "System Design mock (45 min)",
      focus: "One full system design prompt from the reference list."
    },
    {
      week: 4,
      checklist: [
        "Nginx load balancer, microservice separation, and AWS deployment completed.",
        "Application dockerized and manifests written for Kubernetes.",
        "RAG Q&A interface and auto-triage agent integrated with evaluations.",
        "Completed final full mock interview session."
      ],
      mockType: "Full Mock Interview (75 min)",
      focus: "1 DSA problem + 1 System Design + 1 AI System Design + Behavioral Q&A."
    }
  ]
};
