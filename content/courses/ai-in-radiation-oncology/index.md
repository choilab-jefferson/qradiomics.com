---
title: "AI in Radiation Oncology"
date: "2026-12-24T15:40:00.000-05:00"
lastmod: "2026-12-28T12:00:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Artificial Intelligence"
  - "Radiation Oncology"
  - "Medical Physics"
  - "Google Colab"
description: "Annual special lecture on AI in radiation oncology: the four paradigms, clinical QA, cardiotoxicity and functional imaging examples, uncertainty, and three interactive Colab labs."
aliases:
  - /courses/special-lectures/
  - /courses/seminars/
schema: "course"
math: true
---

*Ongoing lecture series with multiple editions updated from 2019 through 2026 (from classical radiomics and deep learning to foundation models and workflow choreography).*

Public lecture notes grounded in **Wookjin Choi, Ph.D.**'s radiation oncology AI lectures.

**License:** MIT (code) · CC BY 4.0 (text &amp; diagrams)

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="#hands-on-colab-labs">Open 3 Colab Labs</a>
  <a class="q-btn" href="https://github.com/choilab-jefferson/special-lectures" target="_blank" rel="noopener">GitHub Repo</a>
  <a class="q-btn" href="/courses/">All Courses</a>
</div>

## The Four Paradigms of AI in Radiation Oncology

| Paradigm | Era | Core Methods | Typical Role |
|---|---|---|---|
| **1. Radiomics** | 2010s | Standardized statistical features from pixels | Outcome and toxicity biomarker discovery |
| **2. Deep Learning** | 2016 to 2022 | CNNs and U-Net architectures | Auto-segmentation and dose prediction |
| **3. Foundation &amp; Multimodal AI** | 2023 onward | Self-supervised vision and language encoders | Cross-modal risk prediction and reasoning |
| **4. Workflow Choreography** | Emerging | Coordinated, audited multi-step pipelines | Connecting isolated tasks across patient care |

## Deep Learning Building Blocks

- **ANNs:** Interconnected layers mapping inputs to predictions by adjusting weights.
- **CNNs:** Local convolution filters exploit spatial pixel structure.
- **U-Net:** Encoder-decoder design with skip connections for pixel-level segmentation ("what" and "where").
- **Training requirements:** Large labeled datasets, careful validation, and monitoring for overfitting.

## Clinical Applications Highlighted

- **The "Quiet Workhorse" era:** Auto-segmentation and daily adaptive QA are moving from novelty to baseline expectations.
- **AI-Automated Treatment Planning (AI-ATP):** Reduces inter-institutional variability in multi-center clinical trials.
- **AI Quality Assurance:** Automates checks on complex treatment machines and plan parameters.
- **Functional Imaging (4DCT Ventilation):** Repurposes routine scans to map lung function without an extra procedure.
- **Cardiotoxicity (RTOG 0617 lesson):** Routine CT calcium scoring and cardiac FDG-PET uptake help study why higher dose escalation can worsen outcomes.

## Research Topics Covered Across Editions

| Topic | Core Focus |
|---|---|
| [**Lung Cancer Screening Radiomics**](/posts/2017-08-03-radiomics-analysis-of-pulmonary-nodules-in-low-dose-ct-for-early-detection-of-lung-cancer/) | Low-dose CT pulmonary nodule analysis using public cohorts (LIDC-IDRI) |
| [**Interpretable Nodule Spiculation**](/posts/2020-11-17-reproducible-and-interpretable-spiculation-quantification-for-lung-cancer-screening/) | Quantitative shape features aligned with Lung-RADS criteria |
| [**Lung ADC Subtyping**](/posts/2017-08-01-aggressive-lung-adenocarcinoma-subtype-prediction-using-fdg-petct-radiomics/) | FDG-PET/CT radiomics for aggressive (solid / micropapillary) components |
| [**PathCNN (Interpretable DL)**](/posts/2021-07-22-pathcnn-interpretable-convolutional-neural-networks-for-survival-prediction-and-pathway-analysis-applied-to-glioblastoma/) | Pathway-guided CNNs for survival prediction and biological interpretation |
| [**Delineation &amp; Dosimetric Variability**](/posts/2020-07-17-assessing-the-dosimetric-links-between-organ-at-risk-delineation-variability-and-treatment-planning-variability/) | Quantifying how organ-at-risk contouring differences affect plan dose |
| **Functional Lung Imaging** | Repurposing 4DCT scans to estimate lung ventilation |
| [**Cardiotoxicity &amp; RTOG 0617**](/posts/2023-09-11-novel-functional-delta-radiomics-for-predicting-overall-survival-in-lung-cancer-radiotherapy-using-cardiac-fdg-pet-uptake/) | Routine CT calcium scoring and cardiac FDG-PET uptake analysis |
| **Motion Modeling &amp; Online ART** | Respiratory motion tracking and rapid daily adaptive planning |
| **Radiopharmaceutical Dosimetry** | Emerging AI applications for patient-specific absorbed-dose estimation |
| **Digital Twins &amp; In-Silico Trials** | Virtual cohorts and uncertainty-aware treatment personalization |
| **TG-263 Nomenclature Standardization** | Harmonizing inconsistent clinical structure names across centers |
| [**LLM Clinical EHR Extraction**](/posts/2026-07-01-tracer-open-source-llms-cardiac-event-extraction/) | Automated, open-source extraction of structured clinical events (e.g., TRACER) |
| [**Liver Auto-Segmentation (Y-90)**](/posts/2025-04-08-ai-powered-auto-segmentation-in-liver-cancer-therapy/) | AI-powered liver volume segmentation for selective internal radiation therapy |
| **Privacy-Preserving &amp; Federated AI** | Training models without moving raw patient data |
| **Multimodal Fusion &amp; XAI** | Combining imaging, dose, and clinical text with explainable reasoning |

## Standards, Regulation &amp; Risk Management

Safe clinical AI requires clear technical standards, governance, and continuous risk control.

| Pillar | Key Examples &amp; Practices |
|---|---|
| **Technical Standards** | **AAPM TG-263** (structure naming), **IBSI-1 / IBSI-SUV** (feature &amp; PET standardization), **TG-53 / MPPG.5a** (dosimetric QA), **DICOM** de-identification |
| **Regulation &amp; Governance** | Intended-use definition, external multi-site validation, version control, audit trails, privacy-preserving / federated data access |
| **Risk Management** | Calibration and uncertainty checks, silent failure detection, data-leakage prevention, drift monitoring, human-in-the-loop review |

- **Standards prevent silent errors:** Unstandardized names or preprocessing break models across institutions.
- **Governance enables trust:** Reproducible pipelines and audit logs support clinical review and regulatory readiness.
- **Risk management is ongoing:** Post-deployment monitoring catches scanner shifts, population drift, and overconfident outliers.

## The Core Safety Problem

> An AI that is 99% correct and silently overconfident on the last 1% is more dangerous than one that is 80% correct and says "I don't know."

- **Calibration matters:** Predicted probabilities must match observed outcomes.
- **Standardization matters:** Scanner and preprocessing drift breaks reproducibility.
- **Auditing matters:** The future human role shifts from manual coding toward strategic design, validation, and auditing.

## Hands-On Colab Labs

Run all cells and adjust the sliders and dropdowns. All labs use synthetic data only.

<div class="mi-part">
  <div class="mi-part-eyebrow">Interactive Companions</div>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/special-lectures/blob/main/01_Calibration_and_Trust.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">LAB 01</span>
      <span class="mi-chapter-title">Calibration, OOD &amp; Clinical Trust</span>
      <span class="mi-chapter-hook">Compare ROC-AUC vs ECE and Brier score under temperature scaling, OOD shift, and Decision Curve thresholds</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/special-lectures/blob/main/02_Contour_Variability_and_DVH.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">LAB 02</span>
      <span class="mi-chapter-title">Contour Variability &amp; DVH Impact</span>
      <span class="mi-chapter-hook">Explore how focal OAR contour errors hide behind high Volumetric Dice yet spike Surface DSC, HD95, and Dmax</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/special-lectures/blob/main/03_Clinical_LLM_Audit_and_TG263.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">LAB 03</span>
      <span class="mi-chapter-title">Clinical LLM Audit &amp; TG-263</span>
      <span class="mi-chapter-hook">Tune TG-263 structure triage thresholds and catch fluent LLM hallucinations and critical clinical omissions</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

## Further Study

- [AAPM TG-263](https://www.aapm.org/pubs/reports/RPT_263.pdf): standard structure, target and DVH nomenclature
- [IBSI](https://theibsi.github.io/): feature definitions, phantoms and reference values for radiomics
- [FDA: AI-enabled medical devices](https://www.fda.gov/medical-devices/digital-health-center-excellence/super-intelligence-enabled-medical-devices): authorized device list and change-control guidance (FDA now titles this page "Super Intelligence-Enabled Medical Devices")
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework): voluntary framework for managing AI risk, with a playbook
- [CLAIM checklist (2024 update)](https://doi.org/10.1148/ryai.240300): reporting items for AI in medical imaging studies
- [On Calibration of Modern Neural Networks](https://arxiv.org/abs/1706.04599): ECE and temperature scaling, as used in Lab 01
- [Metrics Reloaded](https://metrics-reloaded.dkfz.de/): choosing segmentation and detection metrics, relevant to Lab 02
- [U-Net](https://arxiv.org/abs/1505.04597): the original segmentation paper
- [nnU-Net](https://github.com/MIC-DKFZ/nnUNet): self-configuring segmentation baseline
- [TotalSegmentator](https://github.com/wasserth/TotalSegmentator): open CT and MR multi-organ segmentation
- [RTOG 0617 primary report](https://pubmed.ncbi.nlm.nih.gov/25601342/): the dose-escalation trial discussed above
- [NVIDIA FLARE](https://nvflare.readthedocs.io/): open framework for federated learning
- [The Cancer Imaging Archive](https://www.cancerimagingarchive.net/): public imaging and RTSTRUCT datasets

## Connection to Our Open-Source Ecosystem

- **[`qradiomics`](/qradiomics/):** Standardized IBSI-1 extraction and honest cross-validation.
- **[`medimage`](/medimage/):** Teaches failure modes alongside every technique (data leaks, registration errors, preprocessing drift).
- **Related lecture:** [Bridging AI and Quantum Computing for Precision Radiotherapy](/courses/quantum-computing-radiotherapy/).
