---
title: "qradiomics v0.9.11: IBSI Parity and Reproduction of 8 Protocols"
date: "2026-11-28T08:20:00.000-05:00"
lastmod: "2026-12-01T21:00:00.000-05:00"
categories:
  - "news"
  - "research"
  - "open-source"
  - "ai"
  - "research-tools"
tags:
  - "QRadiomics"
  - "Radiomics"
  - "Reproducibility"
  - "IBSI-SUV"
  - "Lung Cancer"
  - "PET"
description: "qradiomics v0.9.11 IBSI-1 and IBSI-SUV v3.1 parity tables plus end-to-end reproduction of 8 radiomics protocols against published benchmarks."
aliases:
  - /posts/2026-11-28-qradiomics-ibsi-and-reproducibility-details/
---

Part of the **[qradiomics](/qradiomics/)** documentation. It holds the `qradiomics` validation tables: IBSI parity and reproduction of 8 protocols (6 paper reproductions, 2 Aerts 2014 method re-implementations). For the full four-layer stack see the [CHOI Lab ecosystem overview](/ecosystem/).

## Self-contained pure-Python IBSI compliance (`qradiomics v0.9.11`)

With `qradiomics` (`v0.9.11` on PyPI, [doi:10.5281/zenodo.24734701](https://doi.org/10.5281/zenodo.24734701)), pure-Python `rtools` is the default engine everywhere, and **`qradiomics` satisfies both IBSI-1 and IBSI-SUV v3.1 natively in pure Python without depending on `pyradiomics` or `pysera`**, while simultaneously extracting legacy C++-exact `rtools` features and keeping `pyradiomics`/`pysera` strictly opt-in comparison engines:

| IBSI Standard / Profile | Pure-Python Module | Reference Benchmark | Verified Parity (`v0.9.11`) |
| :--- | :--- | :--- | :--- |
| **IBSI-1 Standardized Features (`ibsi=True`)** | `qradiomics.feature.rtools.ibsi` | IBSI-1 Digital Phantom (`18` `stat_*` + `6` `morph_*` + `150` `cm_*` + `96` `rlm_*` across all 6 IBSI aggregations) | **270 / 270 (100%)** (`±1e-3`) |
| **Simultaneous Legacy `rtools` Features (`ibsi=False`)** | `qradiomics.feature.rtools` | Compiled ITK C++ `FeatureExtraction` binary (`2D`, intensity, geometry, shape, GLCM, GLRLM) | **97 / 97 (100%)** C++-exact (`367` combined with IBSI-1) |
| **IBSI-SUV v3.1 PET Standardization** | `qradiomics.io.dicom.pet_suv` | IBSI-SUV v3.1 Digital Reference Objects + ACRIN 6668 clinical PET (`BW`, `LBM`, `LBMJAMES128`, `LBMJANMA`, `IBW`, `BSA`) | **58 / 58 (100%)** DROs (`±1e-4`) + **16 / 16 (100%)** clinical series |

## End-to-end reproducibility across 8 protocols

Rather than validating pipeline runtime alone, `qradiomics` ships deployable pipeline bundles (`pipelines/lung1/`, `pipelines/nsclc_cetuximab/`, `pipelines/lidc_idri/`, `pipelines/acrin_heart/`) that quantitatively reproduce 8 benchmarks (6 paper reproductions, 2 Aerts 2014 method re-implementations) out of the box:

| Benchmark Study | Cohort | Protocol | `qradiomics` Result | Published Reference |
| :--- | :--- | :--- | :--- | :--- |
| **Aerts 2014** (*Nat Commun*, method re-impl.) | TCIA Lung1 (n = 419) | 4-feature Cox PH, 5-fold CV | **c-index `0.579 ± 0.028`** | n/a (internal CV) |
| **Aerts 2014** (transfer, method re-impl.) | Lung1 → NSCLC-Cetuximab (n = 459, GTV-based ROI) | 4-feature signature transfer | **c-index `0.554`** (`[0.519, 0.590]`; GTV-only `0.564`) | n/a |
| **Choi & Choi 2014** (*CMPB*) | LIDC-IDRI (1,018 scans, 33,108 candidates) | 180-D `AHSN` + patient-grouped 5-fold CV | **AUC `0.727 ± 0.005`** | `0.85–0.93` |
| **Choi et al. 2018** (*Med Phys*) | LIDC-IDRI (4,248 nodules) | `radiomics50` (1,409 → top 50) | **AUC `0.872 ± 0.010`** | `0.83–0.95` |
| **Choi et al. 2021** (*CMPB*, `spic6`) | LIDC-IDRI (4,248 nodules) | 6 interpretable spiculation features (`spic6`) | **AUC `0.816 ± 0.006`** | `0.80–0.85` (Exact) |
| **Choi et al. 2021** (*CMPB*, LIDC-PM) | LIDC Pathology-Confirmed (n = 72, 474 nodules) | `radiomics+spic` on `CIRDataset` masks | **AUC `0.868 ± 0.039`** | `0.85` (Exceeds) |
| **Choi et al. 2021 / 2022** (LUNGx External) | LIDC (4,248) → LUNGx (73 size-matched) | `radiomics50` + 10-patient calibration | **AUC `0.756`** | `0.76` (Exact) |
| **Choi et al. 2024** (*JCO CCI*) | TJU pre-RT → ACRIN 6668 / HeartCB post-RT | `rtools` + PyRadiomics cardiac FDG-PET uptake | **Accuracy `0.80 / 0.78`** | `0.80 / 0.78` (Exact) |

## v0.9.11 feature highlights

The layer-1 entry in the ecosystem overview, in full:

- Unifies all 3 legacy MATLAB/C++ repos into 100% pure Python (`pip install qradiomics`)
- **Self-contained native IBSI-1 & legacy `rtools` default engine (`qradiomics.feature.rtools`)**: default extraction engine everywhere since `v0.9.9` (zero C++/ITK binary or `pyradiomics`/`pysera` dependency), extracting **IBSI-1 standardized features** (6 IBSI aggregations, verified on the IBSI-1 digital phantom) and **legacy C++-compatible features simultaneously**
- **GTV-based ROI selection & multi-segment NRRD support (`v0.9.10`)**: `qradiomics.io.roi_select` and `qradiomics.io.seg_label` enforce `GTV → ITV/MIP GTV → CTV` target selection (`qr convert rtstruct --roi-candidates 'GTV|ITV|CTV'`) and refuse PTV targets; ships `CITATION.cff` with Zenodo Concept DOI [10.5281/zenodo.24734701](https://doi.org/10.5281/zenodo.24734701)
- **Opt-in resampling, object-level rows & PET orientation fix (`v0.9.11`)**: `qr extract --resample <mm>` resamples for every engine (`--resample 0` forces the native grid; without the flag `rtools`/`pysera` output is unchanged), an optional manifest `object_id` column keys rows on (`patient_id`, `object_id`), the PET reader (`read_pet_suv`) orders slices along the true slice normal for sagittal, coronal and oblique series, and the new `qradiomics.roi_hash` module exposes the ROI hash definitions
- **100% IBSI-SUV v3.1 PET parity** (58/58 DRO + 16/16 ACRIN 6668) + `qradiomics.shape` (`AHSN`, cMCF `spic6` defaults in `v0.9.8+`)
- Strictly opt-in `pyradiomics` & `pysera` adapters extracted alongside `rtools` for multi-engine cross-comparison (`--engine rtools,pyradiomics,pysera`)
- Contracted `.parquet`/`.csv` **pair manifests** (`qr select validate`), deformable registration (`sitk`, `plastimatch`, `elastix`), `qr hu-correct`, `qr longitudinal` contour QC, `qr delta`, `qr bench` ML suite, and zero-dependency **`inline` + packaged Nextflow (`qr workflow run --executor nextflow`)** orchestration
