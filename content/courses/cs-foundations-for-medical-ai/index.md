---
title: "CS Foundations Companion for Medical AI"
date: "2026-12-25T18:20:00.000-05:00"
lastmod: "2026-12-28T12:00:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Medical AI"
  - "Computer Science"
  - "Computer Vision"
  - "Systems"
  - "Software Engineering"
description: "A concise conceptual map of core CS topics outside the 8 lecture courses, centered on image processing, computer vision, systems, and safe clinical AI."
schema: "course"
math: true
---

The 8 courses in [Open Computer Science Courses](/courses/) cover programming, discrete math, data structures, algorithms, networking, parallelism, machine learning, and deep learning. Real medical AI projects also depend on several core CS pillars outside those 8 courses.

This companion guide gives you a concise mental model of those pillars. It is not a full textbook. It shows what each field governs and how it connects to imaging research and AI-assisted coding.

**Course Hub:** [All Courses](/courses/) · **Imaging Course:** [medimage](/medimage/) · **Special Lecture:** [AI in Radiation Oncology](/courses/ai-in-radiation-oncology/)

![CS Foundations Stack for Medical AI](images/medical-ai-cs-stack.svg)

## 1. Image Processing, Computer Vision &amp; 3D Geometry

Image processing and computer vision form the core of **Wookjin Choi's** own research background. They were never offered as a standalone CS lecture course in this archive. Instead, those concepts live inside [medimage](/medimage/) and the vision modules of [Introduction to Deep Learning](/courses/deep-learning/).

- **Spatial filtering and morphology:** Smoothing, edge detection, connected components, and distance transforms clean masks and suppress noise.
- **3D voxel geometry:** Medical volumes are not flat RGB arrays. Always track voxel spacing, affine origin, direction matrix, and `LPS` vs `RAS` orientation.
- **Resampling and interpolation:** Linear or B-spline interpolation works for CT/MR/PET intensities. Nearest-neighbor interpolation is required for discrete segmentation masks.
- **Classical vs learned features:** IBSI radiomics extracts explicit intensity, shape, and texture descriptors. CNNs, U-Nets, and Vision Transformers learn hierarchical representations end to end.
- **Silent preprocessing bugs:** An axis flip, wrong HU window, or dropped spacing tag breaks downstream models without raising a Python exception.

**Bridge on this site:** Start with [medimage](/medimage/) for CT, MR, and PET workflows, then pair it with [Introduction to Deep Learning](/courses/deep-learning/) for CNNs, transfer learning, and Transformers.

**Go deeper:** [scikit-image Gallery](https://scikit-image.org/docs/stable/auto_examples/index.html) · [SimpleITK Notebooks](https://insightsoftwareconsortium.github.io/SimpleITK-Notebooks/) · [3D Slicer: Coordinate Systems](https://slicer.readthedocs.io/en/latest/user_guide/coordinate_systems.html) · [First Principles of Computer Vision (Nayar)](https://fpcv.cs.columbia.edu/)

## 2. Computer Architecture (CPU, GPU &amp; Memory Hierarchy)

Deep learning frameworks hide hardware details until training stalls or runs out of memory. Understanding the memory hierarchy explains why code behaves the way it does.

- **Cache locality:** CPUs read memory in contiguous cache lines. Looping along the wrong axis of a 3D volume slows NumPy and C++ preprocessing dramatically.
- **VRAM vs RAM vs disk:** 3D medical patches and large batches quickly exhaust GPU memory. Model weights, gradients, optimizer states, and activations all compete for VRAM.
- **Numerical precision:** `float32`, `float16`, `bfloat16`, and `int8` trade memory and throughput for dynamic range. PET SUV and CT HU ratios need careful range checks under mixed precision.
- **Host-to-device transfers:** Reading small slices one by one starves the GPU. Batching and pinned memory keep compute units busy.

**Go deeper:** [What Every Programmer Should Know About Memory (PDF)](https://people.freebsd.org/~lstewart/articles/cpumemory.pdf) · [PyTorch: Automatic Mixed Precision](https://docs.pytorch.org/docs/stable/notes/amp_examples.html) · [PyTorch: Performance Tuning Guide](https://docs.pytorch.org/tutorials/recipes/recipes/tuning_guide.html)

## 3. Operating Systems (Beyond Concurrency)

[Computer Networks](/courses/computer-networks/) touches socket I/O briefly, while [Parallel &amp; Distributed Programming](/courses/parallel-programming/) already covers concurrency, threads, locks, semaphores, deadlocks, multiprocessing, IPC, and `asyncio`. Three major OS topics still sit outside those labs.

- **Virtual memory and OOM:** Processes see virtual address spaces mapped to physical RAM and swap. Loading full 3D cohorts into RAM triggers the OS out-of-memory killer.
- **Storage and I/O bottlenecks:** Thousands of tiny DICOM slice files overload metadata lookups on network filesystems. Sequential packed formats like NIfTI, HDF5, or Zarr cut loading time.
- **Containers and HPC isolation:** Linux namespaces and cgroups power Docker and Apptainer/Singularity. They pin dependencies, CUDA versions, and resource limits for reproducible runs.

**Go deeper:** [MIT 6.1810 Operating System Engineering](https://pdos.csail.mit.edu/6.1810/) · [Docker: Get Started](https://docs.docker.com/get-started/) · [Apptainer User Guide](https://apptainer.org/docs/user/latest/) · [Zarr](https://zarr.dev/)

## 4. Database Systems

Folder trees of spreadsheets stop scaling once a study mixes multiple modalities, timepoints, and annotators. Databases enforce structure and safe updates.

- **Relational modeling:** Separate tables for patients, studies, series, contours, and features prevent duplicate labels and silent patient-level leakage.
- **ACID transactions:** Atomic, consistent, isolated, and durable writes keep cohort tables intact when batch pipelines crash mid-run.
- **Indexing and query plans:** B-tree indexes turn slow linear scans across metadata records into millisecond lookups.
- **Imaging metadata vs pixel blobs:** Store searchable DICOM tags and cohort keys in SQL or DuckDB. Keep large image arrays on object or file storage linked by checksum.

**Go deeper:** [SQLBolt (interactive SQL)](https://sqlbolt.com/) · [Use The Index, Luke](https://use-the-index-luke.com/) · [DuckDB Documentation](https://duckdb.org/docs/stable/) · [DICOM Standard Browser](https://dicom.innolitics.com/ciods)

## 5. Programming Languages &amp; Compilers (In the AI Era)

LLMs now write boilerplate code rapidly. That makes programming language principles more valuable for **reading, specifying, and verifying** code rather than memorizing syntax.

- **Type systems as contracts:** Static types, dataclasses, and generics reject unit mismatches and `None` bugs before runtime.
- **Semantics and memory models:** Understanding mutability, aliasing, pass-by-reference, and tensor views stops subtle in-place bugs in AI-generated scripts.
- **AI compilers:** Modern stacks like `torch.compile`, Triton, MLIR, and XLA fuse kernels and lower Python graphs into fast GPU instructions.
- **Structured schemas:** Formal grammars and JSON Schema keep LLM outputs parseable and auditable in clinical software.

**Go deeper:** [mypy Documentation](https://mypy.readthedocs.io/en/stable/) · [torch.compile Tutorial](https://docs.pytorch.org/tutorials/intermediate/torch_compile_tutorial.html) · [MLIR](https://mlir.llvm.org/) · [Understanding JSON Schema](https://json-schema.org/understanding-json-schema)

## 6. Software Engineering &amp; Testing

A working notebook is not yet a reproducible research tool. Engineering practices separate exploratory scripts from trusted pipelines.

- **Version control and review:** Branching, atomic commits, and pull requests make every metric change traceable.
- **Automated testing:** Unit tests verify small math helpers. Integration tests check end-to-end DICOM-to-feature outputs on tiny synthetic phantoms.
- **Dependency and environment pinning:** Lockfiles and containers prevent silent breaks when `numpy`, `torch`, or `SimpleITK` updates.
- **CI checks and linting:** Automated checks catch broken imports, formatting drift, and regression bugs before merging.

**Go deeper:** [Pro Git (free book)](https://git-scm.com/book/en/v2) · [pytest Documentation](https://docs.pytest.org/en/stable/) · [The Turing Way](https://book.the-turing-way.org/) · [Software Engineering at Google (free online)](https://abseil.io/resources/swe-book)

## 7. Security, Privacy, Optimization &amp; Clinical HCI

Moving a model toward real clinical workflows brings constraints beyond accuracy.

- **Security and privacy:** De-identification removes both DICOM header identifiers and burned-in pixel text. Role-based access, encryption in transit, and audit logs protect clinical data.
- **Optimization and statistics:** Loss functions, regularization, convex vs non-convex trade-offs, calibration, and sample-size limits govern generalization.
- **Clinical HCI:** Clinicians need clear uncertainty cues, fast contour editing, and low-friction review screens. Good interfaces prevent automation bias and alert fatigue.

**Related lecture:** Explore calibration, OOD shift, contour variability, and clinical LLM auditing in [AI in Radiation Oncology](/courses/ai-in-radiation-oncology/).

**Go deeper:** [HHS: HIPAA De-identification Guidance](https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html) · [Convex Optimization (Boyd &amp; Vandenberghe)](https://web.stanford.edu/~boyd/cvxbook/) · [scikit-learn: Probability Calibration](https://scikit-learn.org/stable/modules/calibration.html) · [Guidelines for Human-AI Interaction (Microsoft)](https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/)

## Quick Map &amp; Open References

| Pillar | Why It Matters in Medical AI | Open Reference / Site Link |
|---|---|---|
| **Image Processing &amp; CV** | 3D geometry, filtering, segmentation, IBSI vs CNN/ViT | [medimage](/medimage/) · [Szeliski *Computer Vision*](https://szeliski.org/Book/) |
| **Computer Architecture** | Cache locality, GPU VRAM, mixed precision | [CS:APP (Bryant &amp; O'Hallaron)](https://csapp.cs.cmu.edu/) |
| **Operating Systems** | Virtual memory, OOM, DICOM I/O, containers | [OSTEP (Free Book)](https://pages.cs.wisc.edu/~remzi/OSTEP/) · [Course 06](/courses/parallel-programming/) |
| **Database Systems** | Cohort integrity, leak-free splits, indexing | [CMU Intro to Database Systems](https://15445.courses.cs.cmu.edu/) |
| **Programming Languages** | Type contracts, semantics, AI compilers | [Crafting Interpreters](https://craftinginterpreters.com/) |
| **Software Engineering** | Git, tests, pinned environments, CI | [MIT Missing Semester](https://missing.csail.mit.edu/) |
| **Security &amp; Privacy** | DICOM de-identification, access control, OWASP | [OWASP Top 10](https://owasp.org/www-project-top-ten/) · [DICOM PS3.15](https://dicom.nema.org/medical/dicom/current/output/html/part15.html) |

---

*Wookjin Choi, Ph.D.* · [All Courses](/courses/) · [Director Profile](/profile/) · MIT (code) / CC BY 4.0 (text &amp; diagrams)
