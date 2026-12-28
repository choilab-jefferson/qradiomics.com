---
title: "Introduction to Machine Learning"
date: "2026-12-24T12:00:00.000-05:00"
lastmod: "2026-12-28T12:00:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Python"
  - "Google Colab"
description: "scikit-learn, regression, CV, ROC-AUC, clustering, image features, regularization, and ensembles."
schema: "course"
math: true
---

**Introduction to Machine Learning**. scikit-learn, regression, CV, ROC-AUC, clustering, image features, regularization, and ensembles. Organized into **3 modules (8 focused single-topic Colab labs)** with matching theory notes below.

**License:** MIT (code) / CC BY 4.0 (text) · **Course Hub:** [All Courses](/courses/) · **Repo:** [choilab-jefferson/intro-machine-learning](https://github.com/choilab-jefferson/intro-machine-learning)

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter01_Scientific_Python_and_Sklearn.ipynb" target="_blank" rel="noopener">Start First Lab in Colab</a>
  <a class="q-btn" href="#lecture-notes">Read Lecture Notes</a>
  <a class="q-btn" href="https://github.com/choilab-jefferson/intro-machine-learning" target="_blank" rel="noopener">GitHub Repo</a>
</div>

## Modules &amp; Colab Labs

<div class="mi-part">
  <div class="mi-part-eyebrow">Module 1</div>
  <h3 class="mi-part-title">Supervised Foundations &amp; Validation</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter01_Scientific_Python_and_Sklearn.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 1 · 1</span>
      <span class="mi-chapter-title">Python &amp; scikit-learn</span>
      <span class="mi-chapter-hook">Estimator API &amp; stratified train/test split</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter02_Linear_Regression_and_Modeling.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 1 · 2</span>
      <span class="mi-chapter-title">Linear Regression</span>
      <span class="mi-chapter-hook">OLS, RMSE, $R^2$, residual checks</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter03_Cross_Validation_and_Grid_Search.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 1 · 3</span>
      <span class="mi-chapter-title">CV &amp; Grid Search</span>
      <span class="mi-chapter-hook"><code>StratifiedKFold</code>, leak-free <code>Pipeline</code>, <code>GridSearchCV</code></span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter04_Evaluation_Metrics.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 1 · 4</span>
      <span class="mi-chapter-title">Evaluation Metrics</span>
      <span class="mi-chapter-hook">Confusion matrix, precision/recall/F1, ROC-AUC</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>
<div class="mi-part">
  <div class="mi-part-eyebrow">Module 2</div>
  <h3 class="mi-part-title">Unsupervised &amp; Imaging Features</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter05_Cluster_Analysis.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 2 · 1</span>
      <span class="mi-chapter-title">Cluster Analysis</span>
      <span class="mi-chapter-hook">K-Means, elbow inertia, silhouette score</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter06_Digital_Image_Processing_for_ML.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 2 · 2</span>
      <span class="mi-chapter-title">Image Processing for ML</span>
      <span class="mi-chapter-hook">2D convolution &amp; Sobel edge magnitude</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>
<div class="mi-part">
  <div class="mi-part-eyebrow">Module 3</div>
  <h3 class="mi-part-title">Regularization &amp; Ensembles</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter07_Regularization_Ridge_Lasso.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 3 · 1</span>
      <span class="mi-chapter-title">Regularization: Ridge vs. Lasso</span>
      <span class="mi-chapter-hook">L2 shrinkage vs. L1 sparse feature selection</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter08_Decision_Trees_and_Random_Forests.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 3 · 2</span>
      <span class="mi-chapter-title">Trees &amp; Random Forests</span>
      <span class="mi-chapter-hook">Stratified 5-fold CV ensemble comparison</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

## Quick Reference: Regression, Classification &amp; Regularization

| Task / Method | Key Metric / Behavior | Watch Out For |
|---|---|---|
| Linear Regression | RMSE, $R^2$ | Curvature &amp; outliers in residuals |
| Imbalanced Classification | Precision, Recall, F1, ROC-AUC | Accuracy paradox |
| Cross-Validation | Stratified $k$-fold + `Pipeline` | Fit scalers inside folds only |
| Ridge (L2) vs. Lasso (L1) | Shrinkage vs. exact sparsity | Feature scaling matters |
| Decision Tree vs. Random Forest | High variance vs. averaged ensemble | Single trees overfit easily |

## Lecture Notes

### Module 1: Supervised Foundations &amp; Validation

#### Python &amp; scikit-learn

Every estimator follows `.fit()`, `.predict()`, `.score()`. Hold out a stratified test split before tuning.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter01_Scientific_Python_and_Sklearn.ipynb)

**Go deeper:** [scikit-learn: Getting Started](https://scikit-learn.org/stable/getting_started.html) · [scikit-learn MOOC (Inria)](https://inria.github.io/scikit-learn-mooc/)

#### Linear Regression

OLS minimizes squared error $\sum(y\_i - \hat{y}\_i)^2$. RMSE reports error in target units; $R^2$ measures fraction of variance explained.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter02_Linear_Regression_and_Modeling.ipynb)

**Go deeper:** [scikit-learn: Linear Models](https://scikit-learn.org/stable/modules/linear_model.html) · [MLU-Explain: Linear Regression](https://mlu-explain.github.io/linear-regression/)

#### CV &amp; Grid Search

Put scalers inside `Pipeline` so preprocessing statistics fit strictly on training folds with zero data leakage.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter03_Cross_Validation_and_Grid_Search.ipynb)

**Go deeper:** [scikit-learn: Cross-Validation](https://scikit-learn.org/stable/modules/cross_validation.html) · [scikit-learn: Common Pitfalls (data leakage)](https://scikit-learn.org/stable/common_pitfalls.html)

#### Evaluation Metrics

Accuracy misleads on imbalanced classes. Track Precision $= \frac{TP}{TP+FP}$, Recall $= \frac{TP}{TP+FN}$, F1, and threshold-free ROC-AUC.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter04_Evaluation_Metrics.ipynb)

**Go deeper:** [scikit-learn: Metrics and Scoring](https://scikit-learn.org/stable/modules/model_evaluation.html) · [Metrics Reloaded (biomedical image analysis)](https://metrics-reloaded.dkfz.de/) · [TRIPOD+AI reporting guideline](https://www.tripod-statement.org/)

### Module 2: Unsupervised &amp; Imaging Features

#### Cluster Analysis

Pick $k$ by pairing the inertia elbow curve with silhouette score (higher means tighter, better-separated clusters).

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter05_Cluster_Analysis.ipynb)

**Go deeper:** [scikit-learn: Clustering](https://scikit-learn.org/stable/modules/clustering.html) · [Silhouette Analysis Example](https://scikit-learn.org/stable/auto_examples/cluster/plot_kmeans_silhouette_analysis.html)

#### Image Processing for ML

Sliding small kernels across padded pixels extracts edges via gradient magnitude $\sqrt{G\_x^2 + G\_y^2}$.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter06_Digital_Image_Processing_for_ML.ipynb)

**Go deeper:** [scikit-image: Examples Gallery](https://scikit-image.org/docs/stable/auto_examples/index.html) · [IBSI: Image Biomarker Standardisation Initiative](https://theibsi.github.io/)

### Module 3: Regularization &amp; Ensembles

#### Regularization: Ridge vs. Lasso

Ridge (L2) shrinks correlated weights smoothly; Lasso (L1) zeroes out irrelevant weights for built-in feature selection.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter07_Regularization_Ridge_Lasso.ipynb)

**Go deeper:** [An Introduction to Statistical Learning (free PDF)](https://www.statlearning.com/) · [The Elements of Statistical Learning (free PDF)](https://hastie.su.domains/ElemStatLearn/)

#### Trees &amp; Random Forests

Single decision trees have high variance and overfit easily; Random Forests average decorrelated trees to boost generalization.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-machine-learning/blob/main/Chapter08_Decision_Trees_and_Random_Forests.ipynb)

**Go deeper:** [scikit-learn: Ensembles](https://scikit-learn.org/stable/modules/ensemble.html) · [MLU-Explain: Random Forest](https://mlu-explain.github.io/random-forest/) · [XGBoost: Introduction to Boosted Trees](https://xgboost.readthedocs.io/en/stable/tutorials/model.html)


## Further Study

- [An Introduction to Statistical Learning](https://www.statlearning.com/): free textbook with Python and R labs
- [scikit-learn User Guide](https://scikit-learn.org/stable/user_guide.html): method descriptions with runnable examples
- [Google Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course): short interactive modules
- [Stanford CS229](https://cs229.stanford.edu/): mathematical treatment with lecture notes

## Running the Notebooks

All notebooks run directly in **Google Colab** with zero local setup. For local execution:

```bash
git clone https://github.com/choilab-jefferson/intro-machine-learning.git
cd intro-machine-learning
pip install -r requirements.txt
jupyter lab
```
