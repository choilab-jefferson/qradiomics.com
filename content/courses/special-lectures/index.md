---
title: "Special Lectures: AI & Quantum Computing in Radiation Oncology"
date: "2026-12-24T15:40:00.000-05:00"
lastmod: "2026-12-24T15:46:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Artificial Intelligence"
  - "Quantum Computing"
  - "Radiation Oncology"
  - "Medical Physics"
  - "Google Colab"
description: "Public lecture notes and runnable Google Colab labs on AI calibration in radiation oncology and hybrid AI-quantum computing (qubits, interference, and toy QUBO)."
aliases:
  - /courses/seminars/
schema: "course"
math: true
---

Public lecture notes and runnable **Google Colab labs** for **Wookjin Choi, Ph.D.**'s introductory lectures on artificial intelligence and quantum computing in radiation oncology.

> **Sanitization &amp; Copyright Notice:** Only newly written public concepts and synthetic examples are included. No unpublished data, internal project details, grant budgets, patient images, or third-party graphics are redistributed.  
> **Code:** MIT License. **Text &amp; diagrams:** CC BY 4.0.

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="https://colab.research.google.com/github/choilab-jefferson/special-lectures/blob/main/Lab01_AI_Calibration_and_Safety.ipynb" target="_blank" rel="noopener">Open Lab 1 (AI) in Colab</a>
  <a class="q-btn" href="https://colab.research.google.com/github/choilab-jefferson/special-lectures/blob/main/Lab02_Quantum_Superposition_and_QUBO.ipynb" target="_blank" rel="noopener">Open Lab 2 (Quantum) in Colab</a>
  <a class="q-btn" href="https://github.com/choilab-jefferson/special-lectures" target="_blank" rel="noopener">GitHub Repo</a>
</div>

## Interactive Colab Labs

<div class="mi-part">
  <div class="mi-part-eyebrow">Hands-On Companions</div>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/special-lectures/blob/main/Lab01_AI_Calibration_and_Safety.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">LAB 01</span>
      <span class="mi-chapter-title">AI Calibration &amp; Safety</span>
      <span class="mi-chapter-hook">Compare ROC-AUC, Brier score, and reliability diagrams on synthetic data with a fill-in-the-blank check</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/special-lectures/blob/main/Lab02_Quantum_Superposition_and_QUBO.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">LAB 02</span>
      <span class="mi-chapter-title">Qubits, Interference &amp; Toy QUBO</span>
      <span class="mi-chapter-hook">Pure NumPy simulation of Hadamard superposition ($H^2 = I$) and a 4-beam radiotherapy QUBO toy problem</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

---

## Lecture 1: Artificial Intelligence in Radiation Oncology

*Offered annually and refreshed each year as methods and clinical guidelines evolve.*

AI helps physicists and clinicians automate repeatable quantitative work. Humans stay responsible for final verification.

### Core Paradigms

| Stage | Primary Method | Typical Role |
|---|---|---|
| **1. Radiomics** | Standardized image features (e.g., IBSI-1) | Interpretable biomarkers for outcome and toxicity modeling |
| **2. Deep Learning** | CNNs and U-Net architectures | Fast auto-segmentation of organs-at-risk and targets |
| **3. Automation &amp; QA** | Predictive checks on plan parameters | Plan verification, dose prediction, gamma pass-rate checks |
| **4. Foundation Models** | Self-supervised vision and language encoders | Cross-modality representation and structured synthesis |

### Safety Principles

- **Calibration matters:** A 99% accurate model that is silently wrong on the last 1% carries higher risk than a model that flags uncertainty.
- **Standardization first:** Preprocessing drift across scanners can break downstream features.
- **External validation:** Never trust a single internal split alone.
- **Human-in-the-loop:** Review edge cases and failure modes explicitly.

### Connection to Our Open-Source Ecosystem

- **[`qradiomics`](/qradiomics/):** Standardized IBSI-1 extraction and honest cross-validation workflows.
- **[`medimage`](/medimage/):** Teaches failure modes alongside each technique (data leaks, registration errors, preprocessing drift).
- **Try it:** [Open Lab 1 (AI Calibration &amp; Safety) in Colab](https://colab.research.google.com/github/choilab-jefferson/special-lectures/blob/main/Lab01_AI_Calibration_and_Safety.ipynb).

---

## Lecture 2: Bridging AI &amp; Quantum Computing for Precision Radiotherapy

Precision radiotherapy balances tumor control probability (TCP) against normal-tissue complication probability (NTCP). Planning and simulation create hard combinatorial problems.

![Hybrid Classical AI and Quantum Computing Workflow](images/hybrid-ai-qc.svg)

### Quantum Computing Fundamentals

- **Qubit &amp; Superposition:** $|\psi\rangle = \alpha|0\rangle + \beta|1\rangle$ with $|\alpha|^2 + |\beta|^2 = 1$.
- **Interference:** Applying the Hadamard gate twice returns the original state ($H^2 = I$). Quantum algorithms use interference to amplify good solutions.
- **Main Models:**
  - *Gate-based:* Universal quantum circuits built from quantum gates.
  - *Annealing / QUBO:* Minimizes quadratic binary energy $x^T Q x$ for combinatorial choices.

### Realistic Expectations

| Era | Hardware Reality | Practical Strategy |
|---|---|---|
| **Classical Era** | Mature CPUs and GPUs | Production AI, auto-segmentation, QA, standardized radiomics |
| **NISQ Era (Present)** | Noisy qubits, shallow circuits | Hybrid and quantum-inspired optimization experiments |
| **Fault-Tolerant Era** | Error-corrected logical qubits | Large-scale physical simulation and combinatorial planning |

### Connection to Our Ecosystem &amp; Hands-On Lab

- Classical AI handles perception: imaging, segmentation, QA, and feature extraction.
- Quantum and QUBO solvers target narrow optimization kernels.
- **Try it (pure NumPy, zero install):** [Open Lab 2 (Qubits, Interference &amp; Toy QUBO) in Colab](https://colab.research.google.com/github/choilab-jefferson/special-lectures/blob/main/Lab02_Quantum_Superposition_and_QUBO.ipynb).

---

*Related courses:* [Introduction to Machine Learning](/courses/machine-learning/) · [Introduction to Deep Learning](/courses/deep-learning/) · [medimage](/medimage/) · [All Courses](/courses/)
