---
title: "Why We Open-Sourced 8 Computer Science Courses for the AI Era"
date: "2026-12-24T15:30:00.000-05:00"
lastmod: "2026-12-24T15:30:00.000-05:00"
categories:
  - "news"
  - "open-source"
tags:
  - "Education"
  - "Python"
  - "Google Colab"
  - "Machine Learning"
  - "Deep Learning"
description: "CHOI Lab releases 8 copyright-clean open CS courses (56 web lecture notes and 56 interactive Google Colab notebooks with fill-in-the-blank exercises) connected directly to the qradiomics ecosystem."
---

When AI can generate working code in seconds, computer science fundamentals do not become obsolete — they become the **lens for designing systems, spotting subtle bugs, and verifying results**.

Today we are opening **[Open Computer Science Courses](/courses/)**, a collection of **8 standalone, copyright-clean courses (56 web lecture notes + 56 runnable Google Colab notebooks)** adapted from the CS curriculum taught by [Wookjin Choi, Ph.D.](/profile/) at Virginia State University (2019–2021) and newly authored from scratch for public release.

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="/courses/">Browse All 8 Courses</a>
  <a class="q-btn" href="https://github.com/choilab-jefferson/courses" target="_blank" rel="noopener">GitHub Meta Repo</a>
</div>

## Two Halves Working Together: Theory + Active Practice

Rather than dumping complete code blocks that learners simply run once and forget, every chapter pairs two linked layers:

- **Web Lecture Notes** on [`qradiomics.com/courses/`](/courses/): concise concepts, formulas, tradeoffs, and common pitfalls outside Colab.
- **Interactive Colab Labs** in [`choilab-jefferson/courses`](https://github.com/choilab-jefferson/courses): runnable Python examples ending with a **Run-All-safe fill-in-the-blank (`# TODO`) exercise**, an **`assert` self-check**, and a **collapsible `<details>` solution**, plus a direct backlink to the matching lecture note.

## The 8 Courses

| Course | Chapters | Historical Reference |
|---|---|---|
| [Introduction to Programming](/courses/programming/) | 7 | VSU CSCI 150 (Fall 2020) |
| [Discrete Structures](/courses/discrete-structures/) | 7 | VSU CSCI 281 (Spring 2020, 2021) |
| [Data Structures](/courses/data-structures/) | 7 | VSU CSCI 287 (Fall 2019, 2020) |
| [Algorithms &amp; Advanced Data Structures](/courses/algorithms/) | 7 | VSU CSCI 392/592 (Fall 2019, Spring 2020, 2021) |
| [Computer Networks](/courses/computer-networks/) | 7 | VSU CSCI 445/545 (Fall 2020) |
| [Parallel &amp; Distributed Programming](/courses/parallel-programming/) | 7 | VSU CSCI 471 (Fall 2021) |
| [Introduction to Machine Learning](/courses/machine-learning/) | 7 | VSU CSCI 643 (Spring 2021) |
| [Introduction to Deep Learning](/courses/deep-learning/) | 7 | VSU CSCI 640 (Fall 2021) |

## Connected to the Qualia Ecosystem

These courses form the conceptual foundation for our lab's open-source tools — from leak-free ML pipelines and reproducible radiomics in **[`qradiomics`](/qradiomics/)**, to hands-on imaging notebooks in **[`medimage`](/medimage/)**, to concurrency, locking, and orchestration inside **[`nexus-lite`](/nexus-lite/)** and **[`loom`](/loom/)**.

All materials are **100% original** (no third-party textbook text, publisher figures, vendor labs, or student records) and released under **MIT** (code) and **CC BY 4.0** (narrative).
