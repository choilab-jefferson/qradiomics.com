---
title: "Introduction to Deep Learning"
date: "2026-12-24T12:00:00.000-05:00"
lastmod: "2026-12-24T12:00:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Deep Learning"
  - "PyTorch"
  - "Python"
  - "Google Colab"
description: "Open, copyright-clean Introduction to Deep Learning guide with 6 runnable Google Colab notebooks covering NumPy, PyTorch tensors, autograd, gradient descent, MLPs, CNNs, and transfer learning."
schema: "course"
---

**Introduction to Deep Learning** takes learners from scientific Python fundamentals through PyTorch tensors, automatic differentiation, gradient descent, neural networks from scratch, CNNs, and transfer learning *(historical curriculum reference: VSU CSCI 640, Fall 2021)*.

> **Clean-Room Re-Authoring:** All 6 notebooks below are **newly written from scratch** for open public release. No publisher textbook text, images, or copyrighted companion notebooks are redistributed.

**License:** MIT (code) / CC BY 4.0 (text) · **Course Hub:** [All Courses](/courses/) · **Repo:** [choilab-jefferson/intro-deep-learning](https://github.com/choilab-jefferson/intro-deep-learning)

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter01_NumPy_and_Matplotlib.ipynb" target="_blank" rel="noopener">Open Chapter 1 in Colab</a>
  <a class="q-btn" href="https://github.com/choilab-jefferson/intro-deep-learning" target="_blank" rel="noopener">GitHub Repo</a>
</div>

## Modules &amp; Colab Notebooks

<div class="mi-part">
  <div class="mi-part-eyebrow">Modules 1–3</div>
  <h3 class="mi-part-title">Foundations, Tensors &amp; Optimization</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter01_NumPy_and_Matplotlib.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 01</span>
      <span class="mi-chapter-title">NumPy &amp; Matplotlib</span>
      <span class="mi-chapter-hook">Vectorized array math, matrix products, and plotting synthetic feature maps</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter02_Tensors_and_Autograd.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 02</span>
      <span class="mi-chapter-title">Tensors &amp; Autograd</span>
      <span class="mi-chapter-hook">PyTorch tensor basics, GPU detection, and exact gradients via .backward()</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter03_Linear_Regression_GD.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 03</span>
      <span class="mi-chapter-title">Linear Regression &amp; GD</span>
      <span class="mi-chapter-hook">MSE loss, batch gradient descent from scratch, and convergence plots</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

<div class="mi-part">
  <div class="mi-part-eyebrow">Modules 4–6</div>
  <h3 class="mi-part-title">Neural Networks, CNNs &amp; Transfer Learning</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter04_MLP_and_Backpropagation.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 04</span>
      <span class="mi-chapter-title">MLP &amp; Backpropagation</span>
      <span class="mi-chapter-hook">Solving XOR with a 2-layer neural network and pure NumPy backpropagation</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter05_CNN_Image_Classification.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 05</span>
      <span class="mi-chapter-title">Convolutional Neural Networks</span>
      <span class="mi-chapter-hook">Compact PyTorch nn.Module CNN architecture and tensor shape verification</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter06_Transfer_Learning.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 06</span>
      <span class="mi-chapter-title">Transfer Learning</span>
      <span class="mi-chapter-hook">Freezing a pretrained ResNet-18 backbone and replacing the classifier head</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

## Syllabus Topic Map

| Chapter | Modules | Core Topics |
|---|---|---|
| Chapter 1 | Mod. 0–1 | Vectorized NumPy math, matrix operations, Matplotlib plotting |
| Chapter 2 | Mod. 2 | PyTorch tensors, CPU/GPU detection, automatic differentiation (`autograd`) |
| Chapter 3 | Mod. 3 | MSE loss, batch gradient descent from scratch, convergence plots |
| Chapter 4 | Mod. 4 | Perceptron limits (XOR), 2-layer MLP, pure NumPy backpropagation |
| Chapter 5 | Mod. 5 | 2D convolutions, pooling, compact PyTorch `nn.Module` CNN |
| Chapter 6 | Mod. 6 | Transfer learning: freezing ResNet-18 backbone &amp; replacing head |

## Running the Notebooks

All notebooks run directly in **Google Colab** (PyTorch and `torchvision` are preinstalled). Chapters 1, 3, and 4 use only NumPy and Matplotlib and run anywhere. For local execution:

```bash
git clone https://github.com/choilab-jefferson/intro-deep-learning.git
cd intro-deep-learning
pip install -r requirements.txt
jupyter lab
```

## Copyright Notice

All explanations, code cells, and diagrams are newly authored original works. No publisher textbook text, images, or copyrighted companion notebooks are redistributed.
