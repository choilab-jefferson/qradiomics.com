---
title: "qradiomics: CLI, Python API, Shape and rtools Reference"
date: "2026-11-28T09:10:00.000-05:00"
lastmod: "2026-12-01T21:00:00.000-05:00"
categories:
  - "news"
  - "research"
  - "open-source"
  - "research-tools"
tags:
  - "QRadiomics"
  - "Radiomics"
  - "Python"
  - "CLI"
  - "Shape"
  - "Spiculation"
  - "Workflow"
description: "The qr command reference, the Python API, qradiomics.shape, the native rtools engine, repository layout and bundled pattern templates for qradiomics v0.9.10."
aliases:
  - /posts/2026-11-28-qradiomics-cli-and-api-reference/
---

Part of the **[qradiomics](/qradiomics/)** documentation. It is the reference part: commands, the Python API, shape analysis, the `rtools` engine, repository layout and pattern templates, plus the lineage of the three earlier codebases.

## Background: three earlier projects, unified

`qradiomics` is the modern Python successor of three earlier Choi Lab radiomics codebases. The MATLAB pipelines, the ITK / Ruffus C++ tools, and the Docker-based screening workflow are distilled here into a single self-contained Click CLI built on `numpy`, `scipy`, `SimpleITK`, `scikit-learn`, and `lifelines` (with optional comparison adapters for `PyRadiomics` and `PySERA`):

| Earlier project | Stack | Role | This repo |
|---|---|---|---|
| [taznux/lung-image-analysis](https://github.com/taznux/lung-image-analysis) | MATLAB · MIT | LIDC-IDRI nodule detection / segmentation / characterization | superseded |
| [taznux/radiomics-tools](https://github.com/taznux/radiomics-tools) | C++/Python (ITK, Ruffus) · MIT | DICOM tools, GrowCut segmentation, feature extraction pipeline | its `FeatureExtraction` binary is ported to native Python as the `rtools` engine (`qr extract --engine rtools`; ITK Python not required, supports both IBSI-1 standardization and legacy C++-exact extraction simultaneously, while `rtools_backend="cxx"` keeps the binary for parity checks); DICOM tools/GrowCut remain superseded |
| [choilab-jefferson/LungCancerScreeningRadiomics](https://github.com/choilab-jefferson/LungCancerScreeningRadiomics) | MATLAB / Python · GPL-3.0 | LIDC + LUNGx end-to-end screening workflow with AutoML | superseded (this repo re-implements the open subset under MIT in pure Python) |

The AHSN shape descriptor pipeline (CMPB 2014) and the spiculation quantification pipeline (CMPB 2021, companion to [choilab-jefferson/CIR](https://github.com/choilab-jefferson/CIR)) are re-integrated in `qradiomics.shape`. The longitudinal CBCT / delta-radiomics workflows (ASTRO / AAPM 2026) will be released here after publication.

## Command Reference

| Command | Stage | Purpose |
|---|---|---|
| `qr tcia download` | data | Bulk-download a TCIA collection (multi-process + progress) |
| `qr anonymize` | data | Strip PHI from a DICOM tree (DICOM PS3.15 Annex E) |
| `qr convert dicom-series` | data/image | DICOM CT/MR → NRRD; PT auto-routes through IBSI-SUV v3.1 conversion (`--pet-suv-ibsi-strict`, `--pet-suv-norm`, Enhanced PET) |
| `qr convert rtstruct` | data/image | DICOM RTSTRUCT contour → label NRRD (case-insensitive ROI or GTV-first tier list via `--roi-candidates 'GTV\|ITV\|CTV'`) |
| `qr convert manifest-from-dir` | data | Glob image+mask pairs into a manifest CSV |
| `qr preprocess` | image | bbox crop + isotropic resample per (image, mask) row |
| `qr register` | image | Rigid / affine / deformable registration (`--backend {sitk,plastimatch,elastix}`, `--stages`) and Scenario C mask transfer |
| `qr hu-correct` | image | Histogram-match CBCT to a reference CT |
| `qr longitudinal` | image/QC | Longitudinal RTSTRUCT session pairing, contour trajectory, outlier flags, validity checks, surface displacement & noise (`{sessions,trajectory,flags,validity,surface,noise,run}`) |
| `qr select validate` | data | Validate 13-col `.parquet`/`.csv` image-label pair manifest (`--check-paths`) |
| `qr extract` | features | Multi-engine feature extraction → `features.csv` (pure-Python `rtools` IBSI-1 + legacy default everywhere since `v0.9.9`; `--case` fan-out; `--engine pyradiomics`/`pysera` opt-in comparison) |
| `qr shape extract` | features | AHSN + spiculation (`v0.9.8+` cMCF defaults) + 3D solid-core remodeling & contour-set descriptors |
| `qr delta` | features | DeltaPair (A - B) + trend slope per patient across timepoints |
| `qr results merge` | features | `features.csv` + `clinical.csv` → `analysis_ready.csv` (with `--pairs` & `--coverage` audit table) |
| `qr analyze survival` | modeling | Univariate Cox proportional hazards |
| `qr analyze classify` | modeling | Univariate logistic regression |
| `qr analyze importance` | modeling | Random-forest + permutation (+ optional SHAP) |
| `qr ml train` | modeling | CV Cox / logistic + leakage-safe corr/univariate selection |
| `qr ml predict` | modeling | Apply a trained model to new features |
| `qr ml evaluate` | modeling | Hold-out evaluation report (c-index / AUC) |
| `qr bench` | modeling | Multi-model classification benchmark (`LR/SVM/ExtraTrees/RF/GBM/MLP/XGB/LGBM/FLAML/TPOT`), nested CV + HPO + external test + Youden's-J threshold calibration |
| `qr workflow plan` | assembly | Generate a multi-step plan from a template |
| `qr workflow show` | assembly | Inspect a plan's steps and variables |
| `qr workflow scaffold` | assembly | Render a plan as standalone shell script (`-e nextflow\|prefect` deprecated in `v0.9.8+`) |
| `qr workflow run` | assembly | Execute a plan (`inline` default executor, or `--executor nextflow` driving packaged `nf/main.nf`) |
| `qr pattern list` / `search` | meta | Browse bundled pattern templates |
| `qr config get` / `set` | meta | User preferences in `~/.qradiomics/config.yaml` |

## Python API: atomic core

Every CLI command is a thin wrapper around a re-usable Python API. Pure-Python `qradiomics.feature.rtools` runs with zero `pyradiomics` dependency; the `qradiomics.atomic.build_extractor` / `run_extractor` helpers remain available when optional `pyradiomics` is installed.

```python
from qradiomics.atomic import (
    load_image_and_mask, preprocess_pair,
    extract_features,                     # native pure-Python engine (or optional pyradiomics)
    build_extractor, run_extractor,       # optional PyRadiomics wrapper
    register_pair, resample_to_fixed, histogram_match_hu,
)
from qradiomics.feature.rtools import extract_features as extract_rtools
from qradiomics.atomic.morphology import (
    binary_erode_mm, binary_dilate_mm, distance_shell_mask,
)
from qradiomics.atomic.denoise_subspace import denoise_feature_matrix
from qradiomics.deep import compartment, pooling
from qradiomics.contract import validate_feature_table
from qradiomics.data_model import (
    Cohort, Patient, TreatmentCourse, Study,
    ImageSeries, RTStructureSet, ROI,
    AtomicUnit, Modality, StudyType,
    save_cohort, load_cohort,
)
from qradiomics.manifest import flatten_cohort, read_manifest, write_manifest
from qradiomics.delta import DeltaPair, compute_delta, compute_trend
from qradiomics.io.dicom import read_pet_suv

# Zero-dependency pure-Python extraction: IBSI-1 (270) + legacy rtools (97)
feats_ibsi = extract_rtools("planCT.nrrd", "Heart-label.nrrd", label=1, ibsi=True, bin_width=25.0)
feats_legacy = extract_rtools("planCT.nrrd", "Heart-label.nrrd", label=1, feature_select="2isgcr")

# Optional PyRadiomics multi-image extraction (~1409 features when pyradiomics is installed)
image, mask = load_image_and_mask("planCT.nrrd", "Heart-label.nrrd")
cropped_img, cropped_msk = preprocess_pair(image, mask, pad_mm=20, resample_mm=1.0)
# extractor = build_extractor(image_types=["Original", "LoG", "Wavelet"])
# features = run_extractor(extractor, cropped_img, cropped_msk)
```

### Hierarchical cohort model

`qradiomics.data_model` mirrors the canonical 5–6 level hierarchy used across the Choi-Lab ecosystem:

```
Cohort → Patient → TreatmentCourse → Study → ImageSeries / RTStructureSet → ROI
                       (optional)
```

Diagnostic-only cohorts omit `TreatmentCourse` and attach `Study` directly to `Patient`. `flatten_cohort()` walks the tree and produces a list of `AtomicUnit`s, one per (image, mask) pair, which becomes the manifest CSV consumed by `qr extract`.

```python
cohort = Cohort(cohort_id="lng-cbct")
patient = Patient(patient_id="P001")
course = TreatmentCourse(course_id="rt1", fractions=30, prescription_dose_gy=60.0)
study = Study(study_id="S-week4", timepoint="week4", relative_day=28)
study.series["CBCT"] = ImageSeries(series_id="CBCT-w4",
    image_path="/data/CBCT_w4.nrrd", modality=Modality.CBCT, image_tag="CBCT-w4")
rs = RTStructureSet(rtstruct_id="rs", referenced_series_uid="...")
rs.rois["GTV"] = ROI(roi_id="GTV", mask_path="/data/GTV-label.nrrd",
                     mask_tag="manual", mask_image_tag="CBCT-w4")
study.structure_sets["rs"] = rs
course.studies[study.study_id] = study
patient.treatment_courses[course.course_id] = course
cohort.patients[patient.patient_id] = patient

units = flatten_cohort(cohort)         # list[AtomicUnit]
write_manifest(units, "manifest.csv")  # canonical 10-column schema
save_cohort(cohort, "cohort.yaml")     # full graph persistence
```

## Shape Analysis: `qradiomics.shape`

Python re-implementations of published Choi-Lab 3D geometric pipelines, plus 3D solid-core remodeling and contour-set geometry:

**2014 CMPB: AHSN pulmonary nodule detection**

```python
from qradiomics.shape import (
    surface_elements,         # Hessian eigendecomp + per-voxel normals (§2.2.1)
    detect_candidates,        # Multi-scale Sato/Li dot enhancement (§2.2.2)
    ahsn, AHSNConfig,         # Angular Histogram of Surface Normals (§2.3.1)
    wall_eliminate,           # Iterative wall detection / elimination (§2.3.2)
    make, make_all,           # Synthetic 3D lung phantoms for testing
)
```

**2021 CMPB: Spiculation quantification (`v0.9.8+` cMCF defaults: `n_param_iter=12`, `spic_a`, `spic_b`, `roundness`)** (companion to [CIR](https://github.com/choilab-jefferson/CIR))

```python
from qradiomics.shape import (
    voxel_to_mesh,                 # marching cubes → triangular mesh
    spherical_parameterization,    # cotangent-Laplacian → unit sphere (n_param_iter=12 default)
    area_distortion,               # per-vertex log-area distortion
    detect_peaks,                  # negative-distortion peaks = spike candidates
    spiculation_features,          # Np / Na / Nl / Na_att / s1 / s2 / spic_a / spic_b / roundness
    spiculation_from_voxel,        # one-shot mask → SpiculationFeatures
)
```

**3D Solid-Core Remodeling & Longitudinal Contour-Set Geometry (`v0.9.6+`)**

```python
from qradiomics.shape import solid_remodeling, contour_set
```

See `tests/shape/` for end-to-end usage on analytic shapes (sphere / spiked-sphere / phantoms).

## Native Pure-Python `rtools` Engine & Self-Contained IBSI-1 Support (`qradiomics.feature.rtools`, `v0.9.10`)

In **`v0.9.10`** (building on the pure-Python port in `v0.9.7+` and default engine switch in `v0.9.9`), pure-Python `rtools` is the **default extraction engine everywhere** (`qr extract`, `FeatureExtractionConfig`, all bundled pattern templates, and Nextflow configs), and the legacy C++ `FeatureExtraction` binary from [`taznux/radiomics-tools`](https://github.com/taznux/radiomics-tools) (ITK 5.1.2) is completely ported to pure Python (`numpy` + `scipy`, with `SimpleITK` for image I/O only). Neither ITK Python nor a compiled C++ binary is required, and **`qradiomics` supports IBSI-1 feature extraction natively without depending on `pyradiomics` or `pysera`**. In our standard research workflows, we extract **both IBSI-1 standardized features and legacy `rtools` features simultaneously** (and optionally pass `--engine pyradiomics` / `pysera` alongside when cross-engine comparison is needed).

- **Self-Contained IBSI-1 Standardization (`ibsi=True` / `rtools_ibsi=True`)**: Implements the IBSI-1 reference manual definitions directly inside `qradiomics`, intensity statistics (`stat_*`, 18 features), voxel-based morphology (`morph_vol_approx`, `morph_pca_*`), GLCM (`cm_*`, 25 features), and GLRLM (`rlm_*`, 16 features), across all **six IBSI aggregation modes** (`2D_avg`, `2D_comb`, `2_5D_avg`, `2_5D_comb`, `3D_avg`, `3D_comb`) with fixed bin size (`bin_width`) or fixed bin number (`bin_number`, default 64) discretization, verified against the IBSI-1 digital phantom (`tests/fixtures/ibsi1_digital_phantom.json`, `tests/test_rtools_ibsi.py`).
- **Simultaneous Legacy C++-Exact Extraction (`ibsi=False`)**: `feature_text()` and `extract_features()` reproduce the legacy C++ binary's output line-for-line across all six families (`2 i g s c r`: largest-slice 2D, intensity statistics, geometry, shape statistics, GLCM, and GLRLM), preserving 100% continuity with prior CHOI Lab studies (`rtools_backend="cxx"` retains optional parity-check execution against the compiled C++ binary via `tests/test_rtools_parity.py`).

```python
from qradiomics.feature.rtools import extract_features, feature_text

# Extract both IBSI-1 standardized features and legacy C++-exact rtools features in pure Python
feats_ibsi = extract_features("CT.nrrd", "GTV-label.nrrd", label=1, ibsi=True, bin_width=25.0)
feats_legacy = extract_features("CT.nrrd", "GTV-label.nrrd", label=1, feature_select="2isgcr", number_of_bins=64)
feats_combined = {**feats_ibsi, **feats_legacy}
```

## Repository Layout

```
qradiomics/
├── __init__.py              # exposes PatternLoader, RadiomicsExtractor, __version__ (0.9.10)
├── cli/                     # Click CLI (qr / qradiomics / qrdx)
│   ├── main.py
│   ├── config_io.py
│   ├── commands/            # extract, results, analyze, config_cmd, register, longitudinal, bench, ...
│   └── pattern/             # list, match
├── pattern_loader.py        # YAML pattern templates → Pydantic models
├── extractor.py             # PyRadiomics / PySERA / rtools multi-engine wrapper
├── rtools_extractor.py      # Synchronous rtools extractor (python | ibsi | cxx backends)
├── feature/
│   └── rtools/              # Native pure-Python port of radiomics-tools FeatureExtraction + IBSI-1
│       ├── extractor.py     # Pure-Python pipeline (2 i g s c r families)
│       ├── firstorder.py    # Geometry & intensity statistics
│       ├── shape.py         # 3D / 2D shape & principal moments
│       ├── texture.py       # GLCM & GLRLM texture matrices
│       ├── ibsi.py          # Opt-in IBSI-1 profile (stat_*, morph_*, cm_*, rlm_* across 6 aggregations)
│       ├── parity.py        # C++ binary parity verification helpers
│       └── _itk.py          # ITK physical-space / index geometry helpers
├── shape/                   # Published shape pipelines (re-implementation)
│   ├── hessian.py           # 2014 §2.2.1: Hessian + surface elements
│   ├── detection.py         # 2014 §2.2.2: multi-scale Sato/Li dot filter
│   ├── ahsn.py              # 2014 §2.3.1: AHSN descriptor
│   ├── wall_elim.py         # 2014 §2.3.2: iterative wall elimination
│   ├── mesh_utils.py        # 2021: voxel → mesh + geometry primitives
│   ├── spiculation.py       # 2021: spherical param + Na/Nl/Na_att/s1/s2
│   ├── solid_remodeling.py  # 3D solid-core remodeling descriptors
│   ├── contour_set.py       # Longitudinal contour-set geometry
│   └── phantoms.py          # Synthetic 3D lung phantoms for testing
└── data/
    ├── templates/           # pattern YAMLs (ct_default, nsclc_survival, ...)
    ├── pyradiomics/         # per-pattern PyRadiomics extractor configs
    └── schema/              # pattern-template JSON schema

tests/                       # pytest suite (including IBSI-1 phantom & rtools parity tests)
CHANGELOG.md
LICENSE                      # MIT
pyproject.toml
```

## Bundled Pattern Templates

All five shipped patterns default to the pure-Python `rtools` extraction engine as of `v0.9.9+`:

| `pattern_id` | Description |
|---|---|
| `ct-default` | Plain CT, single timepoint, `rtools` default |
| `pet-default` | PET imaging with IBSI-SUV normalization, `rtools` default |
| `standard-radiomics` | Multi-modality generic radiomics, `rtools` default |
| `survival-analysis` | Cox + RSF + KM, time-to-event task, `rtools` default |
| `nsclc-survival` | NSCLC CT GTV (`rtools` default; `--engine pyradiomics` opt-in for LoG+Wavelet+Square/Sqrt/Log) |

Drop a new `*.yaml` into `qradiomics/data/templates/` to add a study; `qr pattern list` picks it up automatically.

