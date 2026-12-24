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
math: true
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


## Lecture Notes

Read the concise study notes for each chapter below, then open the matching **Colab notebook** to run and modify the code interactively.

### Chapter 1: Concurrency vs. Parallelism Foundations

- **Key distinction:** *Concurrency* is structuring a program to manage multiple overlapping tasks (e.g., I/O waiting); *parallelism* is physically executing multiple computations at the same instant across CPU cores.
- **Amdahl's Law:** $S(N) = \frac{1}{(1-p) + p/N}$. Even with infinite cores, the serial fraction $1 - p$ strictly caps speedup (e.g., $p = 0.90$ caps speedup at $10\times$).
- **Python GIL:** CPython's Global Interpreter Lock allows only one thread to run Python bytecode at a time — use **threads/asyncio for I/O-bound** work and **multiprocessing for CPU-bound** work.

[Open Chapter 1 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter01_Concurrency_Foundations.ipynb)

### Chapter 2: Threading, Race Conditions & Synchronization

- **Race condition:** Non-atomic read–modify–write operations (`counter += 1`) interleave across threads and silently lose updates.
- **Mutex (`threading.Lock`):** Wrapping critical sections in `with self._lock:` guarantees mutual exclusion so only one thread modifies shared state at a time.
- **Producer–consumer queues:** `queue.Queue` is internally thread-safe and coordinates producers and consumers cleanly without busy-waiting.

[Open Chapter 2 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter02_Threading_and_Synchronization.ipynb)

### Chapter 3: Concurrent I/O with ThreadPoolExecutor

- **Why threads win for I/O:** Python releases the GIL during blocking I/O (network, disk, `sleep`), so 4 worker threads overlap wait times and approach $4\times$ throughput.
- **Structured futures:** `ThreadPoolExecutor` handles thread lifecycle, bounded worker counts, timeouts (`f.result(timeout=...)`), and exception propagation automatically.

[Open Chapter 3 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter03_Concurrent_IO_and_Futures.ipynb)

### Chapter 4: Multiprocessing & IPC

- **True CPU parallelism:** Each process has its own Python interpreter and memory space, completely bypassing the GIL.
- **Process overhead:** Spawning processes and pickling arguments cost time — multiprocessing pays off only when each task is substantial (CPU-heavy).
- **Portability note:** On Linux/Colab the default start method is `fork`; on macOS/Windows it is `spawn`, so worker functions should live in an importable module (or top level under `if __name__ == "__main__":`).

[Open Chapter 4 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter04_Multiprocessing_and_IPC.ipynb)

### Chapter 5: Asynchronous Programming with asyncio

- **Cooperative multitasking:** `async def` coroutines run on a **single-threaded event loop** and voluntarily yield control at every `await`.
- **When to choose `asyncio`:** Ideal for thousands of lightweight concurrent network connections with minimal memory overhead and no shared-memory thread races.
- **Common pitfall:** Calling blocking code (`time.sleep`, heavy CPU loops) inside a coroutine freezes the entire event loop.

[Open Chapter 5 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter05_Async_Programming.ipynb)

### Chapter 6: Deadlock Prevention, Semaphore & MapReduce

- **Deadlock prevention:** If Thread A locks `X` then `Y` while Thread B locks `Y` then `X`, both hang forever. Acquiring locks in a **global consistent order** (`min(id) → max(id)`) eliminates circular wait.
- **Bounded concurrency (`Semaphore`):** Caps simultaneous access to a scarce resource (e.g., database connections or API rate limits).
- **MapReduce:** Decomposes batch analytics into parallel **map** (emit `(key, val)`), **shuffle** (group by key), and **reduce** (aggregate per key) stages.

[Open Chapter 6 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter06_Distributed_Patterns_and_Deadlocks.ipynb)

### Chapter 7: Parallel Divide-and-Conquer & Pipelines

- **Chunking tradeoff:** Splitting arrays into $k$ chunks matching core count amortizes scheduling overhead before merging sorted subarrays hierarchically.
- **Bounded pipelines:** Connecting stages with `queue.Queue(maxsize=N)` enforces **backpressure** so fast producers never exhaust memory when downstream workers are slower.

[Open Chapter 7 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/parallel-programming/blob/main/Chapter07_Parallel_Merge_Sort_and_Pipeline.ipynb)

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
