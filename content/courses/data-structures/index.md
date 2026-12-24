---
title: "Data Structures"
date: "2026-12-24T12:00:00.000-05:00"
lastmod: "2026-12-24T15:15:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Python"
  - "Google Colab"
description: "Dynamic arrays, doubly linked lists, stacks, circular queues, sets/maps, trees, heaps & tries."
schema: "course"
math: true
---

**Data Structures** — Dynamic arrays, doubly linked lists, stacks, circular queues, sets/maps, trees, heaps & tries. Authored by **Wookjin Choi, Ph.D.** as a 100% original, copyright-clean open course *(historical curriculum reference: VSU CSCI 287, Fall 2019 &amp; Fall 2020)*.

**License:** MIT (code) / CC BY 4.0 (text) · **Course Hub:** [All Courses](/courses/) · **Repo:** [choilab-jefferson/data-structures](https://github.com/choilab-jefferson/data-structures)

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter01_Arrays_and_Dynamic_Lists.ipynb" target="_blank" rel="noopener">Open Chapter 1 in Colab</a>
  <a class="q-btn" href="https://github.com/choilab-jefferson/data-structures" target="_blank" rel="noopener">GitHub Repo</a>
</div>

## Modules &amp; Colab Notebooks

<div class="mi-part">
  <div class="mi-part-eyebrow">Chapters 1–7</div>
  <h3 class="mi-part-title">Data Structures</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter01_Arrays_and_Dynamic_Lists.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 01</span>
      <span class="mi-chapter-title">Arrays &amp; Dynamic Lists</span>
      <span class="mi-chapter-hook">Resizing strategy, amortized O(1) append</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter02_Linked_Lists.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 02</span>
      <span class="mi-chapter-title">Doubly Linked Lists</span>
      <span class="mi-chapter-hook">Prev/next pointers, O(1) head/tail ops</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter03_Stacks_and_Queues.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 03</span>
      <span class="mi-chapter-title">Stacks &amp; Circular Queues</span>
      <span class="mi-chapter-hook">RPN postfix evaluator, modulo ring buffer</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter04_Sets_and_Maps.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 04</span>
      <span class="mi-chapter-title">Sets, Maps &amp; Frequency Tables</span>
      <span class="mi-chapter-hook">Counter top-k words, O(n) Two-Sum hash map</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter05_Trees_and_Traversals.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 05</span>
      <span class="mi-chapter-title">Binary Trees &amp; Traversals</span>
      <span class="mi-chapter-hook">Pre/in/post-order DFS, level-order BFS, height</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter06_Heaps_and_Priority_Queues.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 06</span>
      <span class="mi-chapter-title">Binary Heaps &amp; Heapsort</span>
      <span class="mi-chapter-hook">Array-backed min-heap sift-up/down from scratch</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter07_Tries_and_Graphs_Intro.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 07</span>
      <span class="mi-chapter-title">Tries &amp; Graph Intro</span>
      <span class="mi-chapter-hook">Prefix tree autocomplete, adj. list vs. matrix</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

## Syllabus Topic Map

| Chapter | Core Topics |
|---|---|
| Chapter 1 | Dynamic array doubling &amp; amortized cost |
| Chapter 2 | Doubly linked list traversal &amp; edits |
| Chapter 3 | Stack expression eval, circular queue |
| Chapter 4 | Hash-backed sets/maps, frequency tables |
| Chapter 5 | Recursive &amp; iterative tree traversals |
| Chapter 6 | Min-heap implementation &amp; heapsort |
| Chapter 7 | Tries and graph representations |


## Lecture Notes

Read the concise study notes for each chapter below, then open the matching **Colab notebook** to run and modify the code interactively.

### Chapter 1: Arrays & Dynamic Lists

- **Contiguous layout:** Arrays store elements side by side in memory, giving $O(1)$ random access by index (`base + i * elem_size`).
- **Amortized resizing:** Static arrays cannot grow. A dynamic array doubles capacity whenever full; although a single resize copies $n$ items ($O(n)$), doubling spreads copy cost so `append` is **$O(1)$ amortized**.
- **Tradeoff:** Inserting or deleting at the front/middle shifts subsequent elements in $O(n)$ time.

[Open Chapter 1 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter01_Arrays_and_Dynamic_Lists.ipynb)

### Chapter 2: Doubly Linked Lists

- **Pointer structure:** Each node stores `val`, `prev`, and `next`. Maintaining both `head` and `tail` gives $O(1)$ insertion and deletion at **both** ends without shifting elements.
- **Tradeoff vs. arrays:** No random indexing ($O(n)$ lookup) and extra pointer memory per node, plus lower CPU cache locality.
- **Common pitfall:** Forgetting to update `head`/`tail` when the list transitions between size 0 and 1.

[Open Chapter 2 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter02_Linked_Lists.ipynb)

### Chapter 3: Stacks & Circular Queues

- **Stack (LIFO):** Push and pop happen at the same end (`O(1)`). Powers undo histories, function call stacks, bracket matching, and **Reverse Polish Notation (postfix)** evaluation.
- **Circular Queue (FIFO):** Wrapping `head` and `tail` with `(idx + 1) % capacity` reuses freed array slots without shifting — ideal for bounded producer–consumer buffers and scheduling.

[Open Chapter 3 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter03_Stacks_and_Queues.ipynb)

### Chapter 4: Sets, Maps & Frequency Tables

- **Hash-backed lookup:** Python `set` and `dict` deliver average $O(1)$ membership test, insertion, and lookup.
- **Frequency counting:** `collections.Counter` turns counting tasks into one line with `.most_common(k)`.
- **Classic pattern:** Trading $O(n)$ space in a dictionary turns quadratic $O(n^2)$ pair searches (like **Two-Sum**) into single-pass $O(n)$ algorithms.

[Open Chapter 4 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter04_Sets_and_Maps.ipynb)

### Chapter 5: Binary Trees & Traversals

- **DFS traversals:** *Pre-order* (Root–Left–Right, useful for copying/serializing), *In-order* (Left–Root–Right, yields sorted output on BSTs), *Post-order* (Left–Right–Root, useful for deleting/bottom-up aggregation).
- **BFS traversal:** *Level-order* uses a FIFO queue to visit nodes depth by depth.
- **Height:** Distance from root to deepest leaf; balanced trees keep height $O(\log n)$, while skewed trees degenerate to $O(n)$.

[Open Chapter 5 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter05_Trees_and_Traversals.ipynb)

### Chapter 6: Binary Heaps & Heapsort

- **Heap property:** In a **min-heap**, every parent is $\le$ both children, so the minimum element is always at index `0`.
- **Flat-array indexing:** Because heaps are *complete* binary trees, no pointers are needed: `parent = (i-1)//2`, `left = 2i+1`, `right = 2i+2`.
- **Complexity:** `push` (sift-up) and `pop` (sift-down) take $O(\log n)$; draining $n$ items yields $O(n \log n)$ **heapsort**.

[Open Chapter 6 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter06_Heaps_and_Priority_Queues.ipynb)

### Chapter 7: Tries & Graph Representations

- **Trie (prefix tree):** Each edge represents a character; inserting, searching, and prefix matching take $O(L)$ where $L$ is word length — independent of dictionary size.
- **Adjacency list vs. matrix:** Use an **adjacency list** ($O(V + E)$ space) for sparse real-world graphs; use an **adjacency matrix** ($O(V^2)$ space) when graphs are dense or you need $O(1)$ edge existence checks.

[Open Chapter 7 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/data-structures/blob/main/Chapter07_Tries_and_Graphs_Intro.ipynb)

## Running the Notebooks

All notebooks run directly in **Google Colab** with zero local setup. For local execution:

```bash
git clone https://github.com/choilab-jefferson/data-structures.git
cd data-structures
pip install -r requirements.txt
jupyter lab
```

## Copyright Notice

All explanations, exercises, code cells, and plots are newly authored original works. No third-party textbook text, publisher figures, vendor lab manuals, or student records are redistributed.
