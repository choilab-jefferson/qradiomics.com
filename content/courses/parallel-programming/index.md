---
title: "Parallel & Distributed Programming"
date: "2026-12-24T12:00:00.000-05:00"
lastmod: "2026-12-24T15:15:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Python"
  - "Google Colab"
description: "Amdahl's Law, threads, locks, ThreadPoolExecutor, multiprocessing, asyncio, MapReduce & pipelines."
schema: "course"
---

**Parallel &amp; Distributed Programming** — Amdahl's Law, threads, locks, ThreadPoolExecutor, multiprocessing, asyncio, MapReduce & pipelines. Authored by **Wookjin Choi, Ph.D.** as a 100% original, copyright-clean open course *(historical curriculum reference: VSU CSCI 471, Fall 2021)*.

**License:** MIT (code) / CC BY 4.0 (text) · **Course Hub:** [All Courses](/courses/) · **Repo:** [choilab-jefferson/parallel-programming](https://github.com/choilab-jefferson/parallel-programming)

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter01_Concurrency_Foundations.ipynb" target="_blank" rel="noopener">Open Chapter 1 in Colab</a>
  <a class="q-btn" href="https://github.com/choilab-jefferson/parallel-programming" target="_blank" rel="noopener">GitHub Repo</a>
</div>

## Modules &amp; Colab Notebooks

<div class="mi-part">
  <div class="mi-part-eyebrow">Chapters 1–7</div>
  <h3 class="mi-part-title">Parallel &amp; Distributed Programming</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter01_Concurrency_Foundations.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 01</span>
      <span class="mi-chapter-title">Concurrency Foundations</span>
      <span class="mi-chapter-hook">Concurrency vs parallelism, GIL, Amdahl's Law</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter02_Threading_and_Synchronization.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 02</span>
      <span class="mi-chapter-title">Threading &amp; Locks</span>
      <span class="mi-chapter-hook">SafeCounter with Lock, producer–consumer Queue</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter03_Concurrent_IO_and_Futures.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 03</span>
      <span class="mi-chapter-title">Concurrent I/O &amp; Futures</span>
      <span class="mi-chapter-hook">ThreadPoolExecutor simulated I/O speedup</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter04_Multiprocessing_and_IPC.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 04</span>
      <span class="mi-chapter-title">Multiprocessing &amp; IPC</span>
      <span class="mi-chapter-hook">CPU-bound multiprocessing.Pool bypassing GIL</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter05_Async_Programming.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 05</span>
      <span class="mi-chapter-title">Async Programming</span>
      <span class="mi-chapter-hook">Coroutines, async/await, asyncio.gather</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter06_Distributed_Patterns_and_Deadlocks.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 06</span>
      <span class="mi-chapter-title">Deadlocks &amp; MapReduce</span>
      <span class="mi-chapter-hook">Lock ordering, Semaphore throttling, word count</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter07_Parallel_Merge_Sort_and_Pipeline.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 07</span>
      <span class="mi-chapter-title">Parallel Sort &amp; Pipelines</span>
      <span class="mi-chapter-hook">Parallel merge sort &amp; bounded 2-stage queue</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

## Syllabus Topic Map

| Chapter | Core Topics |
|---|---|
| Chapter 1 | Amdahl's Law &amp; workload types |
| Chapter 2 | Threads, mutexes, thread-safe queues |
| Chapter 3 | Futures, timeouts, concurrent I/O |
| Chapter 4 | Processes, parallel map, IPC |
| Chapter 5 | Cooperative event-loop concurrency |
| Chapter 6 | Deadlock prevention, MapReduce |
| Chapter 7 | Divide-and-conquer &amp; pipelines |

## Running the Notebooks

All notebooks run directly in **Google Colab** with zero local setup. For local execution:

```bash
git clone https://github.com/choilab-jefferson/parallel-programming.git
cd parallel-programming
pip install -r requirements.txt
jupyter lab
```

## Copyright Notice

All explanations, exercises, code cells, and plots are newly authored original works. No third-party textbook text, publisher figures, vendor lab manuals, or student records are redistributed.
