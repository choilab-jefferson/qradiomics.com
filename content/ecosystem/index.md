---
title: "The CHOI Lab Open-Source Ecosystem: Past Foundations, Present Unification, and the Future of Portable, Contour-Robust Clinical AI"
date: "2026-11-04T16:00:00.000-05:00"
lastmod: "2026-12-24T21:00:00.000-05:00"
math: true
categories:
  - "news"
  - "research"
  - "open-source"
  - "ai"
  - "research-tools"
tags:
  - "QRadiomics"
  - "Nexus-Lite"
  - "Loom"
  - "medimage"
  - "Radiomics"
  - "Reproducibility"
  - "IBSI-SUV"
  - "Spiculation"
  - "AHSN"
  - "CIRDataset"
  - "PathCNN"
  - "TRACER"
  - "CBCT"
  - "PET"
  - "Multi-Agent"
  - "Google Colab"
  - "Antigravity"
  - "Gemini"
  - "Anthropic"
  - "HIPAA"
  - "PHI"
  - "Lung Cancer"
  - "Radiation Oncology"
cover:
  image: "images/ecosystem-overview.svg"
  alt: "CHOI Lab Open-Source Ecosystem: Past Foundations, Present Unified Stack (qradiomics, nexus-lite, loom, medimage), and Future Clinical AI Horizon"
  relative: true
aliases:
  - /open-source/
  - /2026/11/04/choi-lab-open-source-ecosystem-overview/
  - /posts/2026-11-04-choi-lab-open-source-ecosystem-overview/
description: "Overview of the CHOI Lab four-layer open-source stack (qradiomics, nexus-lite, loom, medimage) for reproducible radiomics and portable clinical AI."
---

Why do so many promising radiomics and medical AI studies struggle to cross the finish line into routine clinical care? Across more than a decade of quantitative imaging research, our experience at the **Computational Healthcare & Oncology Informatics ([CHOI Lab](/about/))** at Thomas Jefferson University points to three recurring barriers:

1. **Fragmented, Non-Reproducible Software**: Research pipelines are often scattered across legacy MATLAB scripts, custom C++ binaries, and ad-hoc notebooks without standardized physical units or end-to-end verification.
2. **Contour (Segmentation) Dependency**: Classical radiomic features are highly sensitive to manual delineation variability, inter-observer differences, and longitudinal registration jitter.
3. **The Data-Sharing Bottleneck**: Moving raw multi-institutional patient imaging (DICOM) and electronic health records (EHR) across hospital firewalls is slow, legally complex, and often impractical.

This post provides a unified overview of **what the CHOI Lab has done (Past)**, **what we are doing today (Present)**—including how our open-source stack evolved from our **AAPM 2025 scalable pipeline** into **[qradiomics](/qradiomics/)**, **[nexus-lite](/nexus-lite/)**, **[loom](/loom/)**, and **[medimage](/medimage/)**—and **what we aim to do next (Future)** through **contour-robust/contour-free modeling** and a **"Data-Stay, Pipeline-Go"** portable compute architecture.

---

## 1. What We Have Done (Past: 2012–2023) — Glass-Box Foundations & Benchmark Datasets

Before building our modern Python and agentic stack, our work focused on designing **mathematically interpretable ("glass-box") 3D biomarkers** that translate clinicians' visual domain knowledge into rigorous geometric and physical formulations:

- **3D Surface Normal & Shape Radiomics (`AHSN`)**: Developed 3D lung CT computer-aided detection (*Information Sciences* 2012; *Entropy* 2013) and the 180-dimensional Angular Histogram of Surface Normals (`AHSN`, *Computer Methods and Programs in Biomedicine* 2014) with multi-scale Hessian dot/surface filters for automated pulmonary nodule detection and chest wall elimination.
- **Low-Dose CT Lung Cancer Screening (`radiomics50`)**: Established a compact, reproducible radiomic signature for early lung cancer detection (*Medical Physics* 2018, **Editor's Pick**; LUNGx Challenge top performer; Kaggle Data Science Bowl 2017 Bronze Medal).
- **Conformal 3D Spiculation (`spic6`) & `CIRDataset`**: Formulated conformal spherical parameterization area-distortion peaks to quantify nodule spiculation and lobulation (*CMPB* 2021) and released **[CIRDataset](https://github.com/choilab-jefferson/CIR)** (*MICCAI* 2022; Zenodo `6762573`), comprising **966 radiologist QA/QC'd nodule masks** (883 LIDC-IDRI + 83 LUNGx).
- **Pathway-Grounded Deep Learning (`PathCNN`) & 4D-CT Optimization**: Integrated multi-omics biological pathway graphs into interpretable CNNs for glioblastoma survival prediction (**[PathCNN](https://github.com/mskspi/PathCNN)**, *Bioinformatics / ISMB* 2021) and developed patient-specific contrast-enhanced 4D-CT simulation protocols (*Medical Physics* 2016; U.S. Patent `9,456,798 B2`).

Historically, these methods lived across three separate repositories—`taznux/lung-image-analysis` (MATLAB), `taznux/radiomics-tools` (C++/ITK/Ruffus), and `choilab-jefferson/LungCancerScreeningRadiomics` (MATLAB/Python/C++). Unifying them into a single, dependency-clean pure-Python platform—culminating in **`qradiomics` `v0.9.11`**, which makes pure-Python `rtools` (porting the legacy C++ `FeatureExtraction` binary to `numpy` + `scipy` with built-in **IBSI-1** support) the default extraction engine everywhere and leaves `pyradiomics` strictly optional—became our primary software engineering goal.

---

## 2. What We Are Doing (Present: 2024–2026) — Unification, Open-Source Stack & Clinical Translation

### A. From the AAPM 2025 Pipeline Prototype to the 2026 Unified Open-Source Stack

At **AAPM 2025** (*"Development and Validation of a Scalable Radiomics Pipeline for Lung Cancer Research Using Clinical and Public Datasets"*), we demonstrated an initial Prefect-orchestrated Python pipeline across **1,119 patients and 25,308 tasks** (TJU longitudinal CT/CBCT, TCIA NSCLC-Radiomics, and TCIA NSCLC-Cetuximab). At that stage, multi-agent planning, LLM reporting, and automated QA modules were still in early development, and naive fusion of raw longitudinal CBCT features yielded modest survival discrimination (mean AUC `0.54–0.58`).

Over the past year, we resolved those limitations and released our complete four-layer open-source ecosystem under the **[CHOI Lab GitHub Organization (`choilab-jefferson`)](https://github.com/choilab-jefferson)**:

| Open-Source Layer | Package & Version | License & Links | Key Improvements Since AAPM 2025 |
| :--- | :--- | :--- | :--- |
| **1. Domain CLI & Standardized Library** | **[`qradiomics`](/qradiomics/)** (`qr` CLI `v0.9.11`) | **MIT**<br>[GitHub](https://github.com/choilab-jefferson/qradiomics) · [PyPI](https://pypi.org/project/qradiomics/) · [DOI](https://doi.org/10.5281/zenodo.24734701) | • Unifies all 3 legacy MATLAB/C++ repos into 100% pure Python (`pip install qradiomics`) with a self-contained native IBSI-1 and legacy `rtools` engine (no C++ binary, `pyradiomics` or `pysera` dependency)<br>• 100% IBSI-SUV v3.1 PET parity, GTV-based ROI selection (`roi_select`/`seg_label`), `qradiomics.shape` (`AHSN`, `spic6`), pair manifests, registration, longitudinal contour QC and Nextflow orchestration; the full feature list is in the [IBSI and reproducibility details](/qradiomics/ibsi-and-reproducibility-details/#v0911-feature-highlights) |
| **2. Multi-Agent Orchestrator & Portable Compute** | **[`nexus-lite`](/nexus-lite/)** (`v0.7.0`) | **MIT**<br>[GitHub](https://github.com/choilab-jefferson/nexus.lite) · [PyPI](https://pypi.org/project/nexus-lite/) · [DOI](https://doi.org/10.5281/zenodo.24735437) | Zero-server Python stdlib kernel: file-based message bus, `agent run`, `pyexec` persistent Python kernel, detached jobs with step ledgers (Linux & macOS), ballots, a PHI refusal gate, zero-preinstall remote compute and 8 Colab notebooks. Details in the [nexus-lite post](/nexus-lite/), [team sketch](/nexus-lite/multi-agent-team-and-imaging/) and [herdr workspace walkthrough](/posts/2026-12-20-herdr-lite-loom-agent-workspace/) |
| **3. Sandboxed Leaf-Agent Binary** | **[`loom`](/loom/)** (`nexus.loom` `v0.7.0`) | **MIT**<br>[GitHub](https://github.com/choilab-jefferson/nexus.loom) · [Releases](https://github.com/choilab-jefferson/nexus.loom/releases) · [DOI](https://doi.org/10.5281/zenodo.24734832) | Zero-dependency Go binary: one budgeted, traced agent run per task with a JSON result and exit codes, file-tool confinement, `--output-schema` validation, `--max-repeat-calls` loop guard, `loom serve` loop mode and `--phi` local-only endpoints. Details in the [loom post](/loom/), [harness guide](/loom/harness-integration/) and [herdr workspace walkthrough](/posts/2026-12-20-herdr-lite-loom-agent-workspace/) |
| **4. Open Curriculum, Datasets & AI Co-Pilot** | **[`medimage`](/medimage/)** (`v1.0.0`) · **[`CIR`](https://github.com/choilab-jefferson/CIR)** · **[`PathCNN`](https://github.com/mskspi/PathCNN)** · **[Medical Physics Gem](/posts/2026-05-24-announcing-gemini-gem-for-computational-medical-physics/)** | **MIT** / Open Access<br>[medimage DOI](https://doi.org/10.5281/zenodo.24732586) | • **13-chapter zero-setup Google Colab course** (`medimage`, all 13 chapters pure-Python `qradiomics` out of the box) from DICOM basics to reproducing Aerts 2014<br>• **Reproducibility Report v2.0**: reproduces **8 protocols (6 paper reproductions, 2 Aerts 2014 method re-implementations)** end-to-end with `qradiomics` alone (no MATLAB, no Docker) |

#### IBSI compliance and published-protocol reproducibility

`qradiomics` `v0.9.11` matches the IBSI-1 digital phantom (270 of 270 features), the legacy C++ `rtools` features (97 of 97) and IBSI-SUV v3.1 PET standardization (58 of 58 DRO values and 16 of 16 ACRIN 6668 series), all in pure Python. It also ships deployable pipeline bundles that reproduce 8 benchmarks (6 paper reproductions, 2 Aerts 2014 method re-implementations). The parity table and the 8-protocol reproducibility table are in **[qradiomics IBSI parity and reproducibility details](/qradiomics/ibsi-and-reproducibility-details/)**.

### C. Active Clinical Translation Highlights (2025–2026)

- **Longitudinal CBCT & Early Adaptive Lung Radiotherapy**: By replacing naive feature concatenation with CBCT-to-CT HU harmonization (`qr hu-correct`), deformable registration (`qr register`), longitudinal contour QC (`qr longitudinal`), and **hierarchical spatial-temporal progressive denoising** ([AAPM 2026 SNAP Oral `SU-315-GPD-T-25`](/posts/2026-07-06-8-abstracts-accepted-aapm-2026/)), our longitudinal CBCT trajectory fusion model was honored with the **[2026 ASTRO Annual Meeting Basic Transitional Award in Physics](/posts/2026-07-27-2026-astro-annual-meeting-abstract-award/)** (top 30 of >2,000 submissions; [*IJROBP* 126(1) S91](/posts/2026-10-01-astro-2026-abstracts-boston/)).
- **Functional Cardiac PET & 4DCT Toxicity Prediction**: Published 4DCT-ventilation/perfusion radiation pneumonitis modeling (*Radiotherapy and Oncology* 2025) and cross-cohort late-fusion cardiac PET risk stratification (*JCO CCI* 2024; ASTRO 2026 Quick Pitch Oral `S296`; AAPM 2026 `SU-315-GPD-R-23`).
- **Clinical LLMs (`TRACER`) & Automated Physics QA**: Published **[TRACER](/posts/2026-07-01-tracer-open-source-llms-cardiac-event-extraction/)** (*IJROBP* 2026, in press; featured in [*Jefferson Investigates*](/posts/2026-08-31-jefferson-investigates-features-tracer/)), extracting cardiac events across 411 EHR charts in **20–42 seconds per chart vs. ~2 hours manually**, alongside multi-tier **TG-263 RAG-LLM contour name standardization** (`AAPM 2026 SU-115-220-8`), high-risk bone metastasis LLM triage (*IJROBP* 2026 `e412`), population plan quality scoring (*IJROBP* 2026 `e231`), and vendor-agnostic treatment plan QA (`AAPM 2026 SU-315-GPD-T-1025`).

---

## 3. What We Aim to Do (Future: 2026–2030+) — Solving Contour Dependency & Scaling via Portable Compute

Looking critically at our own benchmarks and clinical deployments, two strategic priorities define our next horizon.

### Priority 1: Overcoming Contour Dependency (From Contour Hygiene to Contour-Free Clinical AI)

Our LIDC-IDRI benchmarks highlight a fundamental vulnerability of classical radiomics: moving from raw multi-reader XML contours to radiologist-curated `CIRDataset` masks shifts pathology-confirmed malignancy AUC from `0.748` to `0.868` (`+0.120` AUC). In longitudinal CBCT, fraction-to-fraction contour propagation jitter can easily mask true biological treatment response. We are tackling contour dependency across three progressive tiers:

![Three-Tier Progression Beyond Manual Contour Dependency](images/contour-robust-progression.svg)

1. **Automated Contour Standardization & Pre-Extraction QC (`qr longitudinal` & TG-263 RAG-LLM)**: Before extracting a single texture feature, `qr longitudinal` audits multi-timepoint RTSTRUCT trajectories for volume jumps, surface displacement, and contour noise, paired with our RAG-LLM pipeline for automatic TG-263 nomenclature harmonization and intraclass correlation (`ICC`) feature stability filtering.
2. **Spatial-Temporal Progressive Denoising & Boundary-Robust Shape Representations**: Rather than relying on brittle single-slice masks or heavy mesh reconstructions, we aggregate features across spatial sub-volumes and temporal fractions (`AAPM 2026 SU-315-GPD-T-25`) and develop 3D geometric descriptors (`qradiomics.shape`) and CT foundation-model compartment pooling (`qradiomics.deep`) that remain stable under minor boundary perturbations.
3. **Direct Diagnostic-to-Treatment (Contour-Free) AI**: At the earliest multidisciplinary tumor board consult, simulation CT and manual target/OAR contours do not yet exist. We are advancing **contour-free SBRT dose and toxicity prediction directly from pre-treatment diagnostic PET/CT scans** (AAPM 2024 & 2025), enabling rapid treatment risk assessment before manual contouring begins.

### Priority 2: "Data-Stay, Pipeline-Go" — Sharing Portable Pipelines and Secured Compute Environments

In multi-institutional oncology research, asking hospitals to export raw DICOM archives and EHR text is a major bottleneck. **Code assets and portable execution environments are orders of magnitude easier, faster, and safer to distribute than raw patient data.**

Instead of centralizing sensitive data, our architecture is built around **shipping the pipeline and a self-contained, secured computing environment directly to the data**:

![Data-Stay, Pipeline-Go: Portable Pipeline and Secured Compute Architecture](images/pipeline-to-data-architecture.svg)

- **For Open Science & Education**: Anyone can launch our 8 **[nexus-lite](/nexus-lite/)** Colab notebooks, both `qradiomics v0.9.11` Colab notebooks (**[LUNG1 survival](https://colab.research.google.com/github/choilab-jefferson/qradiomics/blob/main/examples/lung1_survival_colab.ipynb)** & **[IBSI-1 digital phantom](https://colab.research.google.com/github/choilab-jefferson/qradiomics/blob/main/examples/ibsi1_phantom_colab.ipynb)**), or all 13 pure-Python **[medimage](/medimage/)** chapters in a browser with zero local setup—sharing the **entire pre-configured compute environment alongside the pipeline**.
- **For Multi-Center Clinical Collaboration**: Partner institutions keep raw patient imaging and EHRs inside their own firewall. Using `scripts/kickoff.sh`, containerized runners, and **[loom](/loom/)** (`--phi` local-only model confinement + strict workspace sandboxing), collaborators deploy our standardized pipelines locally on their own hardware or HPC cluster and share only verified, de-identified summary metrics and calibrated models.

### Priority 3: Principled Multi-Modal AI Embeddings & Autonomous Clinical Physics QA

Building on our selection for the **[NCI AI Embeddings Innovation Lab](/posts/2026-07-27-selected-nci-ai-embeddings-innovation-lab/)** (*"AI Embeddings for Next-Gen Cancer Diagnostics"*, July 2026), we are fusing interpretable imaging biomarkers (`qradiomics`), histopathology, biological pathways (`PathCNN`), and LLM-extracted EHR trajectories (`TRACER`) into unified multi-modal diagnostic embeddings—orchestrated by self-auditing AI agents (`nexus-lite` + `loom`) for reproducible oncology research and automated clinical physics QA.

---

## Explore the Ecosystem

All public packages, reproducible cohort bundles, and educational courses are available today:

- **QRadiomics CLI (`v0.9.11`, MIT):** [Overview](/qradiomics/) · [IBSI and reproducibility tables](/qradiomics/ibsi-and-reproducibility-details/) · [GitHub (`choilab-jefferson/qradiomics`)](https://github.com/choilab-jefferson/qradiomics) · [PyPI (`pip install qradiomics`)](https://pypi.org/project/qradiomics/) · [DOI: 10.5281/zenodo.24734701](https://doi.org/10.5281/zenodo.24734701)
- **nexus-lite Multi-Agent Orchestrator (`v0.7.0`, MIT):** [Overview](/nexus-lite/) · [Team and imaging sketch](/nexus-lite/multi-agent-team-and-imaging/) · [Demos and 8 Colab Notebooks](/nexus-lite/demos-and-colab/) · [GitHub (`choilab-jefferson/nexus.lite`)](https://github.com/choilab-jefferson/nexus.lite) · [PyPI (`pip install nexus-lite`)](https://pypi.org/project/nexus-lite/) · [DOI: 10.5281/zenodo.24735437](https://doi.org/10.5281/zenodo.24735437)
- **loom Sandboxed Leaf-Agent CLI (`v0.7.0`, MIT):** [Overview](/loom/) · [Harness guide](/loom/harness-integration/) · [Reference](/loom/reference/) · [GitHub (`choilab-jefferson/nexus.loom`)](https://github.com/choilab-jefferson/nexus.loom) · [Prebuilt Binaries](https://github.com/choilab-jefferson/nexus.loom/releases) · [DOI: 10.5281/zenodo.24734832](https://doi.org/10.5281/zenodo.24734832)
- **medimage 13-Chapter Colab Course (`v1.0.0`, MIT):** [Course Guide](/medimage/) · [GitHub (`choilab-jefferson/medimage`)](https://github.com/choilab-jefferson/medimage) · [DOI: 10.5281/zenodo.24732586](https://doi.org/10.5281/zenodo.24732586)
- **Datasets & Domain AI Assistant:** [CIR / CIRDataset](https://github.com/choilab-jefferson/CIR) · [PathCNN](https://github.com/mskspi/PathCNN) · [Computational Medical Physicist Gemini Gem](/posts/2026-05-24-announcing-gemini-gem-for-computational-medical-physics/)
- **About the CHOI Lab & Director Profile:** [About the Lab](/about/) · [Wookjin Choi, Ph.D.](/profile/) · [Open-Source Projects Index](/projects/2016-08-27-open-source-projects/)

---

## Acknowledgements

- **Google**: Supported through **[Google Antigravity for Science](https://antigravity.google/use-cases/science/)**.
- **Anthropic**: Supported through the **[Claude Team Plan for Scientists](https://claude.com/programs/team-plan-for-scientists)** program.

---

*Computational Healthcare & Oncology Informatics (CHOI) Lab, Department of Radiation Oncology, Sidney Kimmel Medical College at Thomas Jefferson University* · [Wookjin Choi, Ph.D.](/profile/) · MIT License
