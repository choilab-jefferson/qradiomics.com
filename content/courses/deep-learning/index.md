---
title: "Introduction to Deep Learning"
date: "2026-12-24T12:00:00.000-05:00"
lastmod: "2026-12-24T15:15:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Python"
  - "Google Colab"
description: "NumPy, PyTorch tensors, autograd, gradient descent, MLPs, CNNs, transfer learning & regularization."
schema: "course"
math: true
---

**Introduction to Deep Learning** — NumPy, PyTorch tensors, autograd, gradient descent, MLPs, CNNs, transfer learning & regularization. Authored by **Wookjin Choi, Ph.D.** as a 100% original, copyright-clean open course *(historical curriculum reference: VSU CSCI 640, Fall 2021)*.

**License:** MIT (code) / CC BY 4.0 (text) · **Course Hub:** [All Courses](/courses/) · **Repo:** [choilab-jefferson/intro-deep-learning](https://github.com/choilab-jefferson/intro-deep-learning)

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter01_NumPy_and_Matplotlib.ipynb" target="_blank" rel="noopener">Open Chapter 1 in Colab</a>
  <a class="q-btn" href="https://github.com/choilab-jefferson/intro-deep-learning" target="_blank" rel="noopener">GitHub Repo</a>
</div>

## Modules &amp; Colab Notebooks

<div class="mi-part">
  <div class="mi-part-eyebrow">Chapters 1–7</div>
  <h3 class="mi-part-title">Introduction to Deep Learning</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter01_NumPy_and_Matplotlib.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 01</span>
      <span class="mi-chapter-title">NumPy &amp; Matplotlib</span>
      <span class="mi-chapter-hook">Vectorized math, matrix ops, feature-map plots</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter02_Tensors_and_Autograd.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 02</span>
      <span class="mi-chapter-title">Tensors &amp; Autograd</span>
      <span class="mi-chapter-hook">PyTorch tensors, GPU detection, .backward()</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter03_Linear_Regression_GD.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 03</span>
      <span class="mi-chapter-title">Linear Regression &amp; GD</span>
      <span class="mi-chapter-hook">MSE loss, batch gradient descent, loss curve</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter04_MLP_and_Backpropagation.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 04</span>
      <span class="mi-chapter-title">MLP &amp; Backpropagation</span>
      <span class="mi-chapter-hook">Solving XOR with a 2-layer NumPy neural net</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter05_CNN_Image_Classification.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 05</span>
      <span class="mi-chapter-title">CNNs &amp; Training Loop</span>
      <span class="mi-chapter-hook">Compact nn.Module CNN &amp; 15-epoch synthetic fit</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter06_Transfer_Learning.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 06</span>
      <span class="mi-chapter-title">Transfer Learning</span>
      <span class="mi-chapter-hook">Freezing ResNet-18 backbone &amp; replacing head</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter07_Regularization_and_Checkpointing.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 07</span>
      <span class="mi-chapter-title">Regularization &amp; Saving</span>
      <span class="mi-chapter-hook">BatchNorm, Dropout, weight decay, state_dict</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

## Syllabus Topic Map

| Chapter | Core Topics |
|---|---|
| Chapter 1 | Scientific Python foundations |
| Chapter 2 | Tensors &amp; automatic differentiation |
| Chapter 3 | Optimization from scratch |
| Chapter 4 | Multilayer perceptrons &amp; backprop |
| Chapter 5 | Convolutional networks &amp; training |
| Chapter 6 | Pretrained backbones &amp; fine-tuning |
| Chapter 7 | Generalization &amp; checkpointing |


## Lecture Notes

Read the concise study notes for each chapter below, then open the matching **Colab notebook** to run and modify the code interactively.

### Chapter 1: NumPy & Matplotlib Foundations

- **Vectorization:** Replace slow Python loops over array elements with NumPy matrix/broadcast operations (`X @ w`) executed in compiled C/BLAS.
- **Shapes first:** Always print `.shape` before debugging matrix math — mismatched shapes cause the vast majority of beginner bugs.

[Open Chapter 1 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter01_NumPy_and_Matplotlib.ipynb)

### Chapter 2: PyTorch Tensors & Autograd

- **Dynamic computation graph:** Setting `requires_grad=True` tells PyTorch to record every operation; calling `.backward()` applies reverse-mode autodiff (backpropagation) and stores gradients in `.grad`.
- **Device portability:** Write device-agnostic code (`device = "cuda" if torch.cuda.is_available() else "cpu"`) so the exact same notebook runs on CPU or Colab GPU.

[Open Chapter 2 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter02_Tensors_and_Autograd.ipynb)

### Chapter 3: Linear Regression & Gradient Descent

- **Core optimization loop:** Predict $\hat{y}$, measure MSE loss, compute gradients $\partial L / \partial w$, and update $w \leftarrow w - \eta \cdot \nabla w$.
- **Learning rate $\eta$:** Too small converges painfully slowly; too large oscillates or diverges (`NaN`). Always plot the training loss curve!

[Open Chapter 3 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter03_Linear_Regression_GD.ipynb)

### Chapter 4: Perceptron, MLP & Backpropagation

- **Why hidden layers matter:** A single linear layer draws only one hyperplane and **cannot solve XOR**. Adding a hidden layer with a nonlinear activation (`tanh`, `ReLU`) lets the network learn curved decision boundaries.
- **Chain rule:** Backpropagation propagates error gradients layer-by-layer from output back to input weights efficiently.

[Open Chapter 4 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter04_MLP_and_Backpropagation.ipynb)

### Chapter 5: Convolutional Neural Networks & Training Loop

- **Spatial inductive bias:** `Conv2d` shares small filters across the whole image, cutting parameter count dramatically versus flattening raw pixels into a dense layer.
- **Canonical PyTorch training loop:** `opt.zero_grad()` → `logits = model(x)` → `loss = criterion(logits, y)` → `loss.backward()` → `opt.step()`. Forgetting `zero_grad()` accumulates stale gradients across steps!

[Open Chapter 5 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter05_CNN_Image_Classification.ipynb)

### Chapter 6: Transfer Learning Workflow

- **Feature extraction:** Freeze pretrained backbone weights (`requires_grad = False`) and replace only the final classifier head (`model.fc = nn.Linear(in_features, num_classes)`) when data is small.
- **Fine-tuning:** Optionally unfreeze later backbone layers with a smaller learning rate once the new head stabilizes.

[Open Chapter 6 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter06_Transfer_Learning.ipynb)

### Chapter 7: Regularization, Dropout, BatchNorm & Checkpointing

- **Fighting overfitting:** `BatchNorm1d` stabilizes activation distributions, `Dropout` randomly zeroes units during training to prevent co-adaptation, and `weight_decay` applies L2 shrinkage.
- **`model.train()` vs. `model.eval()`:** Always switch modes before validation/inference so BatchNorm uses running stats and Dropout turns off.
- **Safe saving:** Persist weights via `torch.save(model.state_dict(), path)` and reload with `weights_only=True` — more portable and safer than pickling whole model objects.

[Open Chapter 7 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter07_Regularization_and_Checkpointing.ipynb)

## Running the Notebooks

All notebooks run directly in **Google Colab** with zero local setup. For local execution:

```bash
git clone https://github.com/choilab-jefferson/intro-deep-learning.git
cd intro-deep-learning
pip install -r requirements.txt
jupyter lab
```

## Copyright Notice

All explanations, exercises, code cells, and plots are newly authored original works. No third-party textbook text, publisher figures, vendor lab manuals, or student records are redistributed.
