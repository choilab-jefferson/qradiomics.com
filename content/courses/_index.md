---
title: "Open Computer Science Courses"
date: "2026-12-24T12:00:00.000-05:00"
lastmod: "2026-12-24T15:15:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Python"
  - "Google Colab"
description: "8 open, copyright-clean Computer Science courses (56 runnable Google Colab notebooks) from CHOI Lab: Programming, Discrete Structures, Data Structures, Algorithms, Networks, Parallel Programming, ML, and Deep Learning."
schema: "course"
---

This portal collects **8 open, copyright-clean Computer Science courses (56 runnable Google Colab notebooks)** authored by **Wookjin Choi, Ph.D.** Every course is organized as its own standalone repository inside the **[`choilab-jefferson/courses`](https://github.com/choilab-jefferson/courses)** meta-repository, following the same notebook-first philosophy as **[medimage](/medimage/)**.

> **Copyright &amp; Open License Notice:** All text, Python code, exercises, simulations, and generated figures are **newly authored original works** prepared for open public release. No third-party textbook text, publisher slide figures, vendor lab manuals, student records, or institutional credentials are redistributed.  
> **Code:** MIT License · **Course text:** CC BY 4.0 · **Meta Repo:** [choilab-jefferson/courses](https://github.com/choilab-jefferson/courses)

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="/courses/programming/">Start with Programming</a>
  <a class="q-btn" href="https://github.com/choilab-jefferson/courses" target="_blank" rel="noopener">GitHub Meta Repo</a>
  <a class="q-btn" href="/medimage/">See medimage Course</a>
</div>

## Courses

<div class="mi-part">
  <div class="mi-part-eyebrow">Foundations</div>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="/courses/programming/">
      <span class="mi-chapter-num">COURSE 01</span>
      <span class="mi-chapter-title">Introduction to Programming</span>
      <span class="mi-chapter-hook">Variables, conditionals, loops, functions, collections, file I/O, OOP &amp; plotting (7 notebooks · ref. VSU CSCI 150)</span>
      <span class="mi-chapter-cta">View Course</span>
    </a>
    <a class="mi-chapter" href="/courses/discrete-structures/">
      <span class="mi-chapter-num">COURSE 02</span>
      <span class="mi-chapter-title">Discrete Structures</span>
      <span class="mi-chapter-hook">Logic, proofs, sets, number theory, induction, regex, relations, FSMs &amp; combinatorics (7 notebooks · ref. VSU CSCI 281)</span>
      <span class="mi-chapter-cta">View Course</span>
    </a>
  </div>
</div>
<div class="mi-part">
  <div class="mi-part-eyebrow">Core CS</div>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="/courses/data-structures/">
      <span class="mi-chapter-num">COURSE 03</span>
      <span class="mi-chapter-title">Data Structures</span>
      <span class="mi-chapter-hook">Dynamic arrays, linked lists, stacks/queues, sets/maps, trees, heaps &amp; tries (7 notebooks · ref. VSU CSCI 287)</span>
      <span class="mi-chapter-cta">View Course</span>
    </a>
    <a class="mi-chapter" href="/courses/algorithms/">
      <span class="mi-chapter-num">COURSE 04</span>
      <span class="mi-chapter-title">Algorithms &amp; Advanced Data Structures</span>
      <span class="mi-chapter-hook">Generics, Big-O, sorting, hashing, BSTs, heaps, graphs, MST, greedy &amp; P vs NP (7 notebooks · ref. VSU CSCI 392/592)</span>
      <span class="mi-chapter-cta">View Course</span>
    </a>
  </div>
</div>
<div class="mi-part">
  <div class="mi-part-eyebrow">Systems</div>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="/courses/computer-networks/">
      <span class="mi-chapter-num">COURSE 05</span>
      <span class="mi-chapter-title">Computer Networks</span>
      <span class="mi-chapter-hook">OSI/TCP-IP, IPv4 subnetting, TCP/UDP, loopback sockets, routing, HTTP/DNS &amp; AIMD (7 notebooks · ref. VSU CSCI 445/545)</span>
      <span class="mi-chapter-cta">View Course</span>
    </a>
    <a class="mi-chapter" href="/courses/parallel-programming/">
      <span class="mi-chapter-num">COURSE 06</span>
      <span class="mi-chapter-title">Parallel &amp; Distributed Programming</span>
      <span class="mi-chapter-hook">Amdahl's Law, threads, locks, multiprocessing, asyncio, MapReduce &amp; pipelines (7 notebooks · ref. VSU CSCI 471)</span>
      <span class="mi-chapter-cta">View Course</span>
    </a>
  </div>
</div>
<div class="mi-part">
  <div class="mi-part-eyebrow">AI &amp; ML</div>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="/courses/machine-learning/">
      <span class="mi-chapter-num">COURSE 07</span>
      <span class="mi-chapter-title">Introduction to Machine Learning</span>
      <span class="mi-chapter-hook">scikit-learn, regression, CV, ROC-AUC, clustering, image features &amp; ensembles (7 notebooks · ref. VSU CSCI 643)</span>
      <span class="mi-chapter-cta">View Course</span>
    </a>
    <a class="mi-chapter" href="/courses/deep-learning/">
      <span class="mi-chapter-num">COURSE 08</span>
      <span class="mi-chapter-title">Introduction to Deep Learning</span>
      <span class="mi-chapter-hook">PyTorch tensors, autograd, GD, MLPs, CNNs, transfer learning &amp; regularization (7 notebooks · ref. VSU CSCI 640)</span>
      <span class="mi-chapter-cta">View Course</span>
    </a>
  </div>
</div>

## How These Courses Connect to the Qualia Ecosystem

These fundamentals are not isolated textbook exercises — they are the exact building blocks behind our lab's open-source research and agentic systems:

| Course(s) | Where It Shows Up in the Ecosystem |
|---|---|
| **Programming &amp; Data Structures** | [`qradiomics`](/qradiomics/) CLI (`qr`), structured DICOM/CSV parsing, clean modular APIs |
| **Discrete Structures** | Workflow state machines (FSM), formal invariants, regex/log parsing |
| **Algorithms** | DAG-based orchestration, dependency traversal, scalable feature pipelines |
| **Computer Networks** | Remote Colab/HPC tunnel dispatch, loopback/API messaging |
| **Parallel &amp; Distributed Programming** | [`nexus-lite`](/nexus-lite/) file bus &amp; locking, [`loom`](/loom/) background jobs, multiprocessing |
| **Machine Learning** | Leak-free `Pipeline`, cross-validation, and ROC-AUC in [`qradiomics`](/qradiomics/) survival/ML analysis |
| **Deep Learning** | PyTorch tensors, CNNs, transfer learning, and reproducible checkpoints in [`medimage`](/medimage/) &amp; imaging AI |

## Curriculum Reference

| Course | Historical VSU Reference | Status |
|---|---|---|
| [Introduction to Programming](/courses/programming/) | CSCI 150 (Fall 2020) | Published — 7 Colab notebooks |
| [Discrete Structures](/courses/discrete-structures/) | CSCI 281 (Spring 2020, Spring 2021) | Published — 7 Colab notebooks |
| [Data Structures](/courses/data-structures/) | CSCI 287 (Fall 2019, Fall 2020) | Published — 7 Colab notebooks |
| [Algorithms &amp; Advanced Data Structures](/courses/algorithms/) | CSCI 392 / 592 (Fall 2019, Spring 2020, Spring 2021) | Published — 7 Colab notebooks |
| [Computer Networks](/courses/computer-networks/) | CSCI 445 / 545 (Fall 2020) | Published — 7 Colab notebooks |
| [Parallel &amp; Distributed Programming](/courses/parallel-programming/) | CSCI 471 (Fall 2021) | Published — 7 Colab notebooks |
| [Introduction to Machine Learning](/courses/machine-learning/) | CSCI 643 (Spring 2021) | Published — 7 Colab notebooks |
| [Introduction to Deep Learning](/courses/deep-learning/) | CSCI 640 (Fall 2021) | Published — 7 Colab notebooks |

---

*Wookjin Choi, Ph.D.* · [Director Profile](/profile/) · [CHOI Lab](/about/) · MIT (code) / CC BY 4.0 (text)
