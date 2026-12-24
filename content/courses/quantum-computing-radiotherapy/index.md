---
title: "Quantum Computing in Radiation Oncology"
date: "2026-12-24T15:40:00.000-05:00"
lastmod: "2026-12-24T15:48:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Quantum Computing"
  - "Radiation Oncology"
  - "Medical Physics"
  - "Google Colab"
description: "Introductory special lecture on quantum computing for precision radiotherapy: qubits, interference, hybrid AI-quantum workflows, and a pure-NumPy Colab lab."
schema: "course"
math: true
---

Public lecture notes and a runnable **pure-NumPy Google Colab lab** by **Wookjin Choi, Ph.D.**

> **Sanitization &amp; Copyright Notice:** Only newly written public concepts and synthetic examples are included. No unpublished data, internal project details, grant budgets, patient images, or third-party graphics are redistributed.  
> **Code:** MIT License. **Text &amp; diagrams:** CC BY 4.0.

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="https://colab.research.google.com/github/choilab-jefferson/special-lectures/blob/main/Lab02_Quantum_Superposition_and_QUBO.ipynb" target="_blank" rel="noopener">Open Colab Lab</a>
  <a class="q-btn" href="https://github.com/choilab-jefferson/special-lectures" target="_blank" rel="noopener">GitHub Repo</a>
  <a class="q-btn" href="/courses/">All Courses</a>
</div>

## Interactive Colab Lab

<div class="mi-part">
  <div class="mi-part-eyebrow">Hands-On Companion (Pure NumPy)</div>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/special-lectures/blob/main/Lab02_Quantum_Superposition_and_QUBO.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">LAB 02</span>
      <span class="mi-chapter-title">Qubits, Interference &amp; Toy QUBO</span>
      <span class="mi-chapter-hook">Simulate Hadamard superposition ($H^2 = I$) and a 4-beam radiotherapy QUBO toy problem</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

## Hybrid AI &amp; Quantum Workflow

Precision radiotherapy balances tumor control probability (TCP) against normal-tissue complication probability (NTCP). Planning and simulation create hard combinatorial problems.

![Hybrid Classical AI and Quantum Computing Workflow](images/hybrid-ai-qc.svg)

## Fundamentals

- **Qubit &amp; Superposition:** $|\psi\rangle = \alpha|0\rangle + \beta|1\rangle$ with $|\alpha|^2 + |\beta|^2 = 1$.
- **Interference:** Applying the Hadamard gate twice returns the original state ($H^2 = I$).
- **Gate-based model:** Universal quantum circuits built from quantum gates.
- **Annealing / QUBO model:** Minimizes quadratic binary energy $x^T Q x$ for combinatorial choices.

## Realistic Expectations

| Era | Hardware Reality | Practical Strategy |
|---|---|---|
| **Classical Era** | Mature CPUs and GPUs | Production AI, auto-segmentation, QA, standardized radiomics |
| **NISQ Era (Present)** | Noisy qubits, shallow circuits | Hybrid and quantum-inspired optimization experiments |
| **Fault-Tolerant Era** | Error-corrected logical qubits | Large-scale physical simulation and combinatorial planning |

## Role Alongside Classical AI

- Classical AI handles perception: imaging, segmentation, QA, and feature extraction.
- Quantum and QUBO solvers target narrow optimization kernels.
- **Related lecture:** [AI in Radiation Oncology](/courses/ai-in-radiation-oncology/).
