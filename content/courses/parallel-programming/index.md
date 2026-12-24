---
title: "Parallel & Distributed Programming"
date: "2026-12-24T12:00:00.000-05:00"
lastmod: "2026-12-24T15:30:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Python"
  - "Google Colab"
description: "Amdahl's Law, threads, locks, multiprocessing, asyncio, deadlocks, MapReduce, and pipelines."
schema: "course"
math: true
---

**Parallel &amp; Distributed Programming** — Amdahl's Law, threads, locks, multiprocessing, asyncio, deadlocks, MapReduce, and pipelines. Organized into **3 modules (8 focused single-topic Colab labs)** with matching theory notes below *(historical curriculum reference: VSU CSCI 471 (Fall 2021))*.

**License:** MIT (code) / CC BY 4.0 (text) · **Course Hub:** [All Courses](/courses/) · **Repo:** [choilab-jefferson/parallel-programming](https://github.com/choilab-jefferson/parallel-programming)

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter01_Concurrency_Foundations.ipynb" target="_blank" rel="noopener">Start First Lab in Colab</a>
  <a class="q-btn" href="#lecture-notes">Read Lecture Notes</a>
  <a class="q-btn" href="https://github.com/choilab-jefferson/parallel-programming" target="_blank" rel="noopener">GitHub Repo</a>
</div>

## Modules &amp; Colab Labs

<div class="mi-part">
  <div class="mi-part-eyebrow">Module 1</div>
  <h3 class="mi-part-title">Concurrency &amp; Threads</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter01_Concurrency_Foundations.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 1 · 1</span>
      <span class="mi-chapter-title">Concurrency Foundations</span>
      <span class="mi-chapter-hook">Concurrency vs parallelism, GIL, Amdahl's Law</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter02_Threading_and_Synchronization.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 1 · 2</span>
      <span class="mi-chapter-title">Threading &amp; Locks</span>
      <span class="mi-chapter-hook">`SafeCounter`, `Lock`, thread-safe `Queue`</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter03_Concurrent_IO_and_Futures.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 1 · 3</span>
      <span class="mi-chapter-title">Concurrent I/O &amp; Futures</span>
      <span class="mi-chapter-hook">`ThreadPoolExecutor` speedup &amp; timeouts</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter06_Deadlocks_and_Semaphores.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 1 · 4</span>
      <span class="mi-chapter-title">Deadlocks &amp; Semaphores</span>
      <span class="mi-chapter-hook">Consistent lock ordering &amp; bounded throttling</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>
<div class="mi-part">
  <div class="mi-part-eyebrow">Module 2</div>
  <h3 class="mi-part-title">Processes &amp; Pipelines</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter04_Multiprocessing_and_IPC.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 2 · 1</span>
      <span class="mi-chapter-title">Multiprocessing &amp; IPC</span>
      <span class="mi-chapter-hook">CPU-bound `multiprocessing.Pool` bypassing GIL</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter08_Parallel_Merge_Sort_and_Pipeline.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 2 · 2</span>
      <span class="mi-chapter-title">Parallel Sort &amp; Pipelines</span>
      <span class="mi-chapter-hook">Chunked merge sort &amp; bounded 2-stage queue</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>
<div class="mi-part">
  <div class="mi-part-eyebrow">Module 3</div>
  <h3 class="mi-part-title">Async &amp; Distributed Patterns</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter05_Async_Programming.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 3 · 1</span>
      <span class="mi-chapter-title">Async Programming (`asyncio`)</span>
      <span class="mi-chapter-hook">Coroutines, `async`/`await`, `asyncio.gather`</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter07_MapReduce_Pattern.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 3 · 2</span>
      <span class="mi-chapter-title">MapReduce Pattern</span>
      <span class="mi-chapter-hook">Map → shuffle → reduce word count</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

## Quick Reference: Choosing a Concurrency Model in Python

| Model | Best For | Bypasses GIL? | Overhead |
|---|---|---|---|
| `threading` / `ThreadPoolExecutor` | Blocking I/O (HTTP, disk) | No (released on I/O) | Low |
| `asyncio` | Many lightweight network waits | No (1 thread) | Very low |
| `multiprocessing` | CPU-bound computation | **Yes** | Higher (spawn + pickle) |

## Lecture Notes

### Module 1: Concurrency &amp; Threads

#### Concurrency Foundations

Amdahl's Law states $S(N) = \frac{1}{(1-p) + p/N}$, so the serial fraction $1-p$ caps maximum speedup. Use threads/asyncio for I/O and processes for CPU.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter01_Concurrency_Foundations.ipynb)

#### Threading &amp; Locks

Wrap shared read-modify-write state in `with lock:` to stop race conditions. Use `queue.Queue` to coordinate producers and consumers safely.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter02_Threading_and_Synchronization.ipynb)

#### Concurrent I/O &amp; Futures

Blocking I/O releases CPython's GIL, letting worker threads overlap waits and scale near linearly with pool size.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter03_Concurrent_IO_and_Futures.ipynb)

#### Deadlocks &amp; Semaphores

Acquiring locks in a global order (`min(id) → max(id)`) eliminates circular-wait deadlocks. `Semaphore(k)` caps concurrent resource access.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter06_Deadlocks_and_Semaphores.ipynb)

### Module 2: Processes &amp; Pipelines

#### Multiprocessing &amp; IPC

Separate processes run Python bytecode truly in parallel across CPU cores. Keep workers in importable modules for macOS/Windows `spawn` safety.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter04_Multiprocessing_and_IPC.ipynb)

#### Parallel Sort &amp; Pipelines

Chunk sorting amortizes thread overhead; bounded queues (`maxsize`) apply backpressure so fast producers cannot exhaust memory.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter08_Parallel_Merge_Sort_and_Pipeline.ipynb)

### Module 3: Async &amp; Distributed Patterns

#### Async Programming (`asyncio`)

Single-threaded cooperative multitasking handles thousands of lightweight network waits. Avoid blocking calls inside coroutines.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter05_Async_Programming.ipynb)

#### MapReduce Pattern

Separating stateless `map` from grouped `reduce` makes batch analytics easy to distribute across threads, processes, or cluster nodes.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter07_MapReduce_Pattern.ipynb)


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
