---
title: "Introduction to Deep Learning"
date: "2026-12-24T12:00:00.000-05:00"
lastmod: "2026-12-24T15:30:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Python"
  - "Google Colab"
description: "NumPy, PyTorch tensors, autograd, gradient descent, MLPs, CNNs, transfer learning, regularization, and Transformers, GPT & LLMs."
schema: "course"
math: true
---

**Introduction to Deep Learning**. NumPy, PyTorch tensors, autograd, gradient descent, MLPs, CNNs, transfer learning, regularization, and Transformers, GPT &amp; LLMs. Organized into **3 modules (8 focused single-topic Colab labs)** with matching theory notes below *(historical curriculum reference: VSU CSCI 640 (Fall 2021))*.

**License:** MIT (code) / CC BY 4.0 (text) · **Course Hub:** [All Courses](/courses/) · **Repo:** [choilab-jefferson/intro-deep-learning](https://github.com/choilab-jefferson/intro-deep-learning)

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter01_NumPy_and_Matplotlib.ipynb" target="_blank" rel="noopener">Start First Lab in Colab</a>
  <a class="q-btn" href="#lecture-notes">Read Lecture Notes</a>
  <a class="q-btn" href="https://github.com/choilab-jefferson/intro-deep-learning" target="_blank" rel="noopener">GitHub Repo</a>
</div>

## Modules &amp; Colab Labs

<div class="mi-part">
  <div class="mi-part-eyebrow">Module 1</div>
  <h3 class="mi-part-title">Tensors &amp; Optimization</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter01_NumPy_and_Matplotlib.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 1 · 1</span>
      <span class="mi-chapter-title">NumPy &amp; Matplotlib</span>
      <span class="mi-chapter-hook">Vectorized math, matrix ops, plots</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter02_Tensors_and_Autograd.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 1 · 2</span>
      <span class="mi-chapter-title">PyTorch Tensors &amp; Autograd</span>
      <span class="mi-chapter-hook">GPU detection &amp; `.backward()`</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter03_Linear_Regression_GD.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 1 · 3</span>
      <span class="mi-chapter-title">Linear Regression &amp; GD</span>
      <span class="mi-chapter-hook">MSE loss, batch gradient descent, loss curve</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>
<div class="mi-part">
  <div class="mi-part-eyebrow">Module 2</div>
  <h3 class="mi-part-title">Neural Network Architectures</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter04_MLP_and_Backpropagation.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 2 · 1</span>
      <span class="mi-chapter-title">MLP &amp; Backpropagation</span>
      <span class="mi-chapter-hook">Solving XOR with a 2-layer NumPy net</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter05_CNN_Image_Classification.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 2 · 2</span>
      <span class="mi-chapter-title">CNNs &amp; Training Loop</span>
      <span class="mi-chapter-hook">`nn.Module` CNN &amp; 15-epoch synthetic fit</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>
<div class="mi-part">
  <div class="mi-part-eyebrow">Module 3</div>
  <h3 class="mi-part-title">Modern Practices</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter06_Transfer_Learning.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 3 · 1</span>
      <span class="mi-chapter-title">Transfer Learning</span>
      <span class="mi-chapter-hook">Freezing ResNet-18 &amp; replacing classifier head</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter07_Regularization_and_Checkpointing.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 3 · 2</span>
      <span class="mi-chapter-title">Regularization &amp; Checkpointing</span>
      <span class="mi-chapter-hook">BatchNorm, Dropout, weight decay, `state_dict`</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter08_Transformers_GPT_and_LLMs.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 3 · 3</span>
      <span class="mi-chapter-title">Transformers, GPT &amp; LLMs</span>
      <span class="mi-chapter-hook">Tokens, self-attention, causal masking, next-token prediction</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

## Quick Reference: CNN Architecture &amp; Training Modes

![CNN classification pipeline](images/cnn-pipeline.svg)

| Mode | `BatchNorm` Behavior | `Dropout` Behavior | When to Use |
|---|---|---|---|
| `model.train()` | Uses batch stats &amp; updates running stats | Randomly drops units | Training loop only |
| `model.eval()` | Uses saved running stats | Disabled (identity) | Validation &amp; inference |

## Lecture Notes

### Module 1: Tensors &amp; Optimization

#### NumPy &amp; Matplotlib

Replace Python element loops with BLAS-backed matrix operations (`X @ w`). Always inspect `.shape` first when debugging.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter01_NumPy_and_Matplotlib.ipynb)

#### PyTorch Tensors &amp; Autograd

Setting `requires_grad=True` records operations so `.backward()` computes exact gradients via reverse-mode autodiff.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter02_Tensors_and_Autograd.ipynb)

#### Linear Regression &amp; GD

Iteratively update $w \leftarrow w - \eta \cdot \nabla w$. Always plot loss curves to diagnose too-small or exploding learning rates $\eta$.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter03_Linear_Regression_GD.ipynb)

### Module 2: Neural Network Architectures

#### MLP &amp; Backpropagation

Nonlinear hidden activations (`tanh`, `ReLU`) break linear separability limits so MLPs can solve XOR via the chain rule.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter04_MLP_and_Backpropagation.ipynb)

#### CNNs &amp; Training Loop

Always follow `zero_grad() → forward → loss → backward() → step()`. Forgetting `zero_grad()` accumulates stale gradients.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter05_CNN_Image_Classification.ipynb)

### Module 3: Modern Practices

#### Transfer Learning

Freeze pretrained backbone weights (`requires_grad=False`) when data is small and train only the new head first.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter06_Transfer_Learning.ipynb)

#### Regularization &amp; Checkpointing

Switch `model.eval()` before validation so BatchNorm uses running stats and Dropout disables. Reload safely with `weights_only=True`.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter07_Regularization_and_Checkpointing.ipynb)

#### Transformers, GPT &amp; LLMs

![Decoder-only Transformer (GPT) pipeline](images/transformer-gpt.svg)

- **Tokens &amp; Embeddings:** NLP splits text into tokens, maps them to IDs, and adds positional information.
- **Scaled Dot-Product Self-Attention:** $\text{softmax}(QK^T / \sqrt{d_k})V$ lets each token weigh relevant context across the sequence.
- **Causal Masking (GPT):** Masking future tokens ensures each position predicts only the next token.
- **From GPT to LLMs:** Pretraining learns broad patterns, instruction tuning aligns responses, and verification catches hallucinations.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter08_Transformers_GPT_and_LLMs.ipynb)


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
