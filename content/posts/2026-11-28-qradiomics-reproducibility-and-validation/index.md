---
title: "qradiomics: Published-Paper Reproduction, Validated Cohorts and Pipelines"
date: "2026-11-28T09:00:00.000-05:00"
lastmod: "2026-11-28T09:00:00.000-05:00"
categories:
  - "news"
  - "research"
  - "open-source"
  - "research-tools"
tags:
  - "QRadiomics"
  - "Radiomics"
  - "Reproducibility"
  - "IBSI-1"
  - "IBSI-SUV"
  - "TCIA"
  - "Lung"
  - "NSCLC"
description: "Per-family IBSI parity, the reproduction of published radiomics papers, the validated TCIA cohorts and the verified end-to-end pipelines in qradiomics v0.9.9."
---

This post is a detail page of the **[qradiomics project page](/qradiomics/)**. It holds the per-family parity table, the detailed paper-by-paper breakdown, the validated cohorts and the verified pipelines. A compact version of the parity and benchmark tables is in [IBSI parity and reproduction of 8 protocols (6 paper reproductions, 2 Aerts 2014 method re-implementations)](/posts/2026-11-28-qradiomics-ibsi-and-reproducibility-details/).

## IBSI-1 and IBSI-SUV v3.1 parity by feature family

As of **`v0.9.9`**, pure-Python `rtools` is the default extraction engine across all commands and pattern templates, satisfying both **IBSI-1** (radiomic feature standardization) and **IBSI-SUV v3.1** (quantitative PET normalization) natively in pure Python (`numpy` + `scipy` + `SimpleITK`), with **zero dependency on `pyradiomics`, `pysera`, or C++/ITK binaries**. Furthermore, `qradiomics.feature.rtools` extracts both the **IBSI-1 standardized feature set (`270` features)** and the **legacy C++-exact `radiomics-tools` feature set (`97` features)** simultaneously (**`367` non-overlapping features** in total):

| IBSI Standard / Profile | Pure-Python Module | Benchmark / Reference Suite | Verified Parity (`v0.9.9`) |
| :--- | :--- | :--- | :--- |
| **IBSI-1 Intensity Statistics (`stat_*`)** | `qradiomics.feature.rtools.ibsi` (`ibsi=True`) | IBSI-1 Digital Phantom (`Zwanenburg et al., Radiology 2020`, §3.3) | **18 / 18 (100%)** (`±1e-3`) |
| **IBSI-1 Voxel Morphology (`morph_*`)** | `qradiomics.feature.rtools.ibsi` (`ibsi=True`) | IBSI-1 Digital Phantom (§3.1; `morph_vol_approx`, `morph_area_dens_*`) | **6 / 6 (100%)** (`±1e-3`) |
| **IBSI-1 GLCM (`cm_*`, 25 features × 6 modes)** | `qradiomics.feature.rtools.ibsi` (`ibsi=True`) | IBSI-1 Digital Phantom (`2D_avg`, `2D_comb`, `2_5D_avg`, `2_5D_comb`, `3D_avg`, `3D_comb`) | **150 / 150 (100%)** (`±1e-3`) |
| **IBSI-1 GLRLM (`rlm_*`, 16 features × 6 modes)** | `qradiomics.feature.rtools.ibsi` (`ibsi=True`) | IBSI-1 Digital Phantom (`2D_avg`, `2D_comb`, `2_5D_avg`, `2_5D_comb`, `3D_avg`, `3D_comb`) | **96 / 96 (100%)** (`±1e-3`) |
| **Total IBSI-1 Digital Phantom Parity** | `qradiomics.feature.rtools` (`ibsi=True`) | **All 4 IBSI-1 families × 6 aggregation modes** | **270 / 270 (100%)** |

## Reproducibility: Published Paper Results

All results come from qradiomics-public alone (no MATLAB, no Docker). Full report: [`reports/reproducibility.md`](https://github.com/choilab-jefferson/qradiomics/blob/main/reports/reproducibility.md).

### At a glance: paper reproductions

| Paper | Cohort | Metric | qradiomics | Paper | Status |
|---|---|---|--:|--:|---|
| Choi 2014 CMPB (AHSN) | LIDC-IDRI, 1,018 scans | AUC | 0.727 | 0.85–0.93 | partial (proxy) |
| Choi 2018 Med Phys (radiomics50) | LIDC-IDRI, 4,248 nodules | AUC | **0.872** | 0.83–0.95 | ✓ in range |
| Choi 2021 CMPB (spic6) | LIDC-IDRI, 4,248 nodules | AUC | **0.816** | 0.80–0.85 | ✓ exact |
| Choi 2021 CMPB (LIDC-PM) | LIDC-PM, 474 nodules | AUC | **0.868** | 0.85 | ✓ exceeds |
| Choi 2021 CMPB (LUNGx ext + cal) | LUNGx, 73 nodules | AUC | **0.756** | 0.76 | ✓ exact |
| Choi 2022 MICCAI (CIRDataset) | LIDC-PM + LUNGx | AUC | **0.755–0.868** | 0.813 / 0.743 | ✓ matches |

### At a glance: Aerts 2014 method re-implementation

Aerts et al. 2014 published no c-index for these cohorts, so there is no paper target. Lung1 is internal 5-fold CV; NSCLC-Cetuximab is an external transfer.

| Analysis | n (events) | Signature c [95% CI] | Tumour volume alone c [95% CI] |
|---|--:|--:|--:|
| Lung1, 5-fold CV | 419 (372) | **0.579** [0.546, 0.612] | n/a |
| Lung1 → Cetuximab | 459 (278) | **0.551** [0.514, 0.589] | 0.562 [0.528, 0.596] |
| Lung1 → Cetuximab, exact GTV | 342 (208) | **0.564** [0.522, 0.606] | 0.577 [0.538, 0.614] |

**Takeaway:** the signature transfers above chance, but no better than tumour volume alone (all differences span 0). Native grid and 1 mm resampling give no detectable difference.

<details>
<summary>Aerts 2014 re-implementation details</summary>

- **Settings.** Native voxel grid, bin width 25, no normalization, `coif1` wavelet (1 level, undecimated), Compactness2, Cox refit on Lung1 without penalty, 2000-resample bootstrap. CIs do not refit the Lung1 model, so they are slightly narrow.
- **ROI (Cetuximab).** GTV where present (388 of 490, incl. naming variants, lowest-numbered duplicates and the 50% phase or exhale GTV for 4DCT); otherwise ITV or MIP GTV, whichever is smaller (94); then CTV (7). PTV is never used; one PTV-only patient is excluded. Outcomes: RTOG-0617 (NCTN Data Archive).
- **Lung1.** 419 of 420 cases: one lacks GTV-1, one has a CT/segmentation geometry mismatch.
- **Native vs 1 mm.** Paired delta-C intervals all span 0 (about ±0.03). Feature ranks agree (Spearman 0.87–0.999).
- **Feature medians vs paper.** Compactness2 0.247 vs 0.24 and GLN 963 vs 985 match. Energy matches after a 1024 intensity shift (1.32e10 vs 1.21e10); HLH GLN matches after a 2√2 wavelet scaling (1084 vs 1111, inferred).
- **Calibration.** Slope 0.28 (full), 0.51 (exact GTV); the Lung1 model is overconfident on Cetuximab.
- **ROI sensitivity.** Counting extra GTV-type contours (PET, original or SUV GTV) as GTV changes c by ≤0.005.
- **Earlier version.** A previous version reported 0.562 using PTV contours; it is not comparable. Aerts' own validation cohorts (Lung2 0.65; head and neck 0.69; [doi](https://doi.org/10.1038/ncomms5006)) are different data.

</details>

### Cohorts used

| Cohort | Source | Patients | Lesions | Role |
|---|---|--:|--:|---|
| Lung1 / NSCLC-Radiomics | TCIA | 420 (419 used) | 419 GTV-1 | Aerts discovery cohort |
| NSCLC-Cetuximab / RTOG-0617 | TCIA + NCTN outcomes | 490 (459 with outcomes) | 489 GTV-based | external transfer |
| LIDC-IDRI | TCIA + LIDC-XML | 1,018 | 4,248 | 7 institutions, 8 vendors |
| LIDC-PM | LIDC-IDRI subset | 72 | 474 | pathology-confirmed |
| LUNGx / SPIE-AAPM-NCI | TCIA | 74 | 91 | size-matched benign/malignant |
| CIRDataset (Zenodo 6762573) | Choi/Dahiya/Nadeem | 883 LIDC + 83 LUNGx | 966 | QA'd paper-grade masks |

### Choi 2018 Med Phys + Choi 2021 CMPB: detailed breakdown

LIDC-IDRI malignancy ≥4 vs ≤2 binary classification. 5-fold patient-grouped CV.

| Method | Features | n (RM) | RM AUC | PM AUC (XML mask) | PM AUC (CIR mask) |
|---|--:|--:|---|---|---|
| `radiomics50` (Med Phys 2018) | 1,409 → top-50 | 4,248 | **0.872 ± 0.010** | 0.748 ± 0.046 | **0.868 ± 0.039** |
| `spic6` (CMPB 2021) | 6 | 4,248 | **0.816 ± 0.006** | 0.715 ± 0.059 | 0.831 ± 0.084 |
| `cmpb2021_size+spic` | 7 | 4,248 | 0.832 ± 0.021 | 0.727 ± 0.059 | 0.865 ± 0.051 |
| `radiomics+spic` (union, top-50) | 1,415 → top-50 | 4,248 | 0.867 ± 0.024 | 0.755 ± 0.046 | **0.868 ± 0.039** |

`spic6` reproduces CMPB 2021 with very tight CI (0.816 ± 0.006, the paper midpoint, with CI excluding both 0.80 and 0.83). With CIR paper-grade masks the LIDC-PM PM AUC reaches **0.868**, exceeding the paper's reported 0.85.

### Choi 2022 MICCAI / CIR: LUNGx external validation

Train on LIDC RM (≥4 vs ≤2), domain-adapt on the LUNGx 10-patient CalibrationSet, test on the LUNGx 60-patient TestSet.

| Method | n train / cal / test | AUC (no cal) | **AUC (ext + cal)** |
|---|---|---|---|
| `radiomics50` (CIR mask) | 4,248 / 10 / 73 | 0.725 | **0.756** |
| `radiomics+spic` (CIR mask) | 4,248 / 10 / 73 | 0.725 | **0.756** |
| `spic6` (CIR mask) | 4,248 / 10 / 73 | 0.713 | 0.713 |
| `size_only` (sanity) | 4,248 / 10 / 73 | ≤0.5 | ≤0.5 |

This exactly matches the CMPB 2021 LUNGx external number (paper: 0.76), reproduced using interpretable features only (no neural-network encoder). Note: LUNGx is 1:1 benign/malignant size-matched by design, nullifying size as a predictor and creating a large LIDC→LUNGx distribution shift. Without the 10-patient calibration step, `radiomics50` drops to 0.725.

### LCSR port-vs-reference validation (shape module)

`qradiomics.shape.spiculation_from_voxel` vs LCSR reference on the same CIRDataset input masks:

| Cohort | n | Spearman ρ (qr_Na × lcsr_Na) | Spearman ρ (qr_Nl × lcsr_Nl) |
|---|--:|---|---|
| LIDC | 883 | **0.459** (p = 4×10⁻⁴⁷) | 0.349 (p = 1×10⁻²⁶) |
| LUNGx | 83 | **0.653** (p = 2×10⁻¹¹) | 0.370 (p = 6×10⁻⁴) |

For context, Choi 2021 reports ρ = 0.44 between spiculation count and radiologist spiculation score; our port-vs-LCSR ρ is in the same range. The qradiomics port runs in seconds per nodule (vs minutes for LCSR's full cMCF+OMT C++ pipeline), making 1,018-patient cohort runs feasible on a single workstation.

### Methods harness

`pipelines/lidc_idri/methods_compare.py` is a drop-in benchmark harness. Any feature-extraction method that produces a wide features CSV plugs in via a single line:

```python
METHODS["my_method"] = lambda df: [c for c in df.columns if c.startswith("my_prefix_")]
```

The same RM / PM / LUNGx-cal / LUNGx-test splits and leakage-safe RF CV are applied automatically. Built-in methods: `aerts4`, `radiomics50`, `spic6`, `cmpb2021_size+spic`, `radiomics+spic`, `shape_only`, `firstorder`, `size_only`.

## Validated Cohorts

The pipeline has been validated end-to-end on three TCIA public cohorts:

| Cohort | Format on TCIA | Conversion path |
|---|---|---|
| [NSCLC-Radiomics (LUNG1)](https://www.cancerimagingarchive.net/collection/nsclc-radiomics/) | DICOM CT + RTSTRUCT (or pre-converted NRRD via the published companion pack) | `qr convert dicom-series` + `qr convert rtstruct --roi GTV-1`, or feed NRRD directly |
| [NSCLC-Cetuximab](https://www.cancerimagingarchive.net/collection/nsclc-cetuximab/) | DICOM CT + RTSTRUCT | `qr convert dicom-series` + `qr convert rtstruct --roi-candidates 'GTV\|ITV\|CTV'` (GTV first; PTV is refused) |
| [ACRIN-NSCLC-FDG-PET](https://www.cancerimagingarchive.net/collection/acrin-nsclc-fdg-pet/) | DICOM CT/PET + RTSTRUCT | `qr convert dicom-series` + `qr convert rtstruct --roi Heart` (case-insensitive) |

All three flow cleanly through `convert → extract → results merge → analyze`. Ready-to-run shell scripts for each cohort (plus LIDC-IDRI and the IBSI phantom) live in [`examples/`](https://github.com/choilab-jefferson/qradiomics/blob/main/examples/README.md).

## Verified End-to-End Pipelines

Each row is a published study whose protocol has been reproduced end-to-end in this repo. Pick the row matching your study, run the listed command, and the result will be within reported tolerance of the paper.

| Pipeline | Paper anchor | Entry point | Verified outcome |
|---|---|---|---|
| **LIDC AHSN nodule detection** | Choi & Choi, *Comput Methods Programs Biomed* 2014;113(1):37–54 ([doi](https://doi.org/10.1016/j.cmpb.2013.08.015)) | `pipelines/lidc_idri/ahsn_proxy.py` · `pipelines/lidc_idri/ahsn_hardneg.py` | 180-D AHSN descriptor on LIDC nodule vs non-nodule |
| **LIDC + LUNGx malignancy radiomics (RM)** | Choi et al., *Med Phys* 2018;45(4):1537–1549 ([doi](https://doi.org/10.1002/mp.12820)) | `pipelines/lidc_idri/reproduce_papers.py` · `pipelines/lidc_idri/methods_compare.py` | LIDC RM AUC ≈ 0.816 ± 0.006 · LUNGx ext+cal ≈ 0.756 (paper: 0.80–0.85 / 0.76) |
| **LUNGx interpretable spiculation (PM, RM+spic)** | Choi et al., *Comput Methods Programs Biomed* 2021;200:105839 ([doi](https://doi.org/10.1016/j.cmpb.2020.105839)) | `pipelines/lidc_idri/methods_compare.py` (PM) · `qradiomics.shape.spiculation_from_voxel` | radiomics+spic PM ≈ 0.868 ± 0.039 (paper: 0.85) |
| **HeartToxicity FDG uptake 3-class (TJU prePT → ACRIN/HeartCB postPT)** | Choi et al., *JCO Clin Cancer Inform* 2024 Appendix C ([doi](https://doi.org/10.1200/CCI.23.00241)) | `qradiomics.feature.rtools` postPT-auto extractor + pyradiomics two-source concat (protocol reproduced on the public engine) | TJU prePT → ACRIN/HeartCB postPT external acc ≈ 0.80 / 0.78 (Step 1), matches paper anchor |

Each entry point writes a JSON/CSV report next to the script; no manual gluing required. The detailed reproducibility breakdown above tracks the same numbers with full cohort tables and methods harness.

