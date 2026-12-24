---
title: "Parallel & Distributed Programming"
date: "2026-12-24T12:00:00.000-05:00"
lastmod: "2026-12-24T12:00:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Parallel Computing"
  - "Python"
  - "Google Colab"
description: "Open, copyright-clean Parallel & Distributed Programming guide with 6 runnable Google Colab notebooks covering threads, locks, pools, multiprocessing, asyncio, and distributed patterns."
schema: "course"
---

**Parallel & Distributed Programming** explores concurrency vs. parallelism in Python: Amdahl's Law, threads and synchronization, concurrent I/O with pools, multi-core `multiprocessing`, and cooperative async programming with `asyncio` *(historical curriculum reference: VSU CSCI 471, Fall 2021)*.

**License:** MIT (code) / CC BY 4.0 (text) · **Course Hub:** [All Courses](/courses/) · **Repo:** [choilab-jefferson/parallel-programming](https://github.com/choilab-jefferson/parallel-programming)

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter01_Concurrency_Foundations.ipynb" target="_blank" rel="noopener">Open Chapter 1 in Colab</a>
  <a class="q-btn" href="https://github.com/choilab-jefferson/parallel-programming" target="_blank" rel="noopener">GitHub Repo</a>
</div>

## Modules &amp; Colab Notebooks

<div class="mi-part">
  <div class="mi-part-eyebrow">Chapters 1–6</div>
  <h3 class="mi-part-title">Concurrency, Processes, Async &amp; Distributed Patterns</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter01_Concurrency_Foundations.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 01</span>
      <span class="mi-chapter-title">Concurrency Foundations</span>
      <span class="mi-chapter-hook">Sequential vs concurrent vs parallel execution and Amdahl's Law plot</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter02_Threading_and_Synchronization.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 02</span>
      <span class="mi-chapter-title">Threading &amp; Locks</span>
      <span class="mi-chapter-hook">SafeCounter with Lock and producer-consumer queue coordination</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter03_Concurrent_IO_and_Futures.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 03</span>
      <span class="mi-chapter-title">Concurrent I/O &amp; Futures</span>
      <span class="mi-chapter-hook">ThreadPoolExecutor speedup benchmarks on simulated network requests</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter04_Multiprocessing_and_IPC.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 04</span>
      <span class="mi-chapter-title">Multiprocessing &amp; IPC</span>
      <span class="mi-chapter-hook">CPU-bound parallel mapping across worker processes bypassing the GIL</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter05_Async_Programming.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 05</span>
      <span class="mi-chapter-title">Async Programming</span>
      <span class="mi-chapter-hook">Coroutines, async/await, and cooperative multitasking with asyncio.gather</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter06_Distributed_Patterns_and_Deadlocks.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 06</span>
      <span class="mi-chapter-title">Distributed Patterns &amp; Deadlocks</span>
      <span class="mi-chapter-hook">Deadlock-free lock ordering, Semaphore throttling, and MapReduce word count</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

## Syllabus Topic Map

| Chapter | Modules | Core Topics |
|---|---|---|
| Chapter 1 | Mod. 0–2 | Sequential vs concurrent vs parallel execution, GIL, Amdahl's Law |
| Chapter 2 | Mod. 3 | `threading.Thread`, race conditions, `Lock`, producer–consumer `Queue` |
| Chapter 3 | Mod. 4 | Concurrent I/O, `ThreadPoolExecutor`, timeouts, futures |
| Chapter 4 | Mod. 5 | `multiprocessing.Pool`, interprocess communication, CPU-bound scaling |
| Chapter 5 | Mod. 6 | Coroutines, `async`/`await`, cooperative scheduling with `asyncio.gather` |
| Chapter 6 | Supplement | Deadlock prevention (lock ordering), `Semaphore`, MapReduce pattern |

## Running the Notebooks

All notebooks run directly in **Google Colab** with zero local setup. For local execution:

```bash
git clone https://github.com/choilab-jefferson/parallel-programming.git
cd parallel-programming
pip install -r requirements.txt
jupyter lab
```

## Copyright Notice

All scripts, explanations, and plots are newly authored original works. No copyrighted textbook PDFs or code excerpts are redistributed.
