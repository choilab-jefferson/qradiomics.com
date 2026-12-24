---
title: "Why We Open-Sourced Our CS and Medical AI Courseware for the AI Era"
date: "2026-12-24T15:30:00.000-05:00"
lastmod: "2026-12-24T17:25:00.000-05:00"
categories:
  - "news"
  - "open-source"
tags:
  - "Education"
  - "Medical AI"
  - "Python"
  - "Google Colab"
  - "Machine Learning"
  - "Deep Learning"
  - "Radiation Oncology"
  - "Quantum Computing"
description: "CHOI Lab opens 8 CS courses (66 Colab labs), 2 Special Lectures on AI and Quantum Computing in radiation oncology, and web lecture notes as a conceptual foundation for medical AI research and working with AI."
---

These materials are **not** designed to cover every low-level detail of computer science.

Instead, they provide a **conceptual and structural map** across core CS topics. The goal is to build a foundation for **medical AI research** and help learners **work effectively alongside AI**.

- **Big-picture map over exhaustive detail:** Understand what core building blocks exist and how they fit together.
- **Foundation for medical AI research:** Connect programming, data structures, algorithms, systems, and ML/DL directly to imaging and clinical workflows.
- **Working effectively with AI:** Frame problems clearly, audit AI-generated code, spot subtle failure modes, and verify research outputs.

Today we are sharing **[Open Computer Science Courses](/courses/)**, which brings together **8 CS courses (66 Google Colab labs)**, **2 Special Lectures (4 Colab labs)** on AI and Quantum Computing in radiation oncology, and matching web lecture notes maintained by [Wookjin Choi, Ph.D.](/profile/).

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="/courses/">Browse All Courses</a>
  <a class="q-btn" href="https://github.com/choilab-jefferson/courses" target="_blank" rel="noopener">GitHub Meta Repo</a>
  <a class="q-btn" href="/medimage/">See medimage</a>
</div>

![Open CS Curriculum Roadmap](/courses/images/courses-roadmap.svg)

## Two Linked Layers: Theory and Active Practice

Each topic pairs two connected layers so learners grasp the structure first and test it immediately:

- **Web Lecture Notes** on [`qradiomics.com/courses/`](/courses/): concise concepts, original SVG diagrams, quick-reference tables, and key formulas outside Colab.
- **Interactive Colab Labs** in [`choilab-jefferson/courses`](https://github.com/choilab-jefferson/courses): runnable Python examples ending with a Run-All-safe `# TODO` fill-in-the-blank exercise, an `assert` self-check, a collapsible `<details>` solution, and a direct backlink to the matching lecture note.

## Featured Special Lectures &amp; Medical Imaging

| Course / Lecture | Focus | Format |
|---|---|---|
| [AI in Radiation Oncology](/courses/ai-in-radiation-oncology/) | Clinical AI workflows, standards and regulation (TG-263, IBSI, TG-53/MPPG.5a), calibration, and safety | 3 Colab labs |
| [Bridging AI and Quantum Computing for Precision Radiotherapy](/courses/quantum-computing-radiotherapy/) | Hybrid AI-QC workflows, QUBO optimization, and pure-NumPy quantum simulation | 1 Colab lab |
| [medimage: Quantitative Medical Image Analysis](/medimage/) | Hands-on DICOM/NIfTI, segmentation, radiomics, and deep learning | 13 chapters |

## The 8 Core CS Courses (66 Labs)

| Course | Structure | Historical Reference |
|---|---|---|
| [Introduction to Programming](/courses/programming/) | 4 modules / 8 labs | VSU CSCI 150 (Fall 2020) |
| [Discrete Structures](/courses/discrete-structures/) | 4 modules / 9 labs | VSU CSCI 281 (Spring 2020, 2021) |
| [Data Structures](/courses/data-structures/) | 3 modules / 8 labs | VSU CSCI 287 (Fall 2019, 2020) |
| [Algorithms &amp; Advanced Data Structures](/courses/algorithms/) | 4 modules / 9 labs | VSU CSCI 392/592 (Fall 2019, Spring 2020, 2021) |
| [Computer Networks](/courses/computer-networks/) | 4 modules / 8 labs | VSU CSCI 445/545 (Fall 2020) |
| [Parallel &amp; Distributed Programming](/courses/parallel-programming/) | 3 modules / 8 labs | VSU CSCI 471 (Fall 2021) |
| [Introduction to Machine Learning](/courses/machine-learning/) | 3 modules / 8 labs | VSU CSCI 643 (Spring 2021) |
| [Introduction to Deep Learning](/courses/deep-learning/) | 3 modules / 8 labs (incl. Transformers, GPT &amp; LLMs) | VSU CSCI 640 (Fall 2021) |

## Beyond These 8 Courses: Other Essential CS Foundations

The courses above reflect the classes I taught directly. Several other core CS subjects are just as important for medical AI research and working effectively with AI:

| Core CS Subject | Why It Matters for Medical AI &amp; Working with AI |
|---|---|
| **Computer Architecture** | GPU/CPU memory hierarchy, caches, and VRAM bandwidth explain why deep learning models train fast or hit memory bottlenecks. |
| **Operating Systems** | Processes, virtual memory, file I/O, and containers underpin HPC clusters and large-scale medical imaging pipelines. |
| **Database Systems** | Schemas, indexing, and SQL queries are essential for managing clinical cohorts, EHR tables, and DICOM/PACS metadata. |
| **Programming Languages &amp; Compilers** | Less about memorizing syntax today, and more about type systems, memory semantics, formal schemas, and AI compilers (MLIR, Triton, `torch.compile`) that verify and accelerate AI-generated code. |
| **Software Engineering &amp; Testing** | Version control, automated testing, and modular design keep research code reproducible and ready for clinical translation. |
| **Security &amp; Privacy** | Encryption, access control, and de-identification protect sensitive clinical data in every AI workflow. |

## Connected to the Qualia Ecosystem

These fundamentals map directly onto our lab's open-source scientific tools:

- **[`qradiomics`](/qradiomics/):** Clean CLI design, structured DICOM/CSV parsing, leak-free cross-validation, and IBSI-compliant radiomics.
- **[`medimage`](/medimage/):** PyTorch models, CNNs, transfer learning, and reproducible imaging notebooks.
- **[`nexus-lite`](/nexus-lite/) &amp; [`loom`](/loom/):** Concurrency, locking, and multi-process scientific workflows.

All materials are released under **MIT** (code) and **CC BY 4.0** (text and diagrams).
