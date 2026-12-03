---
title: "qradiomics: Workflow Orchestration, Assembly and Agent Integration"
date: "2026-11-28T08:50:00.000-05:00"
lastmod: "2026-11-28T08:50:00.000-05:00"
categories:
  - "news"
  - "research"
  - "open-source"
  - "research-tools"
tags:
  - "QRadiomics"
  - "Radiomics"
  - "Workflow"
  - "Nextflow"
  - "Nexus-Lite"
  - "Loom"
  - "CLI"
description: "Packaged Nextflow and inline orchestration, workflow plan templates, agentic radiomics with nexus-lite and loom, and the qradiomics AI-agent skill."
aliases:
  - /posts/2026-11-28-qradiomics-workflows-and-agents/
---

Part of the **[qradiomics](/qradiomics/)** documentation. It covers workflow orchestration and assembly, the agentic use of `qr`, and the AI-agent skill. The tools themselves are described in [nexus-lite](/nexus-lite/) and [loom](/loom/).

## Kick-off for AI coding agents

The repo ships `scripts/kickoff.sh`, which clones the repo (if not already), creates a `.venv`, runs `pip install -e .`, `qr info`, and the smoke tests.

**Drop-in prompt for an AI coding agent:**

> You are working on qradiomics, a lung-radiomics CLI toolkit at
> `github.com/choilab-jefferson/qradiomics`. Do this:
>
> 1. Run the kick-off (clones, installs, verifies):
>    ```
>    curl -sSL https://raw.githubusercontent.com/choilab-jefferson/qradiomics/main/scripts/kickoff.sh | bash
>    ```
> 2. `cd qradiomics` and read `AGENTS.md` for operations (conventions,
>    layout, don'ts, citations). Do **not** log PHI, do **not** push
>    to remotes, do **not** invent new public dataset URLs; use only
>    the ones documented in AGENTS.md.
> 3. If your agent supports skills (e.g. Claude Code), the repo ships one at
>    `.claude/skills/qradiomics/`. It auto-triggers here and maps the whole
>    `qr` CLI, the Python API, workflow/pipeline authoring, and how to test on
>    TCIA data. See **AI-Agent Skill** below.

Env knobs: `QR_REPO_URL`, `QR_REPO_DIR`, `QR_BRANCH`, `QR_PYTHON`, `QR_VENV` (set to `-` to skip the venv), `QR_SKIP_SMOKE=1` to skip pytest.

## Packaged Workflow Orchestration (`inline` Default & Packaged Nextflow `nf/main.nf`)

In `v0.9.8+`, `qradiomics` replaces per-cohort Nextflow scaffolding with a single packaged Nextflow pipeline (`qradiomics/nf/main.nf`: `QR_PRE → QR_CASE → QR_PAIR → QR_POST`) alongside the zero-dependency default `inline` executor (`qr workflow scaffold -e nextflow|prefect` is deprecated). Plans validated against contracted 13-column **pair manifests** (`qr select validate pairs.parquet`) execute identically locally or on SLURM:

```bash
qr workflow run plan.json                                   # inline (default, zero external orchestrator)
qr workflow run plan.json --executor nextflow \             # packaged nf/main.nf with -resume
    --profile slurm --max-forks 16 --on-error ignore
```

`--pairs` + `--coverage` in `qr results merge` carry every `ok`/`skipped`/`failed` pair status forward into the merged clinical/radiomics output for transparent auditability.

## Workflow Assembly

The canonical four-stage data flow is encoded in the template library that `qr workflow plan` draws from:

| Template | Stages covered | When to use |
|---|---|---|
| `nrrd_survival` | data → features → modeling | cohort already in NRRD form |
| `dicom_survival` | data → image → features → modeling | cohort ships as DICOM + RTSTRUCT |
| `dicom_to_ml` | data → image → features → modeling (ML) | full end-to-end DICOM → trained model + CV metrics + held-out evaluation |

```bash
qr workflow plan -t dicom_to_ml \
    -d /data/cohort -c clinical.csv \
    --roi GTV --pattern nsclc-survival \
    --engine rtools \
    -o plan.json
qr workflow run plan.json                                    # default inline executor
qr workflow run plan.json --executor nextflow --profile local
```

The plan is plain JSON/YAML, so agents can read, mutate, and re-run without re-templating.

## Agentic Radiomics: Beyond the CLI

As the field of medical physics shifts towards AI-driven automation, `qradiomics` is designed to be more than just a tool for humans; it is built to be the **engine for a Radiomics Agent**.

### Why qradiomics is "Agent-Ready":
*   **Structured I/O:** Every command supports JSON output, allowing LLM-based agents to parse results and make autonomous decisions.
*   **Workflow Scaffolding:** Agents can generate complex Nextflow or Snakemake pipelines by simply describing the desired study design in natural language.
*   **Self-Correction:** If a feature extraction fails due to DICOM header inconsistencies, the CLI provides structured error codes that an AI agent can use to suggest (or apply) data cleaning fixes.
*   **Integration with Gemini Gems:** Our specialized [Medical Physics Gem](/posts/2026-05-24-announcing-gemini-gem-for-computational-medical-physics/) is pre-trained on `qradiomics` syntax, acting as a high-level **Radiomics Agent** that can write and execute your research code.
*   **Colab-Ready Multi-Agent Orchestration (`nexus-lite v0.5.4` on PyPI):** Coordinate parallel agent swarms, 3-stage verification pipelines (`driver` → `navigator` → `verifier` → `refiner`), 5-turn peer-to-peer A2A reviews (`interact`), 5-phase autonomous cooperative problem-solving (`cooperate`), file-native bus + `bus wait`, `agent run` & `LoomAdapter.serve()` loop mode, `pyexec` persistent Python kernel, `ballot` voting, `xrun`-parity detached `job` ledgers, zero-preinstall Colab/sandbox compute (`nexus_lite.compute`) & Colab Agent PCs, and 100% local Ollama GPU/CPU swarms (`gemma4:12b`, `qwen3.8:27b`, `lfm3:1.7b`) across 7 PyPI-direct Colab notebooks (with dependency-free stdlib PTYs `nexus_lite.pty` and Google Drive FUSE `/tmp` socket fallback) via **[nexus-lite](/nexus-lite/)** (`pip install nexus-lite`, [choilab-jefferson/nexus.lite](https://github.com/choilab-jefferson/nexus.lite)).
*   **Sandboxed Leaf-Agent Execution & Hidden-Test Radiomics Benchmarks (`loom v0.6.2`):** Run deterministic, dependency-free single-agent leaf workers with workspace and `--tools`/glob confinement, shared-workspace per-file locks, background `job_*` tools, shell-less `run_readonly`, multi-turn `loom.context.v1` piping (`--context-in`/`--context-out`), persistent `loom serve` file-bus loop mode (`pkg/filebus`), `--output-schema` validation, `--max-repeat-calls` loop guard, `--phi` local-only model enforcement, and 93 hidden IBSI radiomics verification tests (`radiomics-firstorder`, `radiomics-texture`, `radiomics-stats`) via **[loom](/loom/)** ([choilab-jefferson/nexus.loom](https://github.com/choilab-jefferson/nexus.loom)).

## AI-Agent Skill (Antigravity, Claude Code & Cross-Agent `.agents/skills/`)

The repo ships a first-class **agent skill** at `.claude/skills/qradiomics/` alongside a mirrored cross-agent copy at `.agents/skills/qradiomics/` (for **Google Antigravity (`agy`)**, Codex, and other Agent Skills runtimes). It auto-triggers whenever you work in the repository, and uses a **PyPI-first install block** (`pip install qradiomics`, native `rtools` default everywhere with `pyradiomics` strictly optional), so agents use `qr select validate`, `qr extract`, `qr results merge`, and packaged Nextflow execution rather than guessing.

It uses progressive disclosure: a short `SKILL.md` plus focused references the agent opens only when the task lands in them:

| File | Covers |
|---|---|
| `SKILL.md` | The `data → image → features → modeling` flow, PyPI-first pure-Python quickstart, a stage-by-stage map of every `qr` command, and the non-negotiables (no PHI in logs, no `git add -A`, no push without confirmation) |
| `references/cli.md` | Every `qr` command group (including `qr select validate` pair manifests and `--case`), its options, and copy-paste recipes |
| `references/python-api.md` | `qradiomics.feature.rtools`, `qradiomics.atomic`, `qradiomics.io`, `qradiomics.shape` with real signatures |
| `references/workflows.md` | Authoring workflows: `WorkflowPlan` data model, `inline` default executor, and packaged Nextflow `nf/main.nf` execution |
| `references/testing.md` | Validating work: offline phantom smoke, IBSI reference parity (`270/270`), and end-to-end runs on TCIA public data |
| `references/pipelines.md` | Shipped LIDC-IDRI/LUNGx reproducibility patterns, `lung1_survival_colab.ipynb`, and `ibsi1_phantom_colab.ipynb` workflows |

**Driving `qradiomics` in Google Colab & with Antigravity (`agy`) + `nexus-lite`:**
1. **Tier 1 (Primary in-notebook bootstrap):** Install `qradiomics>=0.9.10` and `nexus-lite>=0.5.0` directly from PyPI, run `nexus_lite.colab.ensure_env()` inside Colab, and execute `qr select validate` → `qr extract` → `qr results merge` → `qr analyze survival` with zero external daemons or C++ builds (demonstrated in **Demo 8** of [`qradiomics_medimage_colab_demo.ipynb`](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/qradiomics_medimage_colab_demo.ipynb)).
2. **Tier 2 (Optional remote IDE/CLI bridge):** Start `nexus_lite.colab.tunnel.start_tunnel()` inside Colab and connect a local `agy`, Claude Code, or `nexus-lite` swarm over `POST /exec` (`nexus_lite.compute.run_on_colab`) to orchestrate multi-case extractions on remote Colab GPUs without leaving your editor.

**Using the skill locally.** Open the repo in Antigravity or Claude Code, or copy `.agents/skills/qradiomics/` / `.claude/skills/qradiomics/` into any project. Both `v0.9.10` Google Colab notebooks, [![LUNG1 Survival Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/choilab-jefferson/qradiomics/blob/main/examples/lung1_survival_colab.ipynb) ([`examples/lung1_survival_colab.ipynb`](https://github.com/choilab-jefferson/qradiomics/blob/main/examples/lung1_survival_colab.ipynb)) and [![IBSI-1 Phantom Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/choilab-jefferson/qradiomics/blob/main/examples/ibsi1_phantom_colab.ipynb) ([`examples/ibsi1_phantom_colab.ipynb`](https://github.com/choilab-jefferson/qradiomics/blob/main/examples/ibsi1_phantom_colab.ipynb)), and full wiki docs live on the [project wiki](https://github.com/choilab-jefferson/qradiomics/wiki).

