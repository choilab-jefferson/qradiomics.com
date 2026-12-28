---
title: "Bridging AI and Quantum Computing for Precision Radiotherapy"
date: "2026-12-24T15:40:00.000-05:00"
lastmod: "2026-12-28T12:00:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Quantum Computing"
  - "Radiation Oncology"
  - "Medical Physics"
  - "Google Colab"
description: "Special lecture on bridging AI and quantum computing for precision radiotherapy: four target areas, hybrid AI-QC workflows, Quantum Heart, NISQ realities, and an interactive pure-NumPy QUBO lab."
schema: "course"
math: true
---

Public lecture notes grounded in **Wookjin Choi, Ph.D.**'s lecture *Bridging AI and Quantum Computing for Precision Radiotherapy*.

**License:** MIT (code) · CC BY 4.0 (text &amp; diagrams)

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="https://colab.research.google.com/github/choilab-jefferson/special-lectures/blob/main/Quantum_Superposition_and_QUBO.ipynb" target="_blank" rel="noopener">Open Colab Lab</a>
  <a class="q-btn" href="https://github.com/choilab-jefferson/special-lectures" target="_blank" rel="noopener">GitHub Repo</a>
  <a class="q-btn" href="/courses/">All Courses</a>
</div>

## The Precision Imperative

- **Goal:** Maximize tumor control probability (TCP) while minimizing normal-tissue complication probability (NTCP).
- **Achieved today:** IMRT, VMAT, SBRT, IGRT, and proton therapy deliver high geometric precision.
- **Next frontier:** Biological personalization, real-time motion tracking, and online adaptive radiotherapy (ART).

## Quantum Computing Fundamentals

- **Qubit &amp; Superposition:** $|\psi\rangle = \alpha|0\rangle + \beta|1\rangle$ with $|\alpha|^2 + |\beta|^2 = 1$.
- **Interference:** Applying the Hadamard gate twice returns the original state ($H^2 = I$). Algorithms amplify right answers and cancel wrong ones.
- **Computing Models:**
  - *Gate-based:* Universal circuits running algorithms such as VQE and QAOA.
  - *Quantum annealing / QUBO:* Targets combinatorial optimization by minimizing $x^T Q x$.

## Four Potential Areas in Radiotherapy

1. **Treatment Planning Optimization:** Beam angles and fluences form NP-hard search spaces with local minima.
2. **Monte Carlo Dose Calculations:** Highly accurate but slow. Quantum sampling could accelerate transport calculations long-term.
3. **First-Principles Biological Modeling:** Modeling DNA damage, repair, inflammation, fibrosis, and organ mechanics.
   - *Public example:* Our NIH Biomedical Quantum Computation Challenge winning team ([**Quantum Heart**](/posts/2025-08-20-team-quantum-heart-wins-nih-prize-for-innovation/)) explores solving forward and inverse PDEs for *in vivo* heart tissue properties from medical images.
4. **High-Dimensional Multi-Omics Analysis:** Integrating genomics, proteomics, and metabolomics via quantum machine learning (QML).

## The AI-QC Bridge: Three Hybrid Workflows

![Hybrid Classical AI and Quantum Computing Workflow](images/hybrid-ai-qc.svg)

| Workflow | Hybrid Pipeline |
|---|---|
| **Treatment Planning** | AI segments anatomy → Quantum optimizes beam/fluence → AI verifies plan &amp; QA |
| **Biological Modeling (Quantum Heart)** | AI segments heart → Quantum solves tissue PDEs → AI integrates with risk models |
| **Synthetic Data** | Quantum simulates physics samples → AI trains robust models |

- **Bidirectional synergy:** Quantum methods can enhance ML feature maps, while classical AI can optimize quantum circuits and error mitigation.

## Realistic Expectations &amp; Strategy

| Era | Hardware Reality | Practical Strategy |
|---|---|---|
| **Classical Era** | Mature CPUs and GPUs | Deploy validated AI now |
| **Quantum-Inspired (Now)** | 0 qubits on classical hardware | Immediate optimization experiments |
| **NISQ Era (Present)** | Noisy qubits, short coherence | Hybrid quantum-classical algorithms |
| **Fault-Tolerant Era (~10 yrs)** | >100 logical qubits at scale | PDE biological modeling and full planning |

## Shared Challenges

- Large, standardized, shareable clinical datasets.
- Clinical validation, regulatory clarity, and explainability (overcoming the "black box").
- Cross-trained expertise across medical physics, oncology, computer science, and quantum computing.

## Hands-On Colab Lab (Pure NumPy)

<div class="mi-part">
  <div class="mi-part-eyebrow">Interactive Companion</div>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/special-lectures/blob/main/Quantum_Superposition_and_QUBO.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">COLAB LAB</span>
      <span class="mi-chapter-title">Phase Interference, NISQ Noise &amp; 8-Beam QUBO</span>
      <span class="mi-chapter-hook">Interactive sliders for $H R_z(\phi) H$ depolarizing noise and an 8-beam radiotherapy QUBO comparing Exact, Simulated Annealing, and Greedy solvers</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

## Further Study

- [IBM Quantum Learning](https://quantum.cloud.ibm.com/learning/en): free courses from single qubits to variational algorithms
- [PennyLane Codebook](https://pennylane.ai/codebook): interactive exercises on circuits and quantum machine learning
- [Quantum Country](https://quantum.country/qcvc): illustrated essay on qubits, gates and measurement
- [Lecture notes by John Preskill](https://www.preskill.caltech.edu/ph229/): graduate-level quantum computation
- [Quantum Computing in the NISQ Era and Beyond](https://arxiv.org/abs/1801.00862): the paper that defined the NISQ era
- [A Quantum Approximate Optimization Algorithm](https://arxiv.org/abs/1411.4028): the original QAOA paper
- [VQE](https://arxiv.org/abs/1304.3061): the original variational eigensolver paper
- [Ising Formulations of Many NP Problems](https://arxiv.org/abs/1302.5843): how to write combinatorial problems as QUBO or Ising models
- [D-Wave Ocean Documentation](https://docs.dwavequantum.com/en/latest/): QUBO modeling and annealing tools

- **Related lecture:** [AI in Radiation Oncology](/courses/ai-in-radiation-oncology/).
