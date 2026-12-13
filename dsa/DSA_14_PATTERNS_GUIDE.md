# 14 Core DSA Interview Patterns + Auto Spaced-Repetition Formula (2027 Placements)

> **Why random LeetCode grinding fails:** Solving 200+ random questions without pattern grouping or scheduled revision leads to forgetting ~75–80% of problem triggers within 14 days.

## 1. The 1-Line Auto Spaced-Repetition Formula (Excel & Google Sheets)

Track **Status** (`Col F`), **Date Solved** (`Col G`), and **Confidence `1–5`** (`Col H`) in one lightweight spreadsheet, then drop this universal formula into **Next Review Date (`Col I`)** *(zero macros, zero `_xlfn.` errors)*:

```excel
=IF(OR(F5="Solved",F5="Revising",F5="Mastered"),IF(G5="","",IF(H5<=2,G5+3,IF(H5=3,G5+7,G5+21))),"")
```

| Confidence Score | Meaning | Auto Next Review |
|---|---|---|
| **`1 – 2`** | Needed hints / editorial | **`+3 days`** *(Fast re-drill before it fades)* |
| **`3`** | Solved, but slow or messy | **`+7 days`** *(Weekly lock-in)* |
| **`4 – 5`** | Clean, optimal, zero hints | **`+21 days`** *(Long-term OA readiness)* |

Add conditional formatting highlighting `Next Review <= TODAY()` — every morning you open the sheet and revise **only the rows due today**.

---

## 2. The 14 Core Interview Topics (120 Original Prompts Blueprint)

| # | Core Topic | Target Prompts | High-Frequency Pattern Trigger |
|---|---|---:|---|
| 1 | **Arrays** | 12 | Two Pointers, Prefix/Suffix, Kadane, Dutch Flag, Intervals |
| 2 | **Sliding Window** | 8 | Contiguous subarray/substring with positive constraints |
| 3 | **Strings & Hashing** | 10 | Frequency maps, anagrams, rolling hash, palindrome expansion |
| 4 | **Binary Search** | 9 | Monotonic condition or "minimize the maximum / maximize the minimum" |
| 5 | **Linked Lists** | 9 | Fast & Slow pointers, dummy head, in-place reversal |
| 6 | **Stacks & Queues** | 8 | Next Greater Element → Monotonic Stack; sliding max → Deque |
| 7 | **Trees & BST** | 12 | DFS recursion (height/diameter/LCA), BFS level order, BST bounds |
| 8 | **Heaps & Priority Queue** | 6 | Top-K elements, K-way merge, streaming median (two heaps) |
| 9 | **Backtracking** | 7 | Permutations, combinations, subsets, N-Queens (`n ≤ 20`) |
| 10 | **Graphs** | 12 | Shortest unweighted → BFS; weighted → Dijkstra; prerequisites → Topo Sort; connectivity → DSU |
| 11 | **Dynamic Programming** | 14 | Overlapping subproblems + optimal substructure (1D, 2D Grid, Knapsack, LIS/LCS) |
| 12 | **Greedy** | 5 | Activity selection, interval scheduling, jump game |
| 13 | **Tries** | 3 | Prefix search, autocomplete, XOR bit trie |
| 14 | **Bits & Math** | 5 | XOR single number, bitmasks, fast exponentiation |

---

## 3. Online Assessment (OA) Input Constraint → Target Big-O Cheat Sheet

| Input Size (`n`) | Safe Target Complexity | Typical Pattern |
|---|---|---|
| `n ≤ 12` | `O(n!)` | Permutations / Traveling Salesman |
| `n ≤ 20–22` | `O(2^n)` or `O(n · 2^n)` | Backtracking / Bitmask DP |
| `n ≤ 500` | `O(n³)` | Floyd-Warshall / Interval DP |
| `n ≤ 3,000` | `O(n²)` | 2D DP / Nested Pair Scans |
| `n ≤ 10⁵` | `O(n log n)` | Sorting, Binary Search, Heap, Merge Sort, Segment Tree |
| `n ≤ 10⁶` | `O(n)` | HashMap, Sliding Window, Two Pointers, Monotonic Stack |
| `n ≥ 10⁹` | `O(log n)` or `O(1)` | Binary Search on Answer, Math Formula, Fast Power |

---

## Grab the Ready-to-Use Spreadsheet Trackers

- **FREE ₹0 Starter** *(Top 25 DSA Patterns + 10 CS Core Prompts + Mini Job Tracker + 3-Page Field Guide PDF — Excel & Google Sheets)*:  
  👉 **[Get the Free ₹0 Coding & DSA Starter on Topmate](https://topmate.io/deskkitindia/2454293)**
- **Complete 7-Tab 2027 Placement OS (`₹149`)** *(All 120 DSA Patterns + Live Mastery Dashboard + 100-Row Job CRM w/ `+7d` Follow-Ups + 40 CS Core Topics + XYZ Resume Builder + 4-Page PDF)*:  
  👉 **[Unlock the Full 120-Pattern Kit on Topmate](https://topmate.io/deskkitindia/2444879)**
