---
title: "Introduction to Machine Learning"
date: "2026-12-24T12:00:00.000-05:00"
lastmod: "2026-12-24T15:15:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Python"
  - "Google Colab"
description: "scikit-learn, regression, cross-validation, ROC-AUC, clustering, image features & ensembles."
schema: "course"
math: true
---

**Introduction to Machine Learning** — scikit-learn, regression, cross-validation, ROC-AUC, clustering, image features & ensembles. Authored by **Wookjin Choi, Ph.D.** as a 100% original, copyright-clean open course *(historical curriculum reference: VSU CSCI 643, Spring 2021)*.

**License:** MIT (code) / CC BY 4.0 (text) · **Course Hub:** [All Courses](/courses/) · **Repo:** [choilab-jefferson/intro-machine-learning](https://github.com/choilab-jefferson/intro-machine-learning)

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter01_Scientific_Python_and_Sklearn.ipynb" target="_blank" rel="noopener">Open Chapter 1 in Colab</a>
  <a class="q-btn" href="https://github.com/choilab-jefferson/intro-machine-learning" target="_blank" rel="noopener">GitHub Repo</a>
</div>

## Modules &amp; Colab Notebooks

<div class="mi-part">
  <div class="mi-part-eyebrow">Chapters 1–7</div>
  <h3 class="mi-part-title">Introduction to Machine Learning</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter01_Scientific_Python_and_Sklearn.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 01</span>
      <span class="mi-chapter-title">Python &amp; scikit-learn</span>
      <span class="mi-chapter-hook">NumPy, Matplotlib, train/test split, sklearn API</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter02_Linear_Regression_and_Modeling.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 02</span>
      <span class="mi-chapter-title">Linear Regression</span>
      <span class="mi-chapter-hook">OLS fitting, RMSE, R², train vs. test error</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter03_Cross_Validation_and_Grid_Search.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 03</span>
      <span class="mi-chapter-title">CV &amp; Grid Search</span>
      <span class="mi-chapter-hook">StratifiedKFold, leak-free Pipeline, GridSearchCV</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter04_Evaluation_Metrics.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 04</span>
      <span class="mi-chapter-title">Evaluation Metrics</span>
      <span class="mi-chapter-hook">Confusion matrix, precision/recall/F1, ROC-AUC</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter05_Cluster_Analysis.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 05</span>
      <span class="mi-chapter-title">Cluster Analysis</span>
      <span class="mi-chapter-hook">K-Means, elbow inertia, silhouette score</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter06_Digital_Image_Processing_for_ML.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 06</span>
      <span class="mi-chapter-title">Image Processing for ML</span>
      <span class="mi-chapter-hook">2D convolution, Sobel edges, feature extraction</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter07_Regularization_and_Ensembles.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 07</span>
      <span class="mi-chapter-title">Regularization &amp; Ensembles</span>
      <span class="mi-chapter-hook">Ridge vs Lasso sparsity, Tree vs Random Forest</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

## Syllabus Topic Map

| Chapter | Core Topics |
|---|---|
| Chapter 1 | Estimator API &amp; baseline classifier |
| Chapter 2 | Linear regression &amp; diagnostics |
| Chapter 3 | Cross-validation &amp; hyperparameter tuning |
| Chapter 4 | Imbalanced classification metrics |
| Chapter 5 | Unsupervised clustering |
| Chapter 6 | Digital image filtering &amp; edges |
| Chapter 7 | L1/L2 regularization &amp; ensembles |


## Lecture Notes

Read the concise study notes for each chapter below, then open the matching **Colab notebook** to run and modify the code interactively.

### Chapter 1: Scientific Python & scikit-learn

- **Uniform estimator API:** Nearly every `scikit-learn` model implements `.fit(X_train, y_train)`, `.predict(X_test)`, and `.score(X_test, y_test)`.
- **Train/test split:** Always hold out an unseen test set *before* inspecting performance. Use `stratify=y` for classification so class proportions match across splits.

[Open Chapter 1 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter01_Scientific_Python_and_Sklearn.ipynb)

### Chapter 2: Linear Regression & Supervised Learning

- **Objective:** Ordinary Least Squares minimizes $\sum (y_i - \hat{y}_i)^2$ to learn slope coefficients and an intercept.
- **Metrics:** **RMSE** expresses average error in the original target units; **$R^2$** measures the fraction of variance explained (`1.0` = perfect, `0.0` = predicting the mean).
- **Diagnostic habit:** Inspect residual plots for curvature or non-constant variance (heteroscedasticity).

[Open Chapter 2 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter02_Linear_Regression_and_Modeling.ipynb)

### Chapter 3: Cross-Validation & Grid Search

- **Why CV?** A single split can be lucky or unlucky, especially on small datasets. Stratified $k$-fold CV evaluates every sample out-of-fold.
- **Preventing data leakage:** Always wrap scalers/imputers inside `Pipeline([("scaler", StandardScaler()), ("model", ...)])` so scaling statistics are fit **only on the training fold**.
- **`GridSearchCV`:** Systematically evaluates hyperparameter combinations inside CV to avoid overfitting the validation set.

[Open Chapter 3 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter03_Cross_Validation_and_Grid_Search.ipynb)

### Chapter 4: Model Evaluation Metrics

- **Accuracy trap:** On an 80/20 imbalanced dataset, always predicting the majority class scores 80% accuracy while catching **0%** of positives.
- **Precision vs. Recall:** *Precision* = $\frac{TP}{TP+FP}$ (how trustworthy positive alerts are); *Recall* = $\frac{TP}{TP+FN}$ (how many true positives are caught); *F1* is their harmonic mean.
- **ROC-AUC:** Threshold-independent ranking metric (`0.5` = random, `1.0` = perfect separation).

[Open Chapter 4 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter04_Evaluation_Metrics.ipynb)

### Chapter 5: Unsupervised Learning & Clustering

- **K-Means:** Iteratively assigns points to the nearest centroid and updates centroids to cluster means. Sensitive to feature scaling and initialization (`n_init=10`).
- **Choosing $k$:** Combine the **elbow curve** (diminishing inertia drops) with the **silhouette score** (higher = tighter, better-separated clusters, max `1.0`).

[Open Chapter 5 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter05_Cluster_Analysis.ipynb)

### Chapter 6: Digital Image Processing for ML

- **Images as tensors:** Grayscale images are 2D NumPy arrays; RGB images are 3D `(H, W, 3)` arrays.
- **2D convolution:** Sliding a small kernel across padded pixels computes smoothing blurs, sharpening, or **Sobel gradients** ($G_x, G_y$).
- **Edge magnitude:** $\sqrt{G_x^2 + G_y^2}$ highlights object boundaries — the classical precursor to learned CNN filters.

[Open Chapter 6 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter06_Digital_Image_Processing_for_ML.ipynb)

### Chapter 7: Regularization, Decision Trees & Random Forests

- **L2 (Ridge) vs. L1 (Lasso):** Ridge shrinks correlated weights smoothly toward zero; Lasso drives irrelevant weights **exactly to zero** (automatic feature selection).
- **Ensembles:** Single decision trees overfit easily (high variance). **Random Forests** average many decorrelated trees (bagging + random feature subsets) to boost generalization sharply.

[Open Chapter 7 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter07_Regularization_and_Ensembles.ipynb)

## Running the Notebooks

All notebooks run directly in **Google Colab** with zero local setup. For local execution:

```bash
git clone https://github.com/choilab-jefferson/intro-machine-learning.git
cd intro-machine-learning
pip install -r requirements.txt
jupyter lab
```

## Copyright Notice

All explanations, exercises, code cells, and plots are newly authored original works. No third-party textbook text, publisher figures, vendor lab manuals, or student records are redistributed.
