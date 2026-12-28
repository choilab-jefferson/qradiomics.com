---
title: "Data Structures"
date: "2026-12-24T12:00:00.000-05:00"
lastmod: "2026-12-28T12:00:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Python"
  - "Google Colab"
description: "Dynamic arrays, linked lists, stacks, circular queues, sets/maps, trees, heaps, tries, and graphs."
schema: "course"
math: true
---

**Data Structures**. Dynamic arrays, linked lists, stacks, circular queues, sets/maps, trees, heaps, tries, and graphs. Organized into **3 modules (8 focused single-topic Colab labs)** with matching theory notes below.

**License:** MIT (code) / CC BY 4.0 (text) · **Course Hub:** [All Courses](/courses/) · **Repo:** [choilab-jefferson/data-structures](https://github.com/choilab-jefferson/data-structures)

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter01_Arrays_and_Dynamic_Lists.ipynb" target="_blank" rel="noopener">Start First Lab in Colab</a>
  <a class="q-btn" href="#lecture-notes">Read Lecture Notes</a>
  <a class="q-btn" href="https://github.com/choilab-jefferson/data-structures" target="_blank" rel="noopener">GitHub Repo</a>
</div>

## Modules &amp; Colab Labs

<div class="mi-part">
  <div class="mi-part-eyebrow">Module 1</div>
  <h3 class="mi-part-title">Linear &amp; Associative Structures</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter01_Arrays_and_Dynamic_Lists.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 1 · 1</span>
      <span class="mi-chapter-title">Arrays &amp; Dynamic Lists</span>
      <span class="mi-chapter-hook">Contiguous memory, doubling resize, amortized $O(1)$</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter02_Linked_Lists.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 1 · 2</span>
      <span class="mi-chapter-title">Doubly Linked Lists</span>
      <span class="mi-chapter-hook">Prev/next pointers, $O(1)$ head/tail ops</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter03_Stacks_and_Queues.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 1 · 3</span>
      <span class="mi-chapter-title">Stacks &amp; Circular Queues</span>
      <span class="mi-chapter-hook">RPN postfix evaluator, modulo ring buffer</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter04_Sets_and_Maps.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 1 · 4</span>
      <span class="mi-chapter-title">Sets, Maps &amp; Frequency Tables</span>
      <span class="mi-chapter-hook"><code>Counter</code>, hash lookup, $O(n)$ Two-Sum</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>
<div class="mi-part">
  <div class="mi-part-eyebrow">Module 2</div>
  <h3 class="mi-part-title">Trees &amp; Priority Structures</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter05_Trees_and_Traversals.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 2 · 1</span>
      <span class="mi-chapter-title">Binary Trees &amp; Traversals</span>
      <span class="mi-chapter-hook">Pre/in/post-order DFS, level-order BFS, height</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter06_Heaps_and_Priority_Queues.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 2 · 2</span>
      <span class="mi-chapter-title">Binary Heaps &amp; Heapsort</span>
      <span class="mi-chapter-hook">Array-backed min-heap sift-up/down, heapsort</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>
<div class="mi-part">
  <div class="mi-part-eyebrow">Module 3</div>
  <h3 class="mi-part-title">Prefix Trees &amp; Graphs</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter07_Tries.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 3 · 1</span>
      <span class="mi-chapter-title">Tries (Prefix Trees)</span>
      <span class="mi-chapter-hook">$O(L)$ word search &amp; prefix autocomplete</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter08_Graph_Representations.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 3 · 2</span>
      <span class="mi-chapter-title">Graph Representations</span>
      <span class="mi-chapter-hook">Adjacency list vs. adjacency matrix</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

## Quick Reference: Time Complexity Summary

| Data Structure | Access | Search | Insert (front / end) | Space |
|---|---|---|---|---|
| Dynamic Array | $O(1)$ | $O(n)$ | $O(n)$ / $O(1)$ amort. | $O(n)$ |
| Doubly Linked List | $O(n)$ | $O(n)$ | $O(1)$ / $O(1)$ | $O(n)$ |
| Hash Table (`dict`/`set`) | - | $O(1)$ avg | $O(1)$ avg | $O(n)$ |
| Binary Min-Heap | $O(1)$ min | $O(n)$ | $O(\log n)$ | $O(n)$ |
| Trie (length $L$) | - | $O(L)$ | $O(L)$ | $O(\text{chars})$ |

## Lecture Notes

### Module 1: Linear &amp; Associative Structures

#### Arrays &amp; Dynamic Lists

Arrays give $O(1)$ random access. Doubling capacity on overflow spreads copy cost so `append` runs in $O(1)$ amortized time.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter01_Arrays_and_Dynamic_Lists.ipynb)

**Go deeper:** [Python Wiki: Time Complexity](https://wiki.python.org/moin/TimeComplexity) · [Open Data Structures (free textbook)](https://opendatastructures.org/)

#### Doubly Linked Lists

Storing both `head` and `tail` gives $O(1)$ insertion and deletion at either end without shifting, trading off cache locality and random indexing.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter02_Linked_Lists.ipynb)

**Go deeper:** [VisuAlgo: Linked Lists](https://visualgo.net/en/list) · [collections.deque](https://docs.python.org/3/library/collections.html#collections.deque)

#### Stacks &amp; Circular Queues

Stacks (LIFO) evaluate postfix expressions in one pass. Circular queues wrap `head`/`tail` with `(idx + 1) % cap` to reuse fixed buffer slots.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter03_Stacks_and_Queues.ipynb)

**Go deeper:** [Problem Solving with Algorithms and Data Structures using Python](https://runestone.academy/ns/books/published/pythonds3/index.html) · [queue module](https://docs.python.org/3/library/queue.html)

#### Sets, Maps &amp; Frequency Tables

Hash-backed `set`/`dict` provide average $O(1)$ lookup, turning quadratic searches like Two-Sum into single-pass $O(n)$ code.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter04_Sets_and_Maps.ipynb)

**Go deeper:** [VisuAlgo: Hash Tables](https://visualgo.net/en/hashtable) · [collections.Counter](https://docs.python.org/3/library/collections.html#collections.Counter)

### Module 2: Trees &amp; Priority Structures

#### Binary Trees &amp; Traversals

DFS covers pre-order, in-order, and post-order walks; BFS uses a FIFO queue for level-order. Balanced trees keep height $O(\log n)$.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter05_Trees_and_Traversals.ipynb)

**Go deeper:** [VisuAlgo: Binary Search Trees and AVL](https://visualgo.net/en/bst) · [OpenDSA (interactive textbooks)](https://opendsa-server.cs.vt.edu/)

#### Binary Heaps &amp; Heapsort

Flat-array indexing maps `parent = (i-1)//2`, `left = 2i+1`, `right = 2i+2`. Both `push` and `pop` take $O(\log n)$.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter06_Heaps_and_Priority_Queues.ipynb)

**Go deeper:** [VisuAlgo: Binary Heap](https://visualgo.net/en/heap) · [heapq module and theory](https://docs.python.org/3/library/heapq.html)

### Module 3: Prefix Trees &amp; Graphs

#### Tries (Prefix Trees)

Each edge represents one character, so lookup and prefix checks run in $O(L)$ time where $L$ is word length, independent of vocabulary size.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter07_Tries.ipynb)

**Go deeper:** [Princeton Algorithms: Tries](https://algs4.cs.princeton.edu/52trie/) · [CP-Algorithms: Aho–Corasick](https://cp-algorithms.com/string/aho_corasick.html)

#### Graph Representations

Adjacency lists take $O(V+E)$ space (best for sparse graphs); adjacency matrices take $O(V^2)$ space with $O(1)$ edge existence checks.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter08_Graph_Representations.ipynb)

**Go deeper:** [VisuAlgo: Graph Data Structures](https://visualgo.net/en/graphds) · [SciPy: Sparse Graph Routines](https://docs.scipy.org/doc/scipy/reference/sparse.csgraph.html)


## Further Study

- [Open Data Structures](https://opendatastructures.org/): free textbook with analysis and source code
- [OpenDSA](https://opendsa-server.cs.vt.edu/): interactive textbook with visualizations and exercises
- [VisuAlgo](https://visualgo.net/en): step-through animations of the structures above

## Running the Notebooks

All notebooks run directly in **Google Colab** with zero local setup. For local execution:

```bash
git clone https://github.com/choilab-jefferson/data-structures.git
cd data-structures
pip install -r requirements.txt
jupyter lab
```
