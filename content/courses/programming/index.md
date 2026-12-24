---
title: "Introduction to Programming"
date: "2026-12-24T12:00:00.000-05:00"
lastmod: "2026-12-24T15:15:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Python"
  - "Google Colab"
description: "Variables, conditionals, loops, functions, collections, file I/O, OOP & plotting with Python."
schema: "course"
math: true
---

**Introduction to Programming** — Variables, conditionals, loops, functions, collections, file I/O, OOP & plotting with Python. Authored by **Wookjin Choi, Ph.D.** as a 100% original, copyright-clean open course *(historical curriculum reference: VSU CSCI 150, Fall 2020)*.

**License:** MIT (code) / CC BY 4.0 (text) · **Course Hub:** [All Courses](/courses/) · **Repo:** [choilab-jefferson/intro-programming](https://github.com/choilab-jefferson/intro-programming)

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="https://colab.research.google.com/github/choilab-jefferson/intro-programming/blob/main/Chapter01_Variables_and_Expressions.ipynb" target="_blank" rel="noopener">Open Chapter 1 in Colab</a>
  <a class="q-btn" href="https://github.com/choilab-jefferson/intro-programming" target="_blank" rel="noopener">GitHub Repo</a>
</div>

## Modules &amp; Colab Notebooks

<div class="mi-part">
  <div class="mi-part-eyebrow">Chapters 1–7</div>
  <h3 class="mi-part-title">Introduction to Programming</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-programming/blob/main/Chapter01_Variables_and_Expressions.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 01</span>
      <span class="mi-chapter-title">Variables &amp; Expressions</span>
      <span class="mi-chapter-hook">int/float/str/bool, arithmetic, f-strings, unit conversion</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-programming/blob/main/Chapter02_Conditionals_and_Boolean_Logic.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 02</span>
      <span class="mi-chapter-title">Conditionals &amp; Logic</span>
      <span class="mi-chapter-hook">if/elif/else, boolean operators, grade &amp; leap-year checks</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-programming/blob/main/Chapter03_Loops_and_Iteration.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 03</span>
      <span class="mi-chapter-title">Loops &amp; Iteration</span>
      <span class="mi-chapter-hook">for/while loops, FizzBuzz, Collatz sequence</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-programming/blob/main/Chapter04_Functions_and_Decomposition.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 04</span>
      <span class="mi-chapter-title">Functions &amp; Decomposition</span>
      <span class="mi-chapter-hook">Parameters, defaults, docstrings, Newton gravity</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-programming/blob/main/Chapter05_Lists_Strings_and_Dictionaries.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 05</span>
      <span class="mi-chapter-title">Lists, Strings &amp; Dicts</span>
      <span class="mi-chapter-hook">Slicing, palindrome checker, class grade dictionary</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-programming/blob/main/Chapter06_File_IO_and_Exceptions.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 06</span>
      <span class="mi-chapter-title">File I/O &amp; Exceptions</span>
      <span class="mi-chapter-hook">with open(), CSV DictReader, try/except safety</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-programming/blob/main/Chapter07_Intro_OOP_and_Plotting.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 07</span>
      <span class="mi-chapter-title">Intro OOP &amp; Plotting</span>
      <span class="mi-chapter-hook">Student class, methods, Matplotlib bar chart</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

## Syllabus Topic Map

| Chapter | Core Topics |
|---|---|
| Chapter 1 | Variables, types, arithmetic, f-strings |
| Chapter 2 | Conditionals, boolean logic |
| Chapter 3 | Loops, iteration, accumulators |
| Chapter 4 | Functions, decomposition, assert checks |
| Chapter 5 | Strings, lists, dicts, comprehensions |
| Chapter 6 | File I/O, CSV parsing, exception handling |
| Chapter 7 | Basic classes, methods, Matplotlib |


## Lecture Notes

Read the concise study notes for each chapter below, then open the matching **Colab notebook** to run and modify the code interactively.

### Chapter 1: Variables, Types & Expressions

- **Core idea:** A variable binds a name to a typed value in memory. Python infers types dynamically: `int` (arbitrary-precision integers), `float` (IEEE-754 double precision), `str` (immutable Unicode text), and `bool` (`True`/`False`).
- **Operators to keep straight:** `/` always returns a `float` (`7 / 2 == 3.5`), `//` performs floor integer division (`7 // 2 == 3`), `%` gives the remainder (`7 % 2 == 1`), and `**` is exponentiation.
- **Formatting:** Prefer f-strings (`f"{area:.2f}"`) over manual string concatenation so rounding and readability stay explicit.
- **Common pitfall:** Floating-point arithmetic is approximate (`0.1 + 0.2 != 0.3`). Compare floats with a tolerance (`abs(a - b) < 1e-6`), not `==`.

[Open Chapter 1 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-programming/blob/main/Chapter01_Variables_and_Expressions.ipynb)

### Chapter 2: Conditionals & Boolean Logic

- **Core idea:** Branching evaluates boolean expressions top-to-bottom and executes **only the first matching block** (`if` / `elif` / `else`).
- **Precedence:** `not` binds tightest, then `and`, then `or`. Use parentheses whenever combining `and` and `or` (e.g., leap-year rule: `(y % 4 == 0 and y % 100 != 0) or (y % 400 == 0)`).
- **Short-circuit evaluation:** Python stops evaluating `A and B` as soon as `A` is `False`, and `A or B` as soon as `A` is `True` — safe for guarding divisions (`x != 0 and y / x > 1`).
- **Common pitfall:** Writing chained `if` statements instead of `elif` when categories are mutually exclusive causes overlapping branches to overwrite results.

[Open Chapter 2 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-programming/blob/main/Chapter02_Conditionals_and_Boolean_Logic.ipynb)

### Chapter 3: Loops & Iteration

- **`for` vs `while`:** Use `for` when iterating over a known sequence or `range(start, stop, step)`; use `while` when repeating until a condition changes (sentinel input, convergence like Collatz reaching `1`).
- **Accumulator pattern:** Initialize `total = 0` (or `result = []`) **outside** the loop, update inside, and inspect after the loop finishes.
- **Control statements:** `break` exits the innermost loop immediately; `continue` skips straight to the next iteration.
- **Common pitfall:** Forgetting to update the loop variable inside a `while` loop produces an infinite loop.

[Open Chapter 3 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-programming/blob/main/Chapter03_Loops_and_Iteration.ipynb)

### Chapter 4: Functions & Decomposition

- **Core idea:** Good functions do **one well-named job**, take explicit inputs (parameters), and return outputs (`return`) rather than relying on hidden global variables.
- **Defaults & docstrings:** Default parameter values (like `G=6.67430e-11` in Newton's law) make formulas readable and reusable. A short docstring states *what* the function computes and the expected units.
- **Testing early:** Use lightweight `assert` statements with known analytical answers right below each function to catch logic bugs immediately.
- **Common pitfall:** Confusing `print()` (displaying text to the screen) with `return` (passing a value back to the caller, which defaults to `None`).

[Open Chapter 4 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-programming/blob/main/Chapter04_Functions_and_Decomposition.ipynb)

### Chapter 5: Lists, Strings & Dictionaries

- **Mutability:** `list` and `dict` are **mutable** (modifiable in place); `str` and `tuple` are **immutable**.
- **Slicing syntax:** `seq[start:stop:step]` excludes `stop`; `seq[::-1]` reverses a sequence cleanly (useful for palindrome checks).
- **Choosing a container:** Use a `list` for ordered items accessed by position, a `dict` for key→value lookup (student grades, JSON-like records), and a `set` for unique membership checks.
- **Common pitfall:** Assigning `b = a` on a list aliases the same object; copy with `a.copy()` or `list(a)` when independent modification is needed.

[Open Chapter 5 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-programming/blob/main/Chapter05_Lists_Strings_and_Dictionaries.ipynb)

### Chapter 6: File I/O, CSV & Exception Handling

- **Context managers:** Always open files using `with open(path, "r") as f:` so the operating system closes the file handle automatically even if an error occurs.
- **Structured data:** Prefer `csv.DictReader` over manual `line.split(",")` because it handles column names cleanly and avoids fragile index numbers.
- **Defensive parsing:** Wrap risky conversions (`float(cell)`) in `try / except ValueError` so one malformed row logs a warning instead of crashing an entire batch job.
- **Common pitfall:** Bare `except:` hides bugs like `NameError` or `KeyboardInterrupt`; always catch the narrowest exception type expected.

[Open Chapter 6 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-programming/blob/main/Chapter06_File_IO_and_Exceptions.ipynb)

### Chapter 7: Intro to OOP & Data Plotting

- **Classes & instances:** A class bundles **state** (attributes set in `__init__`) and **behavior** (methods receiving `self`). Each object (`Student("Alice", [...])`) carries its own independent data.
- **When to use a class:** Group data and invariants together when plain dicts/tuples start repeating the same helper logic everywhere.
- **Visualization basics:** Always label axes, set sensible limits (`ylim`), and keep a single visual message per chart (e.g., comparing average scores across students).
- **Common pitfall:** Mutable default arguments like `def __init__(self, grades=[])` share one list across all instances; use `grades=None` or copy with `list(grades)`.

[Open Chapter 7 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-programming/blob/main/Chapter07_Intro_OOP_and_Plotting.ipynb)

## Running the Notebooks

All notebooks run directly in **Google Colab** with zero local setup. For local execution:

```bash
git clone https://github.com/choilab-jefferson/intro-programming.git
cd intro-programming
pip install -r requirements.txt
jupyter lab
```

## Copyright Notice

All explanations, exercises, code cells, and plots are newly authored original works. No third-party textbook text, publisher figures, vendor lab manuals, or student records are redistributed.
