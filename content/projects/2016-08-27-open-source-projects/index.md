---
title: "Open source projects"
date: "2026-05-20T22:00:40.000-04:00"
lastmod: "2026-12-01T21:00:00.000-05:00"
summary: "Active and legacy open-source projects from the CHOI Lab."
aliases:
  - /portfolio/open-source-projects/
description: "CHOI Lab open-source software, datasets, and courses: qradiomics CLI, nexus-lite, loom, medimage Colab course, CIRDataset, and PathCNN."
---

This page summarizes active and legacy open-source software, datasets, and educational resources from the **[CHOI Lab](/about/)**. For a full synthesis of how our stack evolved from foundational 3D medical image analysis (2012–2023) and our AAPM 2025 pipeline into today's unified ecosystem—and how we use portable pipelines and secured compute environments (**"Data-Stay, Pipeline-Go"**) to enable multi-center collaboration—see **[The CHOI Lab Open-Source Ecosystem Overview](/ecosystem/)**.

## Active Flagship Ecosystem

| Layer | Project | Version & License | Links | Primary Role |
| :--- | :--- | :--- | :--- | :--- |
| **1. Domain CLI & Standardized Library** | **[`qradiomics`](/qradiomics/)** | `v0.9.10` · **MIT** | [GitHub](https://github.com/choilab-jefferson/qradiomics) · [PyPI](https://pypi.org/project/qradiomics/) · [DOI](https://doi.org/10.5281/zenodo.24734701) · [Docs](/qradiomics/) | Unified Python radiomics CLI (`qr`): TCIA automation, DICOM/RTSTRUCT/Enhanced PET conversion, GTV-based ROI selection (`roi_select`), `qr select validate` pair manifests, **pure-Python `rtools` default everywhere (IBSI-1 + legacy) & IBSI-SUV v3.1 PET parity** (`qradiomics.feature.rtools` & `pet_suv`, with `pyradiomics` and `pysera` strictly opt-in), simultaneous **IBSI-1 + legacy `rtools` extraction**, deformable registration (`sitk`, `plastimatch`, `elastix`), `qr longitudinal` contour QC, 3D shape (`AHSN`, cMCF `spic6` defaults in `v0.9.8+`), `inline` & packaged Nextflow (`--executor nextflow`) workflows, and reproduction of **8 protocols (6 paper reproductions, 2 Aerts 2014 method re-implementations)** |
| **2. Multi-Agent Orchestrator & Portable Compute** | **[`nexus-lite`](/nexus-lite/)** | `v0.5.3` · **MIT** | [GitHub](https://github.com/choilab-jefferson/nexus.lite) · [PyPI](https://pypi.org/project/nexus-lite/) · [DOI](https://doi.org/10.5281/zenodo.24735437) · [Post](/nexus-lite/) | Colab-ready, zero-server Python multi-agent kernel (dependency-free stdlib PTYs `nexus_lite.pty` with `pty ls`/`attach` and Google Drive FUSE `/tmp` socket fallback, file-native Bus `nexus_lite.filebus` + rebuildable `lite.db` index & `bus wait`, 3-tier memory `stm`/`mtm`/`ltm`, `agent run` & `LoomAdapter.serve()` loop mode, `pyexec` persistent Python kernel, `ballot` voting, kernel `Store` + `artifacts export|push|pull|verify`, `xrun`-parity detached `job` (`--mem-max`, `--notify`)/ledgers on Linux & macOS, parallel swarms, role pipelines, `NEXUS_SENSITIVITY=phi` local Ollama routing, zero-preinstall Colab/sandbox remote compute & Agent PCs, and **7 PyPI-direct Google Colab notebooks**) |
| **3. Sandboxed Leaf-Agent Binary** | **[`loom`](/loom/)** | `v0.6.0` · **MIT** | [GitHub](https://github.com/choilab-jefferson/nexus.loom) · [Releases](https://github.com/choilab-jefferson/nexus.loom/releases) · [DOI](https://doi.org/10.5281/zenodo.24734832) · [Post](/loom/) | Zero-dependency (Go 1.22+ stdlib only) single-agent leaf CLI with workspace and `--tools`/glob confinement, shared-workspace per-file locks, multi-turn `loom.context.v1` piping, persistent `loom serve` file-bus loop mode (`pkg/filebus`), allowlisted commands with timeout clamping, background `job_*` tools, shell-less `run_readonly`, hard budgets + per-model context budgets (`--model-config`) + tool-result compaction, `--output-schema` validation, `--max-repeat-calls` loop guard, `--phi` local-only model confinement, and 93-test IBSI radiomics verification |
| **4. Open Curriculum** | **[`medimage`](/medimage/)** | `v1.0.0` · 13 Chapters · **MIT** | [GitHub](https://github.com/choilab-jefferson/medimage) · [DOI](https://doi.org/10.5281/zenodo.24732586) · [Post](/medimage/) | Free, zero-setup Google Colab course in quantitative medical image analysis from DICOM fundamentals to reproducing Aerts 2014 |
| **5. Benchmark Dataset & Spiculation** | **[`CIR` / `CIRDataset`](https://github.com/choilab-jefferson/CIR)** | 966 Nodules · Open Access | [GitHub](https://github.com/choilab-jefferson/CIR) · [Zenodo `6762573`](https://zenodo.org/records/6762573) · [arXiv](https://arxiv.org/abs/2206.14903) | Clinically interpretable lung nodule radiomics (conformal 3D spiculation and lobulation) and the *MICCAI* 2022 radiologist QA/QC'd dataset (883 LIDC-IDRI + 83 LUNGx nodules) |
| **6. Domain AI Assistant** | **[Medical Physics Gem](/posts/2026-05-24-announcing-gemini-gem-for-computational-medical-physics/)** | Gemini Gem · Free | [Announcement](/posts/2026-05-24-announcing-gemini-gem-for-computational-medical-physics/) | Specialized AI co-pilot for medical image computing, radiation dosimetry, protocol QA, Monte Carlo modeling, and authoring `qradiomics` pipelines |

---

### [qradiomics](/qradiomics/)

Unified Python radiomics CLI (`qr`) and library for end-to-end workflows (DICOM & Enhanced PET conversion, pair manifests, IBSI-1 & IBSI-SUV v3.1 PET normalization, native pure-Python `rtools` engine with `pyradiomics` strictly optional, deformable registration, longitudinal contour QC, 3D shape descriptors, `inline` & packaged Nextflow orchestration, and survival/ML benchmarking).

- Repo: [github.com/choilab-jefferson/qradiomics](https://github.com/choilab-jefferson/qradiomics) · PyPI: [qradiomics](https://pypi.org/project/qradiomics/) (`pip install qradiomics`) · DOI: [10.5281/zenodo.24734701](https://doi.org/10.5281/zenodo.24734701)
- Version: `0.9.10` · License: MIT
- Status: actively maintained

### [nexus-lite](/nexus-lite/)

Colab-ready, zero-server Python multi-agent orchestration kernel and scientific workflow suite (dependency-free stdlib PTYs `nexus_lite.pty` with `pty ls`/`attach` and Google Drive FUSE `/tmp` socket fallback, file-native Bus `nexus_lite.filebus` + rebuildable `lite.db` index & `bus wait`, 3-tier memory `stm`/`mtm`/`ltm`, `agent run` & `LoomAdapter.serve()` loop mode, `pyexec` persistent Python kernel, `ballot` voting, `xrun`-parity detached `job` (`--mem-max`, `--notify`)/ledgers on Linux & macOS, parallel swarms, role pipelines, peer-to-peer A2A review loops, zero-preinstall Colab/sandbox remote compute, Colab Agent PCs, local Ollama GPU/CPU swarms, and 7 PyPI-direct Google Colab notebooks).

- Repo: [github.com/choilab-jefferson/nexus.lite](https://github.com/choilab-jefferson/nexus.lite) · PyPI: [nexus-lite](https://pypi.org/project/nexus-lite/) (`pip install nexus-lite`) · DOI: [10.5281/zenodo.24735437](https://doi.org/10.5281/zenodo.24735437)
- Version: `0.5.3` · License: MIT
- Status: actively maintained

### [loom](/loom/)

Zero-dependency (Go stdlib only) sandboxed single-agent leaf CLI with workspace and `--tools`/glob confinement, shared-workspace per-file locks, multi-turn `loom.context.v1` piping (`--context-in`/`--context-out`), persistent `loom serve` file-bus loop mode (`pkg/filebus`, zero SQLite), allowlisted command execution with timeout clamping (`--max-cmd-timeout`), background `job_*` tools, shell-less `run_readonly`, hard turn/token/deadline budgets + tool-result compaction, `--output-schema` validation, `--max-repeat-calls` loop guard, `--phi` local-model enforcement, resumable JSONL traces, and 93-test IBSI radiomics verification with `nexus-lite`.

- Repo: [github.com/choilab-jefferson/nexus.loom](https://github.com/choilab-jefferson/nexus.loom) · DOI: [10.5281/zenodo.24734832](https://doi.org/10.5281/zenodo.24734832)
- Version: `0.6.0` · License: MIT
- Status: actively maintained

### [medimage](/medimage/)

Free, 13-chapter hands-on Google Colab course in quantitative medical image analysis, covering DICOM fundamentals, CT/MR body composition, PET SUV, radiomics extraction, and end-to-end study reproduction.

- Repo: [github.com/choilab-jefferson/medimage](https://github.com/choilab-jefferson/medimage) · DOI: [10.5281/zenodo.24732586](https://doi.org/10.5281/zenodo.24732586)
- Version: `1.0.0` · License: MIT
- Status: actively maintained

## Legacy (superseded by qradiomics)

### [Lung Cancer Screening Radiomics](../2022-06-10-lung-cancer-screening-radiomics/)

Earlier end-to-end screening workflow on LIDC-IDRI and LUNGx with AutoML components.

- Repo: [github.com/choilab-jefferson/LungCancerScreeningRadiomics](https://github.com/choilab-jefferson/LungCancerScreeningRadiomics)
- Status: no longer maintained

### [Radiomics Tools](../2016-07-23-radiomics-tools/)

C++/Python (ITK, Ruffus) radiomics pipeline including DICOM/RT handling and feature extraction. Its `FeatureExtraction` engine has been completely ported to pure Python (`qradiomics.feature.rtools`) in [`qradiomics`](/qradiomics/) (`v0.9.10`, where `rtools` is the default engine everywhere), supporting simultaneous **IBSI-1** and legacy C++-exact feature extraction without external C++/ITK dependencies.

- Repo: [github.com/taznux/radiomics-tools](https://github.com/taznux/radiomics-tools)
- Status: superseded by [`qradiomics`](/qradiomics/) (`qradiomics.feature.rtools`)

### [Lung Image Analysis Framwork](../2016-08-27-lung-image-analysis-framwork/)

MATLAB framework for pulmonary nodule detection and characterization on CT.

- Repo: [github.com/taznux/lung-image-analysis](https://github.com/taznux/lung-image-analysis)
- Status: no longer maintained

## Related

### [PathCNN](../2022-06-10-pathcnn/)

Interpretable CNN for survival prediction and pathway analysis in glioblastoma.

- Repo: [github.com/mskspi/PathCNN](https://github.com/mskspi/PathCNN)
