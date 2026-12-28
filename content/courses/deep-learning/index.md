---
title: "Introduction to Deep Learning"
date: "2026-12-24T12:00:00.000-05:00"
lastmod: "2026-12-28T12:00:00.000-05:00"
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

**Introduction to Deep Learning**. NumPy, PyTorch tensors, autograd, gradient descent, MLPs, CNNs, transfer learning, regularization, and Transformers, GPT &amp; LLMs. Organized into **3 modules (8 focused single-topic Colab labs)** with matching theory notes below.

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
      <span class="mi-chapter-hook">GPU detection &amp; <code>.backward()</code></span>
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
      <span class="mi-chapter-hook"><code>nn.Module</code> CNN &amp; 15-epoch synthetic fit</span>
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
      <span class="mi-chapter-hook">BatchNorm, Dropout, weight decay, <code>state_dict</code></span>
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

**Go deeper:** [NumPy: Absolute Basics for Beginners](https://numpy.org/doc/stable/user/absolute_beginners.html) · [NumPy: Broadcasting](https://numpy.org/doc/stable/user/basics.broadcasting.html)

#### PyTorch Tensors &amp; Autograd

Setting `requires_grad=True` records operations so `.backward()` computes exact gradients via reverse-mode autodiff.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter02_Tensors_and_Autograd.ipynb)

**Go deeper:** [PyTorch: Learn the Basics](https://docs.pytorch.org/tutorials/beginner/basics/intro.html) · [PyTorch: Autograd Mechanics](https://docs.pytorch.org/docs/stable/notes/autograd.html)

#### Linear Regression &amp; GD

Iteratively update $w \leftarrow w - \eta \cdot \nabla w$. Always plot loss curves to diagnose too-small or exploding learning rates $\eta$.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter03_Linear_Regression_GD.ipynb)

**Go deeper:** [Dive into Deep Learning: Optimization](https://d2l.ai/chapter_optimization/index.html) · [Why Momentum Really Works (Distill)](https://distill.pub/2017/momentum/)

### Module 2: Neural Network Architectures

#### MLP &amp; Backpropagation

Nonlinear hidden activations (`tanh`, `ReLU`) break linear separability limits so MLPs can solve XOR via the chain rule.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter04_MLP_and_Backpropagation.ipynb)

**Go deeper:** [3Blue1Brown: Neural Networks](https://www.3blue1brown.com/topics/neural-networks) · [Karpathy: Neural Networks, Zero to Hero](https://karpathy.ai/zero-to-hero.html)

#### CNNs &amp; Training Loop

Always follow `zero_grad() → forward → loss → backward() → step()`. Forgetting `zero_grad()` accumulates stale gradients.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter05_CNN_Image_Classification.ipynb)

**Go deeper:** [Stanford CS231n Notes: Convolutional Networks](https://cs231n.github.io/convolutional-networks/) · [Karpathy: A Recipe for Training Neural Networks](https://karpathy.github.io/2019/04/25/recipe/)

### Module 3: Modern Practices

#### Transfer Learning

Freeze pretrained backbone weights (`requires_grad=False`) when data is small and train only the new head first.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter06_Transfer_Learning.ipynb)

**Go deeper:** [PyTorch: Transfer Learning Tutorial](https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html) · [MONAI Tutorials (medical imaging)](https://github.com/Project-MONAI/tutorials)

#### Regularization &amp; Checkpointing

Switch `model.eval()` before validation so BatchNorm uses running stats and Dropout disables. Reload safely with `weights_only=True`.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter07_Regularization_and_Checkpointing.ipynb)

**Go deeper:** [Dropout (Srivastava et al., JMLR 2014)](https://jmlr.org/papers/v15/srivastava14a.html) · [PyTorch: Saving and Loading Models](https://docs.pytorch.org/tutorials/beginner/saving_loading_models.html) · [PyTorch: Reproducibility](https://docs.pytorch.org/docs/stable/notes/randomness.html)

#### Transformers, GPT &amp; LLMs

![Decoder-only Transformer (GPT) pipeline](images/transformer-gpt.svg)

- **Tokens &amp; Embeddings:** NLP splits text into tokens, maps them to IDs, and adds positional information.
- **Scaled Dot-Product Self-Attention:** $\text{softmax}(QK^T / \sqrt{d_k})V$ lets each token weigh relevant context across the sequence.
- **Causal Masking (GPT):** Masking future tokens means each position attends only to itself and earlier tokens, so the model learns to predict the next one.
- **From GPT to LLMs:** Pretraining learns broad patterns, instruction tuning aligns responses, and verification catches hallucinations.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/intro-deep-learning/blob/main/Chapter08_Transformers_GPT_and_LLMs.ipynb)

**Go deeper:** [Attention Is All You Need](https://arxiv.org/abs/1706.03762) · [The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/) · [Hugging Face LLM Course](https://huggingface.co/learn/llm-course/chapter1/1)


## Further Study

- [Dive into Deep Learning](https://d2l.ai/): free interactive textbook with runnable code
- [Understanding Deep Learning (Prince)](https://udlbook.github.io/udlbook/): free PDF textbook with notebooks
- [Practical Deep Learning for Coders](https://course.fast.ai/): hands-on course starting from working models
- [Stanford CS231n](https://cs231n.stanford.edu/): deep learning for computer vision

## Running the Notebooks

All notebooks run directly in **Google Colab** with zero local setup. For local execution:

```bash
git clone https://github.com/choilab-jefferson/intro-deep-learning.git
cd intro-deep-learning
pip install -r requirements.txt
jupyter lab
```
