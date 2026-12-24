---
title: "Algorithms & Advanced Data Structures"
date: "2026-12-24T12:00:00.000-05:00"
lastmod: "2026-12-24T15:15:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Python"
  - "Google Colab"
description: "Generics, recursion, Big-O, linear structures, sorting, hashing, BSTs, heaps, graphs, greedy & P vs NP."
schema: "course"
math: true
---

**Algorithms &amp; Advanced Data Structures** — Generics, recursion, Big-O, linear structures, sorting, hashing, BSTs, heaps, graphs, greedy & P vs NP. Authored by **Wookjin Choi, Ph.D.** as a 100% original, copyright-clean open course *(historical curriculum reference: VSU CSCI 392 / 592, Fall 2019, Spring 2020 &amp; Spring 2021)*.

**License:** MIT (code) / CC BY 4.0 (text) · **Course Hub:** [All Courses](/courses/) · **Repo:** [choilab-jefferson/algorithms](https://github.com/choilab-jefferson/algorithms)

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="https://colab.research.google.com/github/choilab-jefferson/algorithms/blob/main/Chapter01_Foundations_and_Generics.ipynb" target="_blank" rel="noopener">Open Chapter 1 in Colab</a>
  <a class="q-btn" href="https://github.com/choilab-jefferson/algorithms" target="_blank" rel="noopener">GitHub Repo</a>
</div>

## Modules &amp; Colab Notebooks

<div class="mi-part">
  <div class="mi-part-eyebrow">Chapters 1–7</div>
  <h3 class="mi-part-title">Algorithms &amp; Advanced Data Structures</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/algorithms/blob/main/Chapter01_Foundations_and_Generics.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 01</span>
      <span class="mi-chapter-title">Foundations &amp; Generics</span>
      <span class="mi-chapter-hook">ADTs, Generic[T] containers, custom iterators</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/algorithms/blob/main/Chapter02_Recursion_and_Complexity.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 02</span>
      <span class="mi-chapter-title">Recursion &amp; Big-O</span>
      <span class="mi-chapter-hook">Naive vs memoized recursion, growth plots</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/algorithms/blob/main/Chapter03_Linear_Data_Structures.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 03</span>
      <span class="mi-chapter-title">Linear Data Structures</span>
      <span class="mi-chapter-hook">Singly linked list, bracket stack, FIFO deque</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/algorithms/blob/main/Chapter04_Searching_and_Sorting.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 04</span>
      <span class="mi-chapter-title">Searching &amp; Sorting</span>
      <span class="mi-chapter-hook">Binary search, Merge Sort, Quick Sort timing</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/algorithms/blob/main/Chapter05_HashTables_BST_Heaps.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 05</span>
      <span class="mi-chapter-title">Hash Tables, BST &amp; Heaps</span>
      <span class="mi-chapter-hook">Separate chaining, BST in-order, min-heap PQ</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/algorithms/blob/main/Chapter06_Graphs_and_Shortest_Paths.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 06</span>
      <span class="mi-chapter-title">Graphs, Dijkstra &amp; MST</span>
      <span class="mi-chapter-hook">BFS, DFS, Dijkstra shortest paths, Kruskal MST</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/algorithms/blob/main/Chapter07_Greedy_DC_and_Complexity_Classes.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 07</span>
      <span class="mi-chapter-title">Greedy, D&amp;C &amp; P vs NP</span>
      <span class="mi-chapter-hook">Activity selection, max subarray, TSP heuristic</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

## Syllabus Topic Map

| Chapter | Core Topics |
|---|---|
| Chapter 1 | ADTs, generics, iterator protocol |
| Chapter 2 | Recursion, memoization, Big-O curves |
| Chapter 3 | Linked lists, stacks, FIFO queues |
| Chapter 4 | Searching, divide-and-conquer sorts |
| Chapter 5 | Hashing, BSTs, priority queues |
| Chapter 6 | Graph traversal, shortest paths, MST |
| Chapter 7 | Greedy, D&amp;C, complexity classes |


## Lecture Notes

Read the concise study notes for each chapter below, then open the matching **Colab notebook** to run and modify the code interactively.

### Chapter 1: Foundations, Generics & Iterators

- **ADTs vs. implementations:** An abstract data type defines *what* operations exist (e.g., list, stack, map), independent of *how* they are stored.
- **Generics & iterators:** `Generic[T]` expresses type-safe reusable containers (mirroring Java's `Box<T>`). Implementing `__iter__` and `__next__` (raising `StopIteration`) lets any custom container work seamlessly with `for` loops.

[Open Chapter 1 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/algorithms/blob/main/Chapter01_Foundations_and_Generics.ipynb)

### Chapter 2: Recursion & Asymptotic Complexity

- **Anatomy of recursion:** Every recursive function needs a **base case** (termination) and a **recursive step** shrinking the problem toward the base case.
- **Memoization:** Naive Fibonacci recomputes subproblems exponentially ($O(2^n)$); caching results with `@lru_cache` collapses it to $O(n)$.
- **Big-O intuition:** Measure how work scales as $n \to \infty$, dropping constants and lower-order terms: $O(1) < O(\log n) < O(n) < O(n \log n) < O(n^2) < O(2^n)$.

[Open Chapter 2 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/algorithms/blob/main/Chapter02_Recursion_and_Complexity.ipynb)

### Chapter 3: Linear Data Structures

- **Time/space comparison:**
  - *Dynamic array:* $O(1)$ index access, $O(n)$ front insert/delete.
  - *Singly linked list:* $O(1)$ head insert, $O(n)$ index access.
  - *Stack / `deque` queue:* $O(1)$ push/pop at allowed ends.
- **Common pitfall:** Using Python `list.pop(0)` as a queue shifts all remaining elements ($O(n)$); always use `collections.deque.popleft()` ($O(1)$).

[Open Chapter 3 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/algorithms/blob/main/Chapter03_Linear_Data_Structures.ipynb)

### Chapter 4: Searching & Sorting Algorithms

- **Binary search:** Requires **sorted** input; halves the search interval each step for $O(\log n)$ lookup.
- **Merge Sort:** Divide-and-conquer, guaranteed $O(n \log n)$ worst-case and **stable**, uses $O(n)$ extra space.
- **Quick Sort:** Partition around a pivot; $O(n \log n)$ average in practice with low memory, but $O(n^2)$ worst-case on poor pivots.
- **Production note:** Python's built-in `sorted()` uses Timsort (hybrid merge/insertion sort in C), dramatically outperforming pure-Python loops.

[Open Chapter 4 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/algorithms/blob/main/Chapter04_Searching_and_Sorting.ipynb)

### Chapter 5: Hash Tables, BSTs & Heaps

- **Hash tables:** Map keys to bucket indices via `hash(key) % capacity`. Separate chaining handles collisions with per-bucket lists; performance stays $O(1)$ average when the **load factor** ($n / m$) stays small.
- **BST:** Left subtree keys $<$ node $<$ right subtree keys, so in-order traversal visits keys sorted. Average $O(\log n)$ search/insert, worst $O(n)$ if unbalanced.
- **Min-Heap (`heapq`):** Powers priority queues, event schedulers, and Dijkstra's algorithm in $O(\log n)$ per push/pop.

[Open Chapter 5 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/algorithms/blob/main/Chapter05_HashTables_BST_Heaps.ipynb)

### Chapter 6: Graphs, Dijkstra & Kruskal MST

- **Traversals:** BFS finds shortest paths in **unweighted** graphs; DFS explores deeply (useful for cycle detection and topological sort).
- **Dijkstra's Algorithm:** Finds single-source shortest paths on **non-negative** weighted graphs using a min-heap ($O((V+E)\log V)$). Fails if negative edge weights exist.
- **Kruskal's MST + Union-Find:** Sorts edges by weight and greedily adds any edge connecting two distinct components (checked in near-$O(1)$ amortized via path compression and union by rank).

[Open Chapter 6 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/algorithms/blob/main/Chapter06_Graphs_and_Shortest_Paths.ipynb)

### Chapter 7: Greedy, Divide & Conquer & Complexity Classes

- **Greedy algorithms:** Make the locally best choice at each step. Optimal for **Activity Selection** (sort by finish time), but can *fail* without the greedy-choice property (e.g., coins `[1, 3, 4]` for amount `6` gives `[4, 1, 1]` instead of `[3, 3]`).
- **Divide & Conquer:** Split input, solve recursively, combine results (e.g., Maximum Subarray in $O(n \log n)$).
- **P vs. NP intuition:** Problems in **P** are solvable in polynomial time; **NP** solutions are *verifiable* in polynomial time. Exact TSP explores $(n-1)!$ tours, motivating polynomial-time heuristics like nearest neighbor.

[Open Chapter 7 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/algorithms/blob/main/Chapter07_Greedy_DC_and_Complexity_Classes.ipynb)

## Running the Notebooks

All notebooks run directly in **Google Colab** with zero local setup. For local execution:

```bash
git clone https://github.com/choilab-jefferson/algorithms.git
cd algorithms
pip install -r requirements.txt
jupyter lab
```

## Copyright Notice

All explanations, exercises, code cells, and plots are newly authored original works. No third-party textbook text, publisher figures, vendor lab manuals, or student records are redistributed.
