---
title: "Discrete Structures"
date: "2026-12-24T12:00:00.000-05:00"
lastmod: "2026-12-24T15:15:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Python"
  - "Google Colab"
description: "Python basics, logic, proofs, sets, number theory, induction, regex, relations, FSMs & combinatorics."
schema: "course"
math: true
---

**Discrete Structures** — Python basics, logic, proofs, sets, number theory, induction, regex, relations, FSMs & combinatorics. Authored by **Wookjin Choi, Ph.D.** as a 100% original, copyright-clean open course *(historical curriculum reference: VSU CSCI 281, Spring 2020 &amp; Spring 2021)*.

**License:** MIT (code) / CC BY 4.0 (text) · **Course Hub:** [All Courses](/courses/) · **Repo:** [choilab-jefferson/discrete-structures](https://github.com/choilab-jefferson/discrete-structures)

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="https://colab.research.google.com/github/choilab-jefferson/discrete-structures/blob/main/Chapter01_Python_Basics.ipynb" target="_blank" rel="noopener">Open Chapter 1 in Colab</a>
  <a class="q-btn" href="https://github.com/choilab-jefferson/discrete-structures" target="_blank" rel="noopener">GitHub Repo</a>
</div>

## Modules &amp; Colab Notebooks

<div class="mi-part">
  <div class="mi-part-eyebrow">Chapters 1–7</div>
  <h3 class="mi-part-title">Discrete Structures</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/discrete-structures/blob/main/Chapter01_Python_Basics.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 01</span>
      <span class="mi-chapter-title">Python Basics</span>
      <span class="mi-chapter-hook">Types, arithmetic, comprehensions, dicts, even Fibonacci</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/discrete-structures/blob/main/Chapter02_Logic_and_Proofs.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 02</span>
      <span class="mi-chapter-title">Logic &amp; Proofs</span>
      <span class="mi-chapter-hook">Truth tables, De Morgan, Modus Ponens/Tollens, sympy</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/discrete-structures/blob/main/Chapter03_Sets_and_Number_Theory.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 03</span>
      <span class="mi-chapter-title">Sets &amp; Number Theory</span>
      <span class="mi-chapter-hook">Power sets, Euclidean GCD, Bézout, Sieve, tiny RSA</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/discrete-structures/blob/main/Chapter04_Induction_Recursion_Regex.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 04</span>
      <span class="mi-chapter-title">Induction, Recursion &amp; Regex</span>
      <span class="mi-chapter-hook">Identities, binary tree induction, Hanoi, Python re</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/discrete-structures/blob/main/Chapter05_Relations_and_Directed_Graphs.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 05</span>
      <span class="mi-chapter-title">Relations &amp; Directed Graphs</span>
      <span class="mi-chapter-hook">Relation checks, Warshall closure, NetworkX plots</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/discrete-structures/blob/main/Chapter06_Finite_State_Machines.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 06</span>
      <span class="mi-chapter-title">Finite State Machines</span>
      <span class="mi-chapter-hook">4-state parity DFA, custom runner, ending-in-01 DFA</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/discrete-structures/blob/main/Chapter07_Combinatorics_and_Probability.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 07</span>
      <span class="mi-chapter-title">Combinatorics &amp; Probability</span>
      <span class="mi-chapter-hook">nPr/nCr, Inclusion–Exclusion, Birthday Paradox curve</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

## Syllabus Topic Map

| Chapter | Core Topics |
|---|---|
| Chapter 1 | Python data types, control flow, functions |
| Chapter 2 | Propositional logic, inference, quantifiers |
| Chapter 3 | Set theory, modular arithmetic, primality |
| Chapter 4 | Weak/strong/structural induction, regex |
| Chapter 5 | Relations, digraphs, transitive closure |
| Chapter 6 | Deterministic finite state machines |
| Chapter 7 | Counting, Pigeonhole Principle, probability |


## Lecture Notes

Read the concise study notes for each chapter below, then open the matching **Colab notebook** to run and modify the code interactively.

### Chapter 1: Python Basics for Discrete Structures

- **Bridge from math to code:** Discrete structures objects map naturally onto Python built-ins — sequences as `list`/`tuple`, mathematical sets as `set`, mappings/functions as `dict`, and modular arithmetic as `%`.
- **Comprehensions as set-builder notation:** `[k for k in range(n) if k % 2 == 0]` mirrors mathematical notation $\{k \in \{0, \dots, n-1\} : 2 \mid k\}$.
- **Iterative sequence generation:** Updating `(a, b) = (b, a + b)` computes Fibonacci terms in $O(n)$ time and $O(1)$ space.

[Open Chapter 1 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/discrete-structures/blob/main/Chapter01_Python_Basics.ipynb)

### Chapter 2: Propositional Logic, Proofs & Predicate Calculus

- **Implication truth value:** $p \to q$ is equivalent to $\neg p \lor q$. It is `False` **only** when $p$ is `True` and $q$ is `False`. Its **contrapositive** ($\neg q \to \neg p$) is logically identical, whereas its converse ($q \to p$) is *not*.
- **De Morgan's Laws:** $\neg(p \land q) \equiv \neg p \lor \neg q$ and $\neg(p \lor q) \equiv \neg p \land \neg q$.
- **Rules of inference:** Modus Ponens ($(p \to q) \land p \vdash q$), Modus Tollens ($(p \to q) \land \neg q \vdash \neg p$), and Hypothetical Syllogism chain statements validly.
- **Quantifiers:** Universal ($\forall x, P(x)$) corresponds to `all(...)` (one counterexample disproves it); existential ($\exists x, P(x)$) corresponds to `any(...)` (one witness proves it).

[Open Chapter 2 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/discrete-structures/blob/main/Chapter02_Logic_and_Proofs.ipynb)

### Chapter 3: Set Theory & Number Theory

- **Set algebra & cardinality:** Union (`|`), intersection (`&`), difference (`-`), symmetric difference (`^`). A set of size $n$ has power set $|\mathcal{P}(S)| = 2^n$.
- **Euclidean Algorithm & Bézout's Identity:** Repeatedly replacing $(a, b) \leftarrow (b, a \bmod b)$ finds $\gcd(a, b)$ in $O(\log(\min(a,b)))$ steps. The extended algorithm finds integers $x, y$ with $ax + by = \gcd(a, b)$, yielding modular inverses when $\gcd(a, m) = 1$.
- **Primality & Sieve of Eratosthenes:** Checking divisors up to $\sqrt{n}$ tests one number; the sieve finds all primes $\le N$ in $O(N \log \log N)$ time.
- **Why it matters:** Fast modular exponentiation (`base^exp mod n`) plus hard integer factorization underpin RSA public-key cryptography.

[Open Chapter 3 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/discrete-structures/blob/main/Chapter03_Sets_and_Number_Theory.ipynb)

### Chapter 4: Induction, Recursion, Structural Induction & Regex

- **Weak vs. strong induction:** Weak induction assumes $P(k)$ to prove $P(k+1)$; strong induction assumes *all* $P(b), \dots, P(k)$ (essential for coin/stamp decompositions and recursive definitions).
- **Structural induction on trees:** Prove a property for the base shape (leaf / empty tree) and show that combining subtrees preserves it — e.g., every full binary tree satisfies $L = I + 1$.
- **Tower of Hanoi recurrence:** $T(n) = 2T(n-1) + 1$ with $T(1)=1$ solves to $2^n - 1$ moves.
- **Regular expressions:** Describe regular languages with character classes (`[a-e]`, `\d`, `\w`), alternation (`|`), and quantifiers (`*`, `+`, `?`). Prefer raw strings `r"..."` in Python.

[Open Chapter 4 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/discrete-structures/blob/main/Chapter04_Induction_Recursion_Regex.ipynb)

### Chapter 5: Relations & Directed Graphs

- **Binary relations:** A relation $R \subseteq A \times A$ maps directly to a boolean adjacency matrix $M$ or a directed graph $G = (A, R)$.
- **Key properties:**
  - *Reflexive:* diagonal is all `1`s ($\forall a, (a,a) \in R$).
  - *Symmetric:* $M = M^T$.
  - *Antisymmetric:* never both $(a,b)$ and $(b,a)$ for $a \ne b$.
  - *Transitive:* whenever $(a,b)$ and $(b,c)$ exist, $(a,c)$ also exists.
- **Warshall's algorithm:** Computes the transitive closure $R^+$ in $O(n^3)$ by checking whether any path passes through intermediate node $k$. Setting the diagonal to `1` yields the reflexive–transitive closure $R^*$.

[Open Chapter 5 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/discrete-structures/blob/main/Chapter05_Relations_and_Directed_Graphs.ipynb)

### Chapter 6: Finite State Machines (DFA)

- **Formal 5-tuple:** A deterministic finite automaton (DFA) is $(Q, \Sigma, \delta, q_0, F)$ — finite states $Q$, alphabet $\Sigma$, transition function $\delta: Q \times \Sigma \to Q$, start state $q_0$, and accepting states $F$.
- **Key property:** Every state has **exactly one** outgoing transition per input symbol, so processing a string of length $n$ takes strictly $O(n)$ time and $O(1)$ memory.
- **Design recipe:** Make each state represent the *minimal summary* of what has been seen so far (e.g., parity of 0s and 1s, or the longest suffix matching `"01"`).

[Open Chapter 6 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/discrete-structures/blob/main/Chapter06_Finite_State_Machines.ipynb)

### Chapter 7: Combinatorics, Pigeonhole Principle & Probability

- **Order matters vs. doesn't:** Permutations $P(n, k) = \frac{n!}{(n-k)!}$ count ordered arrangements; combinations $\binom{n}{k} = \frac{n!}{k!(n-k)!}$ count unordered subsets.
- **Inclusion–Exclusion:** $|A \cup B| = |A| + |B| - |A \cap B|$ prevents double counting overlapping categories.
- **Pigeonhole Principle:** Placing $n+1$ items into $n$ boxes guarantees at least one box holds $\ge 2$ items.
- **Birthday Paradox:** Because pairs grow quadratically ($\binom{k}{2}$), just $k = 23$ people exceed a 50% collision probability across 365 days.

[Open Chapter 7 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/discrete-structures/blob/main/Chapter07_Combinatorics_and_Probability.ipynb)

## Running the Notebooks

All notebooks run directly in **Google Colab** with zero local setup. For local execution:

```bash
git clone https://github.com/choilab-jefferson/discrete-structures.git
cd discrete-structures
pip install -r requirements.txt
jupyter lab
```

## Copyright Notice

All explanations, exercises, code cells, and plots are newly authored original works. No third-party textbook text, publisher figures, vendor lab manuals, or student records are redistributed.
