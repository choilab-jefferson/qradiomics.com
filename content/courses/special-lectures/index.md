---
title: "Special Lectures: AI & Quantum Computing in Radiation Oncology"
date: "2026-12-24T15:40:00.000-05:00"
lastmod: "2026-12-24T15:40:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Artificial Intelligence"
  - "Quantum Computing"
  - "Radiation Oncology"
  - "Medical Physics"
description: "Public, sanitized educational summaries of introductory special lectures on AI in radiation oncology and hybrid AI–quantum computing for precision radiotherapy."
aliases:
  - /courses/seminars/
schema: "course"
math: true
---

Concise, **public educational summaries** of introductory lectures on **artificial intelligence** and **quantum computing** in medical physics and radiation oncology by **Wookjin Choi, Ph.D.**

> **Sanitization &amp; Copyright Notice:** These pages contain **only newly written, high-level public scientific concepts**. All unpublished results, internal project details, grant budgets, patient images, stock graphics, and third-party slide assets have been excluded. **License:** CC BY 4.0.

---

## Lecture 1: Artificial Intelligence in Radiation Oncology

*Offered annually and refreshed each year as methods and clinical guidelines evolve.*

Modern clinical AI complements — rather than replaces — medical physicists and physicians by automating repetitive quantitative steps while keeping humans in the loop.

### Core Paradigms

| Stage | Primary Method | Typical Clinical / Research Role |
|---|---|---|
| **1. Radiomics** | Hand-crafted, standardized image features (e.g., IBSI-1) | Interpretable biomarkers for outcome &amp; toxicity modeling |
| **2. Deep Learning** | CNNs and U-Net encoder–decoder architectures | Rapid auto-segmentation of organs-at-risk (OARs) and targets |
| **3. Automation &amp; QA** | Predictive modeling on treatment-plan parameters | Plan-check automation, dose prediction, gamma pass-rate estimation |
| **4. Foundation &amp; Multimodal AI** | Self-supervised vision and language encoders | Cross-modality representation and structured knowledge synthesis |

### Key Safety Principle

> *An AI system that is 99% accurate but silently overconfident on the remaining 1% is riskier than a calibrated system that flags uncertainty.*

Every clinical or research pipeline therefore depends on:
- **Standardized data &amp; preprocessing** (avoiding silent drift across scanners and centers),
- **External validation** (not relying on a single internal split), and
- **Human-in-the-loop oversight** with clear failure-mode checks.

---

## Lecture 2: Bridging AI &amp; Quantum Computing for Precision Radiotherapy

Precision radiotherapy balances two competing goals: maximizing tumor control probability (TCP) while minimizing normal-tissue complication probability (NTCP). Behind the scenes, treatment planning, dose calculation, and biological modeling pose massive combinatorial and simulation challenges.

![Hybrid Classical AI and Quantum Computing Workflow](images/hybrid-ai-qc.svg)

### Quantum Computing Fundamentals

- **Qubit &amp; Superposition:** Unlike a classical bit ($0$ or $1$), a qubit exists in a coherent superposition $|\psi\rangle = \alpha|0\rangle + \beta|1\rangle$ with $|\alpha|^2 + |\beta|^2 = 1$.
- **Entanglement &amp; Interference:** Quantum algorithms amplify amplitudes of desirable solutions while canceling undesirable ones through constructive and destructive interference.
- **Computing Models:**
  - *Gate-based quantum computing* — universal circuits executing quantum gates.
  - *Quantum annealing / optimization* — specialized hardware targeting QUBO (Quadratic Unconstrained Binary Optimization) problems.

### Realistic Expectations: Today vs. Long-Term

| Era | Hardware Reality | Practical Strategy |
|---|---|---|
| **Classical Era** | Mature CPUs / GPUs | Production AI, auto-segmentation, QA, standardized radiomics |
| **NISQ Era (Present)** | Noisy qubits, limited coherence, shallow circuits | Hybrid &amp; quantum-inspired optimization experiments |
| **Fault-Tolerant Era (Long-Term)** | Error-corrected logical qubits at scale | First-principles simulation &amp; large-scale combinatorial planning |

### Where Hybrid AI + Quantum Computing Fits

1. **Treatment Planning Optimization:** Beam-angle and fluence optimization are classically hard (combinatorial search spaces with local minima).
2. **Physics &amp; Biological Simulation:** Long-term potential for accelerating molecular/biophysical simulations alongside classical surrogates.
3. **Hybrid Workflows:** Classical AI excels at perception (imaging, segmentation, QA); quantum solvers target narrow, high-complexity optimization kernels.

---

*Related courses:* [Introduction to Machine Learning](/courses/machine-learning/) · [Introduction to Deep Learning](/courses/deep-learning/) · [medimage](/medimage/) · [All Courses](/courses/)
