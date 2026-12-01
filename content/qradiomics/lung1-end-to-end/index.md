---
title: "qradiomics: DICOM Conversion and the Lung1 End-to-End Example"
date: "2026-11-28T08:40:00.000-05:00"
lastmod: "2026-11-28T08:40:00.000-05:00"
categories:
  - "news"
  - "research"
  - "open-source"
  - "research-tools"
tags:
  - "QRadiomics"
  - "Radiomics"
  - "DICOM"
  - "IBSI-SUV"
  - "PET"
  - "TCIA"
  - "NSCLC"
  - "Lung"
  - "Survival"
description: "DICOM and RTSTRUCT conversion with IBSI-SUV v3.1 PET standardization, and the full TCIA NSCLC-Radiomics (Lung1) walkthrough from download to Cox PH with qradiomics v0.9.9."
aliases:
  - /posts/2026-11-28-qradiomics-lung1-end-to-end/
---

This post is a detail page of the **[qradiomics project page](/qradiomics/)**. It covers DICOM conversion with IBSI-SUV v3.1 PET standardization and the Lung1 (NSCLC-Radiomics) example that starts from nothing and ends at a Cox PH ranking. For the reference tables see [CLI and API reference](/qradiomics/cli-and-api-reference/); for orchestration see [workflows and agents](/qradiomics/workflows-and-agents/).

## DICOM conversion and IBSI-SUV v3.1 PET standardization

Many TCIA cohorts ship as DICOM (CT/PET/MR series + RTSTRUCT). Two helpers convert into the NRRD form the rest of the pipeline consumes:

```bash
# 1. CT/PET/MR DICOM series → single NRRD volume (PT auto-routes through IBSI-SUV v3.1 conversion)
qr convert dicom-series \
  -i <dataset_root>/<patient>/<study>/CT/ \
  -o <out>/<patient>_CT.nrrd

# 1b. PET DICOM series → SUV-normalized NRRD with IBSI-SUV v3.1 strict validation
qr convert dicom-series \
  -i <dataset_root>/<patient>/<study>/PT/ \
  -o <out>/<patient>_PT_SUV.nrrd \
  --pet-suv-ibsi-strict \
  --pet-suv-norm BW   # {BW, LBM, LBMJAMES128, LBMJANMA, IBW, BSA}

# 2. RTSTRUCT contour → binary label NRRD (same geometry as the reference CT)
qr convert rtstruct \
  -d <dataset_root>/<patient>/<study>/CT/ \
  -r <dataset_root>/<patient>/<study>/RTSeries/RS.<uid>.dcm \
  --roi GTV \
  -o <out>/<patient>_GTV-label.nrrd

# 3. (Optional) build a manifest by globbing image/mask pairs in a tree
qr convert manifest-from-dir \
  -d <out>/ \
  --image-glob '*_CT.nrrd' \
  --mask-glob '*-label.nrrd' \
  -o manifest.csv
```

- **IBSI-SUV v3.1 Reference Standard & Enhanced PET (`qradiomics.io.dicom.pet_suv`)**: `PT` series automatically convert to Standardized Uptake Value (SUV) following the [IBSI-SUV v3.1 standard](https://theibsi.github.io/ibsi-suv/). Supports all six IBSI body-size normalizations (`BW`, `LBM`, `LBMJAMES128`, `LBMJANMA`, `IBW`, `BSA`), **Enhanced PET (`1.2.840.10008.5.1.4.1.1.130`)** and **Legacy Converted Enhanced PET (`1.2.840.10008.5.1.4.1.1.128.1`)** multi-frame functional groups (`SharedFunctionalGroupsSequence` / `PerFrameFunctionalGroupsSequence`), vendor-aware scan-start reconstruction for `START` decay correction when `SeriesTime > AcquisitionTime` (`GE` `FrameReferenceTime`, `SIEMENS` `(0071,1022)`, and non-GE `t_ave` back-computation), and craniocaudal z-stacking via `ImagePositionPatient[2]` (`0020,0032`). Verified at **100% parity** across **58/58 IBSI-SUV Digital Reference Objects** (43/43 valid DROs within `±1e-4` tolerance + 15/15 corrupted-metadata error DROs rejected) and **16/16 clinical validation series** (including all 10 `ACRIN-NSCLC-FDG-PET` / `ACRIN 6668` series).
- **RTSTRUCT Conversion**: Uses `rt-utils` (install via `pip install qradiomics[rtstruct]`). ROI lookup is case-insensitive. The mask is auto-reshaped to the CT geometry, with a ±1-slice z-axis trim/pad when the structure set references slices outside the series.

## End-to-end Example: TCIA NSCLC-Radiomics (Lung1) from scratch

Starts from nothing: it pulls DICOM straight from TCIA, converts, extracts, joins clinical, and reports the Cox PH ranking.

```bash
# 0. One-time: install + workspace
pip install -e .[rtstruct]
export USER_DATA=/data/$USER          # ≥ 30 GB free for Lung1 (~422 patients)
mkdir -p $USER_DATA/{Lung1,Lung1-out}

# 1. DICOM pull from TCIA
qr tcia download \
  --collection NSCLC-Radiomics --modality CT \
  -o $USER_DATA/Lung1 -j 16
qr tcia download \
  --collection NSCLC-Radiomics --modality RTSTRUCT \
  -o $USER_DATA/Lung1 -j 16

# 2. DICOM → NRRD per patient: CT volume + GTV-1 binary mask
for pat in $USER_DATA/Lung1/*/; do
  pid=$(basename "$pat")
  qr convert dicom-series \
    -i  "$pat"*/CT \
    -o  "$USER_DATA/Lung1-out/${pid}_CT.nrrd"
  qr convert rtstruct \
    -d  "$pat"*/CT \
    -r  "$pat"*/RTSeries/*.dcm \
    --roi GTV-1 \
    -o  "$USER_DATA/Lung1-out/${pid}_GTV-label.nrrd"
done

# 3. Manifest
qr convert manifest-from-dir \
  -d "$USER_DATA/Lung1-out" \
  --image-glob '*_CT.nrrd' \
  --mask-glob  '*_GTV-label.nrrd' \
  -o  "$USER_DATA/Lung1-out/manifest.csv"

# 4. Feature extraction (defaults to native pure-Python rtools in v0.9.9+; add --engine pyradiomics only for optional PyRadiomics wavelets)
qr extract \
  -m "$USER_DATA/Lung1-out/manifest.csv" \
  -p nsclc-survival \
  -o "$USER_DATA/Lung1-out/features.csv"

# 5. Join clinical + Cox PH (optionally attach --pairs pairs.parquet --coverage coverage.csv)
curl -sLo "$USER_DATA/Lung1-out/clinical.csv" \
  "https://www.cancerimagingarchive.net/wp-content/uploads/NSCLC-Radiomics-Lung1.clinical-version3-Oct-2019.csv"
qr results merge \
  -f "$USER_DATA/Lung1-out/features.csv" \
  -c "$USER_DATA/Lung1-out/clinical.csv" \
  --clinical-id-col PatientID \
  --time-col Survival.time --event-col deadstatus.event \
  -o "$USER_DATA/Lung1-out/analysis_ready.csv"
qr analyze survival \
  -i "$USER_DATA/Lung1-out/analysis_ready.csv" \
  --outcome OS_months --event OS_event \
  -o "$USER_DATA/Lung1-out/cox_results.csv"
```

Expected outcome on Lung1 (≈ 420 patients): `original_ngtdm_Busyness` ranks at the top when optional PyRadiomics features are included (HR ≈ 1.23, p < 1e-4), replicating the headline finding from the Aerts 2014 *Nature Communications* paper, while pure-Python `--engine rtools` runs end-to-end with zero external binaries. For a 5-patient smoke run on synthetic NRRD (no download required), see `scripts/smoke.py`.

### Alternative starting point: manifest you already have

If your data is already in NRRD form with a manifest CSV (canonical lowercase columns: `patient_id, modality, image_path, mask_path`), skip the DICOM/TCIA steps and start at feature extraction. Browse the bundled patterns with `qr pattern list` and `qr pattern search <kw>`.

