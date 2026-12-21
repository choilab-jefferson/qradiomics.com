---
title: "nexus-lite Demos, the loom IBSI Benchmark and the Seven Colab Notebooks"
date: "2026-11-28T08:15:00.000-05:00"
lastmod: "2026-11-28T08:15:00.000-05:00"
categories:
  - "news"
  - "research"
  - "open-source"
  - "ai"
  - "research-tools"
tags:
  - "Nexus-Lite"
  - "Google Colab"
  - "Ollama"
  - "QRadiomics"
  - "medimage"
  - "Radiomics"
  - "Reproducibility"
description: "Four recorded qradiomics and medimage demos, the loom IBSI benchmark, and seven nexus-lite Google Colab notebooks with local Ollama swarms."
aliases:
  - /posts/2026-11-28-nexus-lite-demos-and-colab/
---

Part of the **[nexus-lite](/nexus-lite/)** documentation. It collects the imaging demos that ship with the project, the loom IBSI benchmark with its caveats, and the seven Google Colab notebooks with the local-swarm and remote-compute examples.

## What exists today

The notebook [`qradiomics_medimage_colab_demo.ipynb`](https://github.com/choilab-jefferson/nexus.lite/blob/main/notebooks/qradiomics_medimage_colab_demo.ipynb) (the only notebook that pins versions: `nexus-lite[demos]>=0.5.0`, `qradiomics>=0.9.8`) and the `nexus-lite-demo` CLI run four workflows with live `agy`, `opencode` or `claude` agents:

```bash
nexus-lite-demo demo phantom-swarm --agent multi-tier   # also: hipaa-pipeline, multimodal-swarm, lung1-audit
```

```python
from nexus_lite import demos
demos.run_phantom_shape_swarm()
demos.run_hipaa_privacy_pipeline()
demos.run_multimodal_imaging_swarm()
demos.run_lung1_audit_pipeline(n_patients=60)
```

The older top-level names such as `nl.run_phantom_shape_swarm()` still work but raise a `DeprecationWarning`. The outputs below were recorded in Colab with an earlier release (v0.3.x), before the v0.4.0 message-id change, so treat them as examples of what the workflows produce.

| Demo | Agents | What it checks |
| :--- | :--- | :--- |
| 1. Shape swarm (`qradiomics.shape`) | 3 parallel workers | 3D spiculation (`spic6`, [Choi *et al.*, *CMPB* 2021](https://doi.org/10.1016/j.cmpb.2020.105839)) and 180-D `AHSN` ([Choi & Choi, *CMPB* 2014](https://doi.org/10.1016/j.cmpb.2013.08.015)) on 5 synthetic nodule phantoms |
| 2. DICOM de-identification (`qr anonymize`) | driver, verifier, refiner | 24 planted PHI tag instances removed, 0 residual, Hounsfield units and spacing preserved |
| 3. Multi-modality swarm | 3 parallel workers | CT L3 body composition, CHAOS MRI fat fraction, ACRIN 6668 PET SUV against QIBA ranges |
| 4. Lung1 audit | driver, navigator, verifier | Target leakage, hold-out variance and multiple testing on NSCLC-Radiomics |

Recorded Demo 1 features (`spic_Np` counts spiculation peaks):

| Phantom | Voxels | `spic_Np` | `spic_Na` | `spic_s1` | `spic_s2` |
|---|---:|---:|---:|---:|---:|
| `soft_benign_nodule` | 925 | 31.0 | 1.0 | -0.3041 | 0.0730 |
| `soft_lobulated_nodule` | 1506 | 27.0 | 2.0 | -0.3326 | 0.1005 |
| `soft_lung_cancer_spiculated` | 4204 | 56.0 | 5.0 | -0.8174 | 1.0499 |

![Demo 1: 3D spiculation and 180-D AHSN swarm results from Google Colab](images/demo1-spic6-ahsn-swarm.png)

![Demo 3: CT body composition, CHAOS MRI steatosis and ACRIN 6668 PET SUV from Google Colab](images/demo3-multimodal-ct-mri-pet.png)

The Lung1 audit contrasts a leaked survival column (AUC 1.000) with leak-free cross-validation, and places a 60-patient subset (c-index 0.482) beside the full cohort (*n* = 419, c-index 0.579, internal 5-fold cross-validation).

![Demo 4: Lung1 target leakage versus leak-free cross-validation and cohort-scale reproducibility](images/demo4-lung1-leakage-reproducibility.png)

## The loom IBSI benchmark, stated accurately

`nexus_lite.demos.loom_multi_agent` compares an orchestrator, workers and a reviewer against a single-agent baseline on three IBSI-style tasks with 93 hidden tests. The task tables are in the [loom post](/loom/reference/#three-ibsi-radiomics-verification-suites). Two honest notes:

- `python examples/loom_radiomics.py --providers mock` is an **offline scripted run**. loom's mock provider cannot call tools, so scripted in-process agents write the files and loom is never called. It checks the harness, not a model.
- The **live-provider path is currently broken** with loom v0.5.0: `loom_multi_agent.py` line 230 passes `--no-stm`, a flag loom removed in v0.2.3 (loom answers `flag provided but not defined: -no-stm`; present in the 0.5.0 wheel too). The documented real runs used loom v0.2.0. Do not rely on it until upstream fixes it.

## Colab, local LLM swarms and remote compute

Eight notebooks ship in [`notebooks/`](https://github.com/choilab-jefferson/nexus.lite/tree/main/notebooks). Only the qradiomics notebook pins versions; the others run `pip install -qU nexus-lite`.

| Notebook | Runtime | Focus |
| :--- | :--- | :--- |
| [1. Core primitives](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/nexus_lite_colab_demo.ipynb) | Free Colab | PTYs, Drive credential sync, bus pointers, swarms, pipelines, `interact`, `cooperate`, loom cell |
| [2. QRadiomics + MedImage](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/qradiomics_medimage_colab_demo.ipynb) | Free Colab | The imaging demos above |
| [3. Kernel primitives](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/kernel_primitives_colab.ipynb) | Free Colab | Memory tiers, bus cursors, ballots, ledgers, PHI redaction, remote compute |
| [4. loom + IBSI suite](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/loom_multi_agent_colab.ipynb) | Free Colab | Installer, team vs baseline, failure injection (see the live-path caveat above) |
| [5. Local swarm, T4](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/local_llm_swarm_colab_t4.ipynb) | T4 GPU | One 4-bit `gemma4:12b`, a 3-agent swarm and a 3-stage pipeline |
| [6. Local swarm, A100](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/local_llm_swarm_colab_a100_pro.ipynb) | A100 (Pro) | `qwen3.8:27b` and `gemma4:12b` resident together for cross-family review |
| [7. Tiny 6-agent swarm](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/local_llm_swarm_colab_tiny.ipynb) | T4 or CPU | `lfm3:1.7b` and `gemma4:e2b`, six specialists in parallel |
| [8. herdr agent team](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/herdr_agent_team_colab.ipynb) | Free Colab | Two `agy` agents in [herdr](https://herdr.dev) panes talk over the bus, a bridge wakes the idle one, a loom worker joins ([post](/posts/2026-12-20-herdr-lite-loom-agent-workspace/)) |

The local swarms use [`examples/ollama_agent.py`](https://github.com/choilab-jefferson/nexus.lite/blob/main/examples/ollama_agent.py), which sends `think: false` by default since `v0.5.0` (`--think` opts in) and makes no external API calls. Swarms and pipelines are kernel functions, and parallelism comes from the number of specs (and `OLLAMA_NUM_PARALLEL` on the model side):

```python
import nexus_lite as nl

specs = [{"name": "arch", "prompt": "..."}, {"name": "sec", "prompt": "..."}]   # see examples/ for full specs
results = nl.run_swarm(specs, caller="orchestrator", timeout=900.0)
```

Zero-preinstall remote compute ships the kernel and a workload to a Colab tunnel or an isolated local sandbox. This snippet is from the project examples and was not executed for this post:

```python
import nexus_lite as nl
from nexus_lite.colab import tunnel

srv = tunnel.start_tunnel(port=18765, tunnel=False, token="demo-token")
workload = 'nl.init()\nRESULT = {"bins": [int((x - 10.0) // 5.0) + 1 for x in (10.0, 15.5, 22.0, 30.1)]}'
res = nl.run_on_colab(url=srv["local_url"], token=srv["token"], python=workload)
print(res["result"])   # {'bins': [1, 2, 3, 5]}
tunnel.stop_tunnel()
```
