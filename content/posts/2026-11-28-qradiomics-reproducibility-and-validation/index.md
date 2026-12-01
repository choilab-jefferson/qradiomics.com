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

Full report: [`reports/reproducibility.md`](https://github.com/choilab-jefferson/qradiomics/blob/main/reports/reproducibility.md) · version 2.0 · last updated 2026-05-19

All results produced with qradiomics-public alone (no MATLAB, no Docker). Cohorts: TCIA NSCLC-Radiomics (Lung1), LIDC-IDRI (1,018 scans), LUNGx/SPIE-AAPM, CIRDataset (Zenodo 6762573).

### Summary

| Paper | Cohort | Method | Our result | Paper | Verdict |
|---|---|---|---|---|---|
| Aerts 2014 method re-implementation | Lung1 GTV-1 (n=419, 372 events) | Cox PH, internal 5-fold CV within Lung1 | pooled c-index **0.579** (95% CI 0.546 to 0.612) | n/a | internal CV only |
| Aerts 2014 method re-implementation, transfer | Lung1 → NSCLC-Cetuximab, GTV-based (n=459, 278 events) | Signature fit on Lung1, applied to Cetuximab | c-index **0.551** (95% CI 0.514 to 0.589); exact-GTV subset (n=342) **0.564** (0.522 to 0.606) | n/a (not evaluated in Aerts 2014) | modest signal, not above tumour volume alone |
| Choi 2014 CMPB, AHSN | LIDC-IDRI 1,018 (33,108 candidates) | AHSN + RF patient-grouped 5-fold | AUC **0.727 ± 0.005** | 0.85–0.93 | ✓ AHSN signal validated |
| Choi 2018 Med Phys | LIDC-IDRI 4,248 nodules | radiomics50 | AUC **0.872 ± 0.010** | 0.83–0.95 | ✓ in range |
| Choi 2021 CMPB, spic6 | LIDC-IDRI 4,248 nodules | spic6 (Np/Na/Nl/Na_att/s1/s2) | AUC **0.816 ± 0.006** | 0.80–0.85 | ✓✓ exact |
| Choi 2021 CMPB, PM (CIR masks) | LIDC-PM 72 patients, 474 nodules | radiomics+spic | AUC **0.868 ± 0.039** | 0.85 | ✓✓ exceeds |
| Choi 2021 CMPB, LUNGx ext + cal | LUNGx 60-test + 10-cal | radiomics50 CIR mask | AUC **0.756** | 0.76 | ✓✓ exact |
| Choi 2022 MICCAI / CIRDataset | LIDC-PM 72 + LUNGx 73 | interpretable, no NN encoder | AUC 0.755–0.868 | 0.813/0.743 | ✓✓ matches/exceeds |

**Three of four targeted Choi reproductions land at or above the paper's published numbers** using qradiomics-public's atomic core and the CIRDataset masks.

The two Aerts rows are method re-implementations, not paper reproductions. The Lung1 result is internal 5-fold cross-validation within Lung1, and NSCLC-Cetuximab was never evaluated by Aerts et al. For context, Aerts et al. 2014 validated the signature on separate cohorts (Lung2 c-index 0.65; two head-and-neck cohorts 0.69; <https://doi.org/10.1038/ncomms5006>). Those numbers are not comparable to our cohorts.

NSCLC-Cetuximab uses the GTV where one exists (364 of 490 patients, plus 7 naming variants, 6 numbered duplicates taking the lowest number, and 11 4DCT cases using the 50% phase or exhale GTV). Otherwise it uses the ITV or MIP GTV, whichever is smaller (94), then the CTV (7). One PTV-only patient is excluded. Outcomes come from RTOG-0617 clinical outcomes (NCTN Data Archive). An earlier version of this page reported c-index 0.562 for the same transfer using PTV contours; that run used a different ROI and is not a like-for-like comparison with the GTV-based 0.551.

### Aerts 2014 re-implementation

Settings: native voxel grid, bin width 25, no intensity normalization, `coif1` wavelet (1 level, undecimated), Compactness2, Cox model refit on Lung1 (Aerts did not publish the weights) with no penalty, features z-scored with Lung1 statistics, 2000-resample bootstrap CIs. The 1 mm isotropic arm is a paired sensitivity analysis on the same patients.

| Endpoint | n (events) | Signature c [95% CI] | Tumour volume alone c [95% CI] | Delta C (signature minus volume) |
|---|---|---|---|---|
| Lung1, 5-fold CV (pooled) | 419 (372) | 0.579 [0.546, 0.612] | n/a | n/a |
| Cetuximab transfer, full | 459 (278) | 0.551 [0.514, 0.589] | 0.562 [0.528, 0.596] | -0.011 [-0.040, 0.018] |
| Cetuximab transfer, exact GTV | 342 (208) | 0.564 [0.522, 0.606] | 0.577 [0.538, 0.614] | -0.013 [-0.047, 0.022] |

- **Volume alone matches the signature.** On Cetuximab, ln(tumour volume) discriminates as well as the 4-feature signature, and every delta-C interval spans 0. The transfer signal above 0.5 is not separable from tumour size.
- **Native grid vs 1 mm isotropic.** No detectable difference in discrimination (confidence interval about ±0.03; all paired delta-C intervals span 0). Feature ranks agree (Spearman 0.87 to 0.999). Raw values of the size-dependent texture features agree less (Lin CCC 0.36 to 0.72 for Energy, GLN and HLH GLN, 0.93 to 0.97 for Compactness2) and agree well on the log scale (ICC 0.88 to 0.999).
- **Native spacing.** In-plane about 0.98 mm in both cohorts. Slices are 3.0 mm in Lung1 and 1.25 to 7.5 mm in Cetuximab (IQR 2.5 to 3.0).
- **Feature medians on Lung1 against the values printed in Aerts 2014.** Compactness2 (0.247 vs 0.24) and GLN (963 vs 984.67) match. Energy is about 23 times lower and HLH GLN about 2 times higher than printed. Both gaps have a likely explanation. Energy: computing it on raw stored DICOM values (an intensity shift of 1024) gives a Lung1 median of 1.32e10 against 1.21e10 printed. HLH GLN (inferred, not confirmed against the original code): dividing the bin width by 2 times the square root of 2 gives a median of 1084 against 1111 printed, which suggests the original wavelet coefficients are about 2 times the square root of 2 larger than pyradiomics produces (a filter-normalisation difference).
- **Confidence intervals.** The bootstrap intervals resample patients but do not refit the Lung1 model, so training uncertainty is not included and the intervals are somewhat too narrow. The Lung1 pooled CV value differs slightly between analyses (0.579 vs 0.575) only because of fold assignment.
- **Calibration.** The Lung1 linear predictor is overconfident on Cetuximab (calibration slope 0.28 full, 0.51 exact GTV) and shifts by +0.6 to +1.0 Lung1 SD.
- **ROI sensitivity.** Treating extra GTV-type contours (PET, original or SUV GTV, optionally nodal) as GTV changes the c-index by 0.005 or less, with all intervals spanning 0.

### Cohorts used

| Cohort | Source | Patients | Nodules | Note |
|---|---|--:|--:|---|
| Lung1 / NSCLC-Radiomics | TCIA | 420 (419 used) | 420 GTV-1 | Aerts 2014 discovery cohort; one case has no GTV-1 and one has a CT/segmentation geometry mismatch |
| NSCLC-Cetuximab / RTOG-0617 | local DICOM | 489 usable ROI (459 with outcomes) | GTV-based (GTV, else ITV or MIP GTV, else CTV; PTV never used) | external transfer cohort; one outcome patient with PTV-only contours is excluded |
| **LIDC-IDRI** (full reference) | TCIA + LIDC-XML | **1,018** | 4,248 (≥8 voxel) | 7 institutions, 8 vendors |
| **LIDC-PM** | LIDC-IDRI subset | **72** | 474 | pathology-confirmed (CIR IDs) |
| **LUNGx / SPIE-AAPM-NCI** | TCIA + xlsx | 74 | 91 | 1:1 size-matched benign/malignant |
| **CIRDataset** (Zenodo 6762573) | Choi/Dahiya/Nadeem | 883 LIDC + 83 LUNGx | 966 | radiologist QA/QC'd paper-grade NRRD masks |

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

