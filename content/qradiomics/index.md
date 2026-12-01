---
title: "QRadiomics: Radiomics Research CLI"
date: "2026-05-17T20:31:21.000-04:00"
lastmod: "2026-11-28T11:30:00.000-05:00"
categories:
  - "research"
tags:
  - "Radiomics"
  - "Python"
  - "CLI"
  - "IBSI-1"
  - "Nextflow"
  - "Workflow"
  - "Lung"
  - "NSCLC"
  - "Survival"
  - "Spiculation"
  - "Shape"
  - "TCIA"
  - "DICOM"
  - "PET"
  - "IBSI-SUV"
  - "Nexus-Lite"
  - "Loom"
aliases:
  - /portfolio/qradiomics/
  - /projects/2026-05-17-qradiomics/
description: "QRadiomics (v0.9.9): open-source pure-Python CLI for reproducible IBSI-1 and IBSI-SUV v3.1 radiomics, DICOM conversion, Nextflow pipelines, and survival ML."
schema: "software"
schemaFeatures: "DICOM and Enhanced PET conversion, pair manifests (qr select validate), self-contained pure-Python IBSI-1 (rtools) and IBSI-SUV v3.1 PET standardization with zero mandatory PyRadiomics/C++ dependencies, simultaneous IBSI-1 and legacy feature extraction with optional PyRadiomics/PySERA cross-comparison, deformable registration (SimpleITK, Plastimatch, Elastix), longitudinal contour QC, conformal cMCF 3D shape descriptors (AHSN, spic6, solid-core remodeling), packaged Nextflow and inline workflow orchestration, survival analysis and multi-model ML benchmarking"
layout: "project"
project:
  name: "qradiomics"
  version: "0.9.9"
  source: "pypi"
  live_id: "qradiomics"
  tagline: "A command-line toolkit for reproducible radiomics, from DICOM to features to survival models."
  install: "pip install qradiomics"
  note: "Python 3.11 or newer. The default feature engine needs no compiler."
  links:
    - label: "GitHub"
      url: "https://github.com/choilab-jefferson/qradiomics"
    - label: "PyPI"
      url: "https://pypi.org/project/qradiomics/"
    - label: "Lung1 survival in Colab"
      url: "https://colab.research.google.com/github/choilab-jefferson/qradiomics/blob/main/examples/lung1_survival_colab.ipynb"
  artifact_title: "qr extract, and the IBSI-1 phantom it is checked against"
  artifact: |
    $ qr extract -m manifest.csv -o features.csv

    IBSI-1 digital phantom, reference values
    feature                 value
    stat_mean               2.15
    stat_var                3.05
    stat_skew               1.08
    stat_kurt              -0.355
    stat_median             1.00
    stat_max                6.00
    morph_pca_elongation    0.816
    cm_joint_entr_2D_avg    2.05
  artifact_note: "An excerpt of the published IBSI-1 reference values for the digital phantom, not the literal CLI output. The rtools engine reproduces 270 of 270 phantom features."
  gives:
    - t: "IBSI-1 and IBSI-SUV v3.1"
      d: "A pure-Python engine that matches the IBSI-1 digital phantom and the PET SUV reference objects."
    - t: "DICOM to model in one tool"
      d: "Convert DICOM and RTSTRUCT, validate pair manifests, extract features, merge clinical data and fit survival and machine-learning models."
    - t: "Workflows"
      d: "Generate and run multi-step pipelines from the same commands, inline or with Nextflow."
    - t: "Shape and spiculation"
      d: "cMCF shape descriptors, including the spiculation biomarkers."
    - t: "Ready for agents"
      d: "JSON output and structured errors, plus an agent skill shipped in the repository."
  steps:
    - t: "Install the package."
      cmd: "pip install qradiomics"
    - t: "Check that the pair manifest is valid."
      cmd: "qr select validate pairs.parquet"
    - t: "Extract features for every pair."
      cmd: "qr extract -m manifest.csv -o features.csv"
    - t: "Join the clinical table."
      cmd: "qr results merge -f features.csv -c clinical.csv -o analysis_ready.csv"
    - t: "Fit survival models."
      cmd: "qr analyze survival -i analysis_ready.csv"
  deeper:
    - t: "Lung1 end to end"
      url: "/posts/2026-11-28-qradiomics-lung1-end-to-end/"
      d: "From TCIA DICOM to a ranked Cox model, one command at a time."
    - t: "Workflows and agents"
      url: "/posts/2026-11-28-qradiomics-workflows-and-agents/"
      d: "Pipeline assembly, agentic radiomics and the AI-agent skill."
    - t: "Reproducibility and validation"
      url: "/posts/2026-11-28-qradiomics-reproducibility-and-validation/"
      d: "Published-paper reproduction, validated cohorts and per-family IBSI parity."
    - t: "IBSI parity summary tables"
      url: "/posts/2026-11-28-qradiomics-ibsi-and-reproducibility-details/"
      d: "Parity and reproduction of 8 protocols (6 paper reproductions, 2 Aerts 2014 method re-implementations)."
    - t: "CLI and API reference"
      url: "/posts/2026-11-28-qradiomics-cli-and-api-reference/"
      d: "Commands, Python API, shape analysis and repository layout."

---

**License:** MIT · **Python:** 3.11+ · **Version:** 0.9.9 · **Repo:** [choilab-jefferson/qradiomics](https://github.com/choilab-jefferson/qradiomics) · **PyPI:** [qradiomics](https://pypi.org/project/qradiomics/)

- **LUNG1 (NSCLC-Radiomics) Survival Reproduction Colab Notebook (`examples/lung1_survival_colab.ipynb`):**  
  [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/choilab-jefferson/qradiomics/blob/main/examples/lung1_survival_colab.ipynb)
- **IBSI-1 Digital Phantom Parity (`270/270`) Colab Notebook (`examples/ibsi1_phantom_colab.ipynb`):**  
  [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/choilab-jefferson/qradiomics/blob/main/examples/ibsi1_phantom_colab.ipynb)
- **QRadiomics + MedImage Multi-Agent Colab Notebook (`nexus-lite v0.5.1`):**  
  [![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/qradiomics_medimage_colab_demo.ipynb)

> **Self-contained pure-Python IBSI-1 and IBSI-SUV v3.1 radiomics, with `rtools` as the default engine everywhere (`v0.9.9`).**
> `qradiomics` is the active successor to three earlier Choi Lab radiomics codebases:
> [taznux/radiomics-tools](https://github.com/taznux/radiomics-tools),
> [taznux/lung-image-analysis](https://github.com/taznux/lung-image-analysis), and
> [choilab-jefferson/LungCancerScreeningRadiomics](https://github.com/choilab-jefferson/LungCancerScreeningRadiomics).
> The pure-Python `rtools` engine (`qradiomics.feature.rtools`, using `numpy` + `scipy` with `SimpleITK` for image I/O only) reaches **IBSI-1 `270/270` phantom parity** and also extracts the `97` legacy C++-compatible features in the same run. With `qradiomics.io.dicom.pet_suv` (**IBSI-SUV v3.1**), `qradiomics` is IBSI compliant out of the box without `pyradiomics` or `pysera`, which stay strictly opt-in comparison engines.

## What it does

`qr` does two things equally well:

1. **Atomic tasks**: validate pair manifests, convert DICOM, extract features, merge clinical outcomes (with pair/coverage guards), and fit models. Each is a single command, files in / files out.
2. **Workflow assembly**: generate, mutate, and run multi-step pipelines (`plan.json`) from those atomic tasks. `qr workflow run` defaults to the zero-dependency `inline` executor and switches to the packaged Nextflow pipeline with `--executor nextflow`.

The data flow has four stages (`data → image → features → modeling`), and one `qr workflow plan` call instantiates the whole chain:

```bash
# Atomic tasks
qr convert dicom-series / rtstruct / manifest-from-dir
qr select  validate pairs.parquet                              # 13-col image-label pair manifest gate
qr extract        -m manifest.csv -o features.csv              # defaults to pure-Python rtools
qr results merge  -f features.csv -c clinical.csv --pairs pairs.parquet -o analysis_ready.csv
qr analyze {survival,classify,importance} -i analysis_ready.csv ...
qr ml {train,predict,evaluate} ...

# Workflow assembly
qr workflow plan -t dicom_to_ml -d <cohort> -c <clinical> --engine rtools -o plan.json
qr workflow run  plan.json                                      # inline executor (default)
qr workflow run  plan.json --executor nextflow --profile slurm  # packaged nf/main.nf with -resume
```

Key capabilities:

- **Reproducible extraction:** IBSI-1 `270/270` phantom parity plus `97/97` C++-exact legacy features, and IBSI-SUV v3.1 PET normalization (`58/58` DROs, `16/16` ACRIN 6668 series).
- **Reproduced papers:** 8 benchmarks (6 paper reproductions, 2 Aerts 2014 method re-implementations) run out of the box from shipped pipeline bundles.
- **Shape biomarkers:** `qradiomics.shape` with `AHSN` descriptors and cMCF `spic6` spiculation features.
- **Data handling:** TCIA download, DICOM and RTSTRUCT conversion, pair manifests, deformable registration and longitudinal contour QC.
- **Modeling:** Cox PH and survival analysis, classification, and an ML benchmark suite.

## IBSI compliance in short

Both standards are met natively in pure Python. The IBSI-1 digital phantom is reproduced at `270/270` (`18` intensity statistics, `6` morphology, `150` GLCM and `96` GLRLM features across all six aggregation modes, within `±1e-3`), and the legacy `rtools` profile at `97/97` against the compiled ITK C++ `FeatureExtraction` binary, `367` features combined. IBSI-SUV v3.1 PET normalization (`BW`, `LBM`, `LBMJAMES128`, `LBMJANMA`, `IBW`, `BSA`) matches `58/58` digital reference objects (`±1e-4`) and `16/16` ACRIN 6668 clinical series. The per-family table is in the [reproducibility post](/posts/2026-11-28-qradiomics-reproducibility-and-validation/), and `pyradiomics` and `pysera` remain strictly opt-in comparison engines that fail fast with install instructions when requested without those packages.

## Background

`qradiomics` distills the MATLAB pipelines, the ITK / Ruffus C++ tools and the Docker-based screening workflow of the three earlier codebases into one self-contained Click CLI built on `numpy`, `scipy`, `SimpleITK`, `scikit-learn` and `lifelines`. The `FeatureExtraction` binary of `radiomics-tools` is ported to native Python as the `rtools` engine, and the AHSN shape descriptor (CMPB 2014) and spiculation quantification (CMPB 2021, companion to [choilab-jefferson/CIR](https://github.com/choilab-jefferson/CIR)) live in `qradiomics.shape`. The lineage table is in the [reference post](/posts/2026-11-28-qradiomics-cli-and-api-reference/).

## Reproduced results and cohorts

The shipped pipeline bundles (`pipelines/lung1/`, `pipelines/nsclc_cetuximab/`, `pipelines/lidc_idri/`, `pipelines/acrin_heart/`) reproduce 8 benchmarks (6 paper reproductions, 2 Aerts 2014 method re-implementations), for example the Choi 2021 `spic6` spiculation features on LIDC-IDRI (AUC `0.816 ± 0.006` against `0.80–0.85`) and the LUNGx external test (AUC `0.756` against `0.76`). The pipeline is validated end to end on three TCIA public cohorts: NSCLC-Radiomics (LUNG1), NSCLC-Cetuximab and ACRIN-NSCLC-FDG-PET. Ready-to-run scripts for each cohort live in [`examples/`](https://github.com/choilab-jefferson/qradiomics/blob/main/examples/README.md). The full tables, methods harness and verified pipelines are in the [reproducibility post](/posts/2026-11-28-qradiomics-reproducibility-and-validation/).

## Install

```bash
pip install qradiomics              # core CLI + native pure-Python rtools (C++-exact & IBSI-1) + IBSI-SUV v3.1 PET
pip install qradiomics[rtstruct]    # plus rt-utils for `qr convert rtstruct`
pip install qradiomics[elastix]     # plus itk-elastix for `qr register --backend elastix`
pip install qradiomics[pysera]      # optional: PySERA extraction engine (`qr extract --engine pysera`)
```

Python 3.11 or newer is required. The install takes well under a minute with no compiler, because the default engine needs only `numpy`, `scipy` and `SimpleITK`. On environments with an existing scientific stack, ensure `numpy>=2.0` so `pyarrow` handles `.parquet` pair manifests cleanly. `pyradiomics` and `pysera` are optional comparison engines (`qr extract --engine rtools,pyradiomics,pysera`). After install, `qr`, `qradiomics`, and `qrdx` are on `$PATH`. For development, clone the repo and run `pip install -e .`, or use the one-line kick-off:

```bash
curl -sSL https://raw.githubusercontent.com/choilab-jefferson/qradiomics/main/scripts/kickoff.sh | bash
```

## Quick start

The shortest path to a result is the LUNG1 Colab notebook above. From a terminal, once DICOM is converted to NRRD and a manifest exists:

```bash
qr extract -m manifest.csv -o features.csv
qr results merge -f features.csv -c clinical.csv -o analysis_ready.csv
qr analyze survival -i analysis_ready.csv
```

The [Lung1 end-to-end post](/posts/2026-11-28-qradiomics-lung1-end-to-end/) starts from nothing: it pulls DICOM from TCIA, converts it, extracts features, joins the clinical table and reports the Cox PH ranking.

## Learn and extend

- **[medimage](/posts/2026-08-04-introducing-medimage/)** is Choi Lab's free, 13-chapter Colab course in quantitative medical image analysis. Chapters 5, 9, 11, 12 and 13 run `qradiomics` directly, and Chapter 13 reproduces the Aerts 2014 NSCLC-Radiomics result end to end. No install is required.
- **Agents:** `qr` has JSON output and structured errors, so it works as the engine of a radiomics agent. The repo ships an agent skill (`.claude/skills/qradiomics/`, mirrored in `.agents/skills/qradiomics/`), and the multi-agent Colab demo uses **[nexus-lite](/nexus-lite/)** (`v0.5.1`) and **[loom](/loom/)**. The agent flow in Colab is: install `qradiomics>=0.9.9` and `nexus-lite>=0.5.0` from PyPI, run `nexus_lite.colab.ensure_env()`, then `qr select validate` → `qr extract` → `qr results merge` → `qr analyze survival` with no external daemons or C++ builds. Details are in the [workflows and agents post](/posts/2026-11-28-qradiomics-workflows-and-agents/).

## Details

- [DICOM conversion, IBSI-SUV PET standardization and the Lung1 end-to-end example](/posts/2026-11-28-qradiomics-lung1-end-to-end/)
- [Workflow orchestration, workflow assembly, agentic radiomics and the AI-agent skill](/posts/2026-11-28-qradiomics-workflows-and-agents/)
- [Published-paper reproduction, validated cohorts, verified pipelines and per-family IBSI parity](/posts/2026-11-28-qradiomics-reproducibility-and-validation/)
- [IBSI parity and reproduction of 8 protocols (6 paper reproductions, 2 Aerts 2014 method re-implementations) (summary tables)](/posts/2026-11-28-qradiomics-ibsi-and-reproducibility-details/)
- [CLI command reference, Python API, shape analysis, the rtools engine, repository layout, pattern templates and the three earlier projects](/posts/2026-11-28-qradiomics-cli-and-api-reference/)

## Citing

If you use this CLI in published work, please cite the Choi Lab radiomics papers below together with the relevant upstream cohort or reference standard (such as IBSI-1, the NSCLC-Radiomics cohort, or PyRadiomics when using `--engine pyradiomics`):

- **IBSI-1 Reference Standard**: Zwanenburg A, Vallières M, Abdalah MA, et al. *The Image Biomarker Standardization Initiative: Standardized Quantitative Radiomics for High-Throughput Image-based Phenotyping.* Radiology 2020; 295(2):328-338. [doi:10.1148/radiol.2020191145](https://doi.org/10.1148/radiol.2020191145)
- **PyRadiomics (when using `--engine pyradiomics`)**: van Griethuysen JJM, Fedorov A, Parmar C, et al. *Computational Radiomics System to Decode the Radiographic Phenotype.* Cancer Research 2017; 77(21):e104-e107. [doi:10.1158/0008-5472.CAN-17-0339](https://doi.org/10.1158/0008-5472.CAN-17-0339)
- **NSCLC-Radiomics (TCIA LUNG1)**: Aerts HJWL, Velazquez ER, Leijenaar RTH, et al. *Decoding tumour phenotype by noninvasive imaging using a quantitative radiomics approach.* Nature Communications 2014; 5:4006. [doi:10.1038/ncomms5006](https://doi.org/10.1038/ncomms5006)

If you build on the lung-screening lineage that this CLI grew out of, please additionally cite:

- Choi W, Oh JH, Riyahi S, Liu C-J, Jiang F, Chen W, White C, Rimner A, Mechalakos JG, Deasy JO, Lu W. *Radiomics analysis of pulmonary nodules in low-dose CT for early detection of lung cancer.* Medical Physics 2018; 45(4):1537-1549. [doi:10.1002/mp.12820](https://doi.org/10.1002/mp.12820)
- Choi W, Nadeem S, Riyahi S, Deasy JO, Tannenbaum A, Lu W. *Reproducible and Interpretable Spiculation Quantification for Lung Cancer Screening.* Computer Methods and Programs in Biomedicine 2021; 200:105839. [doi:10.1016/j.cmpb.2020.105839](https://doi.org/10.1016/j.cmpb.2020.105839)
- Choi WJ, Choi TS. *Automated pulmonary nodule detection based on three-dimensional shape-based feature descriptor.* Computer Methods and Programs in Biomedicine 2014; 113(1):37-54. [doi:10.1016/j.cmpb.2013.08.015](https://doi.org/10.1016/j.cmpb.2013.08.015)
- Choi W, Werner-Wasik M, Siglin J, et al. *Heart Radiomics for the Early Detection of Cardiac Toxicity in Non–Small-Cell Lung Cancer.* JCO Clinical Cancer Informatics 2024; 8:e2300241. [doi:10.1200/CCI.23.00241](https://doi.org/10.1200/CCI.23.00241). The Appendix C 3-class FDG uptake-pattern protocol (TJU prePT → ACRIN/HeartCB postPT external validation) is reproduced on top of the public `qradiomics.feature.rtools` postPT-auto extractor.

## Authors and Acknowledgements

- [**Wookjin Choi**](https://github.com/taznux): overall architecture, CLI design, pattern templates
- [**Pradeep Bhetwal**](https://github.com/Pradeepbhetwal): survival analysis on the LUNG1 cohort
- **Google**: Supported through **[Google Antigravity for Science](https://antigravity.google/use-cases/science/)**
- **Anthropic**: Supported through the **[Claude Team Plan for Scientists](https://claude.com/programs/team-plan-for-scientists)** program
- *Choi Lab, Department of Radiation Oncology, Sidney Kimmel Medical College at Thomas Jefferson University*

## License

MIT; see [LICENSE](https://github.com/choilab-jefferson/qradiomics/blob/main/LICENSE).
