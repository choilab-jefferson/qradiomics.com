---
title: "Discrete Structures"
date: "2026-12-24T12:00:00.000-05:00"
lastmod: "2026-12-24T12:00:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Discrete Structures"
  - "Python"
  - "Google Colab"
description: "Open, copyright-clean Discrete Structures web guide and 6 runnable Google Colab notebooks covering logic, proofs, sets, number theory, induction, regex, relations, and FSMs."
schema: "course"
---

**Discrete Structures** introduces the mathematical foundations of computer science paired directly with executable Python experiments. Authored by **Wookjin Choi, Ph.D.** as a 100% original, copyright-clean open course *(historical curriculum reference: VSU CSCI 281, Spring 2020 &amp; Spring 2021)*.

**License:** MIT (code) / CC BY 4.0 (text) · **Course Hub:** [All Courses](/courses/) · **Repo:** [choilab-jefferson/discrete-structures](https://github.com/choilab-jefferson/discrete-structures)

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="https://colab.research.google.com/github/choilab-jefferson/discrete-structures/blob/main/Chapter01_Python_Basics.ipynb" target="_blank" rel="noopener">Open Chapter 1 in Colab</a>
  <a class="q-btn" href="https://github.com/choilab-jefferson/discrete-structures" target="_blank" rel="noopener">GitHub Repo</a>
</div>

## Modules &amp; Colab Notebooks

<div class="mi-part">
  <div class="mi-part-eyebrow">Modules 1–3</div>
  <h3 class="mi-part-title">Foundations, Logic &amp; Number Theory</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/discrete-structures/blob/main/Chapter01_Python_Basics.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 01</span>
      <span class="mi-chapter-title">Python Basics</span>
      <span class="mi-chapter-hook">Types, arithmetic, comprehensions, dicts, and even Fibonacci sequences</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/discrete-structures/blob/main/Chapter02_Logic_and_Proofs.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 02</span>
      <span class="mi-chapter-title">Logic &amp; Proofs</span>
      <span class="mi-chapter-hook">Truth tables, De Morgan's laws, Modus Ponens/Tollens, quantifiers &amp; sympy</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/discrete-structures/blob/main/Chapter03_Sets_and_Number_Theory.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 03</span>
      <span class="mi-chapter-title">Sets &amp; Number Theory</span>
      <span class="mi-chapter-hook">Power sets, Euclidean GCD, Bézout's identity, Sieve of Eratosthenes &amp; RSA demo</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

<div class="mi-part">
  <div class="mi-part-eyebrow">Modules 4–6</div>
  <h3 class="mi-part-title">Induction, Relations &amp; Automata</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/discrete-structures/blob/main/Chapter04_Induction_Recursion_Regex.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 04</span>
      <span class="mi-chapter-title">Induction, Recursion &amp; Regex</span>
      <span class="mi-chapter-hook">Sum identities, strong induction, Tower of Hanoi &amp; Python regular expressions</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/discrete-structures/blob/main/Chapter05_Relations_and_Directed_Graphs.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 05</span>
      <span class="mi-chapter-title">Relations &amp; Directed Graphs</span>
      <span class="mi-chapter-hook">Reflexive/symmetric/transitive checks, Warshall's algorithm &amp; NetworkX plots</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/discrete-structures/blob/main/Chapter06_Finite_State_Machines.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 06</span>
      <span class="mi-chapter-title">Finite State Machines</span>
      <span class="mi-chapter-hook">4-state parity DFA, custom Python state runner &amp; optional transitions check</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

## Syllabus Topic Map

| Chapter | Lectures | Core Topics |
|---|---|---|
| Chapter 1 | L2–L3 | Python data types, control flow, comprehensions, functions |
| Chapter 2 | L4–L8 | Propositional logic, equivalence, inference rules, predicate calculus, proofs |
| Chapter 3 | L8–L12 | Set theory, divisibility, modular arithmetic, GCD, primality |
| Chapter 4 | L13–L18 | Weak/strong induction, recursion, structural induction, regular expressions |
| Chapter 5 | L19–L21 | Binary relations, directed graphs, reflexive &amp; transitive closure |
| Chapter 6 | L22 | Deterministic finite state machines (FSM / DFA) |

## Running the Notebooks

All notebooks run directly in **Google Colab** with zero local setup. For local execution:

```bash
git clone https://github.com/choilab-jefferson/discrete-structures.git
cd discrete-structures
pip install -r requirements.txt
jupyter lab
```

## Copyright Notice

All explanations, exercises, code cells, and diagrams are newly authored open-education materials. Classic discrete math topics follow standard CS curricula; no textbook text or publisher figures are included.
