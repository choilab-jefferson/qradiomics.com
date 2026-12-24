---
title: "AI in Radiation Oncology"
date: "2026-12-24T15:40:00.000-05:00"
lastmod: "2026-12-24T15:50:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Artificial Intelligence"
  - "Radiation Oncology"
  - "Medical Physics"
  - "Google Colab"
description: "Annual special lecture on AI in radiation oncology: the four paradigms, clinical QA, cardiotoxicity and functional imaging examples, uncertainty, and a Colab calibration lab."
aliases:
  - /courses/special-lectures/
  - /courses/seminars/
schema: "course"
math: true
---

*Ongoing lecture series with multiple editions updated from 2019 through 2026 (from classical radiomics and deep learning to foundation models and workflow choreography).*

Public lecture notes grounded in **Wookjin Choi, Ph.D.**'s radiation oncology AI lectures.

> **Sanitization &amp; Copyright Notice:** Written fresh from high-level educational topics only. Internal projects, grant budgets, unpublished results, collaborator slides, patient images, and third-party graphics are excluded.  
> **Code:** MIT License. **Text:** CC BY 4.0.

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="https://colab.research.google.com/github/choilab-jefferson/special-lectures/blob/main/AI_Calibration_and_Safety.ipynb" target="_blank" rel="noopener">Open Colab Lab</a>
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

## Research Topics Covered Across Editions (2018 to 2026)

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

## Hands-On Colab Lab

<div class="mi-part">
  <div class="mi-part-eyebrow">Interactive Companion</div>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/special-lectures/blob/main/AI_Calibration_and_Safety.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">COLAB LAB</span>
      <span class="mi-chapter-title">AI Calibration &amp; Safety</span>
      <span class="mi-chapter-hook">Compare ROC-AUC, Brier score, and reliability diagrams on synthetic data with a fill-in-the-blank check</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

## Connection to Our Open-Source Ecosystem

- **[`qradiomics`](/qradiomics/):** Standardized IBSI-1 extraction and honest cross-validation.
- **[`medimage`](/medimage/):** Teaches failure modes alongside every technique (data leaks, registration errors, preprocessing drift).
- **Related lecture:** [Bridging AI and Quantum Computing for Precision Radiotherapy](/courses/quantum-computing-radiotherapy/).
