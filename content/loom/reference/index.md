---
title: "loom v0.5.0 Reference: Providers, Flags, What Changed and the IBSI Suites"
date: "2026-11-28T08:05:00.000-05:00"
lastmod: "2026-11-28T08:05:00.000-05:00"
categories:
  - "news"
  - "research"
  - "open-source"
  - "ai"
  - "research-tools"
tags:
  - "Loom"
  - "Nexus-Lite"
  - "Go"
  - "CLI"
  - "Radiomics"
  - "Reproducibility"
description: "Provider and flag tables, the v0.5.0 changes and the three IBSI radiomics verification tasks (93 hidden tests) used with loom and nexus-lite."
aliases:
  - /posts/2026-11-28-loom-reference/
---

This post is a detail page of **[Introducing loom](/loom/)**. It lists the providers and flags, what changed in `v0.5.0`, and the IBSI radiomics verification suites that the nexus-lite demos use.

## Providers and flags

| Provider (`--provider`) | Default model | Credential or endpoint |
| :--- | :--- | :--- |
| `auto` (default) | provider default | First key among Anthropic, Gemini, OpenAI, else local `ollama` |
| `gemini`, `gemini-api` | `gemini-3.8-flash` | `GEMINI_API_KEY` or `GOOGLE_API_KEY` |
| `anthropic`, `anthropic-api` | `claude-sonnet-5-5` | `ANTHROPIC_API_KEY` |
| `openai` | `gpt-4o-mini` | `OPENAI_API_KEY` (any OpenAI-compatible endpoint) |
| `ollama` | `qwen3:4b` (`qwen3.5:4b-mlx` on macOS) | `OLLAMA_HOST`, default `http://127.0.0.1:11434` |
| `google-agent-platform` | `gemini-3.8-flash` | `NEXUS_GCP_PROJECT` + `NEXUS_GOOGLE_AGENT_API_KEY` |
| `google-agent-platform-openai` (new in `v0.5.0`) | partner and open models, for example `openai/gpt-oss-120b-maas` | same project and location, key sent as `x-goog-api-key` |
| `typesafe` | `jev-latest` | `TYPESAFE_API_KEY` |
| `mock`, `mock2` | scripted offline responders | none |

`loom models --provider gemini --json` lists the model ids your credentials can use.

| Flag or command | Purpose |
| :--- | :--- |
| `-p "<prompt>"`, `loom run --task-file task.json` | One-shot prompt or structured task |
| `loom serve --bus-dir D --name ID` | Persistent worker (`--max-turns`, `--max-wall`, `--idle-timeout`, `--on-job-exit`, `--report-to`) |
| `--workspace`, `--tools`, `--read-glob`, `--write-glob` | File-tool scope and exposed tools (not a confinement for commands) |
| `--allow-cmd "<prefix>"`, `--max-cmd-timeout` | Command allowlist and timeout clamp |
| `--context-in`, `--context-out`, `--context-pack` | Conversation files, and an IKB context pack in the cached prefix |
| `--max-turns`, `--max-total-tokens`, `--deadline` and friends | Hard budgets |
| `--model-config`, `--reserve-tokens` | Per-model context and output budgets |
| `--phi`, `--no-agents-md` | Local-only endpoints; no `AGENTS.md` auto-load |
| `--trace`, `--json`, `loom resume`, `loom capabilities --json` | Trace, result, resume, contract |

The README and [`docs/contract.md`](https://github.com/choilab-jefferson/nexus.loom/blob/main/docs/contract.md) list every flag.

## What's new in v0.5.0

The [v0.5.0 release](https://github.com/choilab-jefferson/nexus.loom/releases/tag/v0.5.0) focuses on long runs that must stay inside a context window and recover from tool mistakes.

- **Per-model budgets** (`--model-config`, `--reserve-tokens`), provider-reported token counts for compaction, and one compact-and-retry on a context overflow.
- **`google-agent-platform-openai`**, `LOOM_EXTRA_BODY` and `LOOM_GENERATION_CONFIG` for sampling and thinking settings, and `tools/providerprobe`.
- **Turn-cap notices** (`--turn-warning`, `--no-turn-notices`) that leave the frozen prefix unchanged.
- **`--context-pack`** for an IKB context pack.
- **Recoverable `path_escape`** (fatal only under `--phi`), unlimited consecutive tool errors by default, and extra `TaskResult` fields (`partial_output`, `last_error`, `turns_used`, `max_turns`).
- **Read-tool footers** with the total line count and a `continue with start_line=K` hint.

**Companion version.** loom `v0.5.0` pairs with [nexus-lite](/nexus-lite/) `v0.5.1`. Loop mode needs loom `v0.4.0` or newer, and since nexus-lite `v0.5.1` the installer defaults to loom `0.5.0`.

## Three IBSI radiomics verification suites

`nexus_lite.demos.loom_radiomics_tasks` defines three pluggable benchmark tasks (`--task NAME[,NAME...]|all`) with **93 hidden unit tests** across 12 pure-stdlib modules. The tests live outside the workspace and never appear in any prompt. A reviewer agent sees only failing test names and failure kinds, and rework is bounded to two rounds.

| Task | Worker modules | Hidden tests | Focus |
| :--- | :--- | :---: | :--- |
| `radiomics-firstorder` | `discretise`, `roi`, `moments`, `distribution` | 33 | IBSI fixed bin width and number, 3D ROI extraction and re-segmentation, first-order statistics |
| `radiomics-texture` | `glcm`, `glcm_features`, `glrlm`, `glrlm_features` | 34 | Mask-aware 2D GLCM and GLRLM across four angles and their features |
| `radiomics-stats` | `icc`, `fdr`, `standardise`, `cindex` | 26 | ICC(3,1), Benjamini-Hochberg FDR, train-only z-scoring, Harrell's C-index |

Two notes on what is runnable:

- `python examples/loom_radiomics.py --providers mock` is an **offline scripted run**. loom's mock provider cannot call tools, so scripted in-process agents write the files and loom is never called. It checks the harness, not a model.
- The **live-provider path is currently broken** with loom `v0.5.0`: `nexus_lite/demos/loom_multi_agent.py` passes `--no-stm`, which loom removed in `v0.2.3` (`flag provided but not defined: -no-stm`). The one documented set of real runs used loom `v0.2.0`. Wait for an upstream fix before relying on it.

For full PET SUV standardization see **[qradiomics](/qradiomics/)** `v0.9.9` (`qradiomics.io.dicom.pet_suv`).

---
