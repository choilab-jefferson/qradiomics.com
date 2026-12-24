---
title: "AI in Radiation Oncology"
date: "2026-12-24T15:40:00.000-05:00"
lastmod: "2026-12-24T15:48:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Artificial Intelligence"
  - "Radiation Oncology"
  - "Medical Physics"
  - "Google Colab"
description: "Annual special lecture on AI in radiation oncology: paradigms, clinical safety, calibration, and a runnable Google Colab lab."
aliases:
  - /courses/special-lectures/
  - /courses/seminars/
schema: "course"
math: true
---

*Offered annually and refreshed each year as methods and clinical guidelines evolve.*

Public lecture notes and a runnable **Google Colab lab** by **Wookjin Choi, Ph.D.**

> **Sanitization &amp; Copyright Notice:** Only newly written public concepts and synthetic examples are included. No unpublished data, internal project details, grant budgets, patient images, or third-party graphics are redistributed.  
> **Code:** MIT License. **Text:** CC BY 4.0.

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="https://colab.research.google.com/github/choilab-jefferson/special-lectures/blob/main/Lab01_AI_Calibration_and_Safety.ipynb" target="_blank" rel="noopener">Open Colab Lab</a>
  <a class="q-btn" href="https://github.com/choilab-jefferson/special-lectures" target="_blank" rel="noopener">GitHub Repo</a>
  <a class="q-btn" href="/courses/">All Courses</a>
</div>

## Interactive Colab Lab

<div class="mi-part">
  <div class="mi-part-eyebrow">Hands-On Companion</div>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/special-lectures/blob/main/Lab01_AI_Calibration_and_Safety.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">LAB 01</span>
      <span class="mi-chapter-title">AI Calibration &amp; Safety</span>
      <span class="mi-chapter-hook">Compare ROC-AUC, Brier score, and reliability diagrams on synthetic data with a fill-in-the-blank check</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

## Core Paradigms

| Stage | Primary Method | Typical Role |
|---|---|---|
| **1. Radiomics** | Standardized image features (e.g., IBSI-1) | Interpretable biomarkers for outcome and toxicity modeling |
| **2. Deep Learning** | CNNs and U-Net architectures | Fast auto-segmentation of organs-at-risk and targets |
| **3. Automation &amp; QA** | Predictive checks on plan parameters | Plan verification, dose prediction, gamma pass-rate checks |
| **4. Foundation Models** | Self-supervised vision and language encoders | Cross-modality representation and structured synthesis |

## Safety Principles

- **Calibration matters:** A 99% accurate model that is silently wrong on the last 1% carries higher risk than a model that flags uncertainty.
- **Standardization first:** Preprocessing drift across scanners can break downstream features.
- **External validation:** Never trust a single internal split alone.
- **Human-in-the-loop:** Review edge cases and failure modes explicitly.

## Connection to Our Open-Source Ecosystem

- **[`qradiomics`](/qradiomics/):** Standardized IBSI-1 extraction and honest cross-validation workflows.
- **[`medimage`](/medimage/):** Teaches failure modes alongside each technique (data leaks, registration errors, preprocessing drift).
- **Related lecture:** [Quantum Computing in Radiation Oncology](/courses/quantum-computing-radiotherapy/).
