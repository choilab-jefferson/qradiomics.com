---
title: "Introduction to Machine Learning"
date: "2026-12-24T15:00:00.000-05:00"
lastmod: "2026-12-24T15:00:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Machine Learning"
  - "scikit-learn"
  - "Python"
  - "Google Colab"
description: "Open, copyright-clean Introduction to Machine Learning guide with 6 runnable Google Colab notebooks covering scikit-learn, regression, cross-validation, ROC-AUC, clustering, and image features."
schema: "course"
---

**Introduction to Machine Learning** covers the practical machine learning workflow in Python: `scikit-learn` estimators, supervised regression, leak-free cross-validation and grid search, evaluation metrics, cluster analysis, and digital image processing features *(historical curriculum reference: VSU CSCI 643, Spring 2021)*.

**License:** MIT (code) / CC BY 4.0 (text) · **Course Hub:** [All Courses](/courses/) · **Repo:** [choilab-jefferson/intro-machine-learning](https://github.com/choilab-jefferson/intro-machine-learning)

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter01_Scientific_Python_and_Sklearn.ipynb" target="_blank" rel="noopener">Open Chapter 1 in Colab</a>
  <a class="q-btn" href="https://github.com/choilab-jefferson/intro-machine-learning" target="_blank" rel="noopener">GitHub Repo</a>
</div>

## Modules &amp; Colab Notebooks

<div class="mi-part">
  <div class="mi-part-eyebrow">Chapters 1–3</div>
  <h3 class="mi-part-title">Foundations, Regression &amp; Validation</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter01_Scientific_Python_and_Sklearn.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 01</span>
      <span class="mi-chapter-title">Scientific Python &amp; scikit-learn</span>
      <span class="mi-chapter-hook">NumPy, Matplotlib, train/test split, and the scikit-learn estimator API</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter02_Linear_Regression_and_Modeling.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 02</span>
      <span class="mi-chapter-title">Linear Regression &amp; Modeling</span>
      <span class="mi-chapter-hook">OLS fitting, RMSE, R², and train vs. test error diagnostics</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter03_Cross_Validation_and_Grid_Search.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 03</span>
      <span class="mi-chapter-title">Cross-Validation &amp; Grid Search</span>
      <span class="mi-chapter-hook">StratifiedKFold, Pipeline to prevent leakage, and GridSearchCV</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

<div class="mi-part">
  <div class="mi-part-eyebrow">Chapters 4–6</div>
  <h3 class="mi-part-title">Evaluation, Clustering &amp; Imaging</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter04_Evaluation_Metrics.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 04</span>
      <span class="mi-chapter-title">Evaluation Metrics</span>
      <span class="mi-chapter-hook">Confusion matrix, precision/recall/F1, and ROC-AUC on imbalanced data</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter05_Cluster_Analysis.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 05</span>
      <span class="mi-chapter-title">Cluster Analysis</span>
      <span class="mi-chapter-hook">K-Means clustering, elbow inertia, and silhouette score selection</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter06_Digital_Image_Processing_for_ML.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 06</span>
      <span class="mi-chapter-title">Digital Image Processing for ML</span>
      <span class="mi-chapter-hook">2D convolution, Sobel edge magnitude, and image feature extraction</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

## Syllabus Topic Map

| Chapter | Lectures | Core Topics |
|---|---|---|
| Chapter 1 | L2–L6 | Python, NumPy, Matplotlib, `scikit-learn` estimator API |
| Chapter 2 | L7–L8 | Linear regression, RMSE, $R^2$, residual checks |
| Chapter 3 | L9 | `StratifiedKFold`, leak-free `Pipeline`, `GridSearchCV` |
| Chapter 4 | L10 | Confusion matrix, precision/recall/F1, ROC-AUC |
| Chapter 5 | L11 | K-Means clustering, elbow method, silhouette score |
| Chapter 6 | L12–L13 | 2D convolution filtering, Sobel edge features |

## Running the Notebooks

All notebooks run directly in **Google Colab** with zero local setup. For local execution:

```bash
git clone https://github.com/choilab-jefferson/intro-machine-learning.git
cd intro-machine-learning
pip install -r requirements.txt
jupyter lab
```

## Copyright Notice

All explanations, code cells, and plots are newly authored original works. No proprietary vendor labs (e.g., IBM), textbook PDFs, or publisher figures are redistributed.
