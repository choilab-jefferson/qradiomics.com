---
title: "loom v0.7.0 Reference: Providers, Flags, What Changed and the IBSI Suites"
date: "2026-11-28T08:05:00.000-05:00"
lastmod: "2026-12-01T21:00:00.000-05:00"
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
description: "Provider and flag tables, the v0.5.0–v0.7.0 changes and the three IBSI radiomics verification tasks (93 hidden tests) used with loom and nexus-lite."
aliases:
  - /posts/2026-11-28-loom-reference/
---

Part of the **[loom](/loom/)** documentation ([doi:10.5281/zenodo.24734832](https://doi.org/10.5281/zenodo.24734832)). It lists the providers and flags, what changed in `v0.5.0–v0.7.0`, and the IBSI radiomics verification suites that the nexus-lite demos use.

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
| `--output-schema PATH` (new in `v0.6.0`) | Validate the final answer against a JSON Schema (stdlib validator, up to 2 retries) |
| `--max-repeat-calls N` (new in `v0.6.0`) | Loop guard ending in `repeated_call` (exit `1`) after `N` identical consecutive tool calls |
| `--on-compact-cmd "<argv>"` (new in `v0.6.0`) | Run an allowlisted command after compaction and re-inject stdout as working memory |
| `--phi`, `--no-agents-md` | Local-only endpoints; no `AGENTS.md` auto-load |
| `--trace`, `--json`, `loom resume`, `loom capabilities --json` | Trace, result, resume, contract |

The README and [`docs/contract.md`](https://github.com/choilab-jefferson/nexus.loom/blob/main/docs/contract.md) list every flag.

## What's new in v0.7.0

The [v0.7.0 release](https://github.com/choilab-jefferson/nexus.loom/releases/tag/v0.7.0) adds multi-file reads and better support for self-hosted OpenAI-compatible servers. The `schema_version: 1` contract stays additive.

- **Multi-file `read_file`:** `read_file {paths: [...]}` reads up to 8 workspace paths or globs (for example `stages/*.md`) in one call, each under a `--- <path> ---` header with the same confinement, deny globs, PHI rules and per-file cap as a single read. Glob matches refused by policy are skipped without being named.
- **Self-hosted `openai` servers (sglang, vLLM, llama.cpp):** when the base URL is a loopback or private address, loom sends no `temperature`, so the server applies the model card's sampling, and it keeps the model's `reasoning_content` and resends it on later turns (saved in `loom.context.v1`). These requests also get no default HTTP timeout; `LOOM_HTTP_TIMEOUT` sets one. Cloud endpoints are unchanged.
- **`LOOM_EXTRA_BODY` for plain `openai`:** the JSON object is merged into the request, and no default temperature is added when it is set.
- **Reasoning-aware compaction:** reasoning counts toward the context estimate and is dropped first, oldest first, before tool results are folded; the `compaction` trace event reports `reasoning_dropped`.

## What's new in v0.6.1 and v0.6.2

The [v0.6.2 release](https://github.com/choilab-jefferson/nexus.loom/releases/tag/v0.6.2) (Linux and macOS binaries for amd64 and arm64, with `checksums.txt`) adds steering for a running `loom serve` worker and makes key handling explicit:

- **`loom.steer`:** a bus message read between model calls of a running turn (never inside a tool call) and appended as a user message before the next call; traced as a `turn_notice` of kind `steer`. While idle it starts a turn.
- **`loom.followup`:** same shape as `loom.task`, queued to run as the next user turn with its own `loom.result`, never refused as busy.
- **Explicit key file (`--token-file PATH`):** loom no longer falls back to a local key file. Keys come from the environment (standard variable, then the `NEXUS_*` alias), and `--token-file` is the only key file loom reads.

## What's new in v0.6.0

The [v0.6.0 release](https://github.com/choilab-jefferson/nexus.loom/releases/tag/v0.6.0) adds structured-output enforcement, loop guards, and compaction re-injection while keeping the `schema_version: 1` contract additive:

- **JSON Schema output validation (`--output-schema` / `constraints.output_schema`):** validates the final answer with a stdlib JSON Schema validator, feeding violations back for up to 2 retries before `output_schema_invalid` (exit `1`).
- **Repeat-call loop guard (`--max-repeat-calls` / `constraints.max_repeat_calls`):** warns at `N-1` identical consecutive tool calls and ends with `repeated_call` (exit `1`) at `N`.
- **Post-compaction re-injection (`--on-compact-cmd` / `on_compact_cmd`):** runs an allowlisted command after each compaction fold and appends its stdout (up to 8 KiB) as working memory.
- **Citation metadata:** added `CITATION.cff` and Zenodo Concept DOI [10.5281/zenodo.24734832](https://doi.org/10.5281/zenodo.24734832).

## What's new in v0.5.0

The [v0.5.0 release](https://github.com/choilab-jefferson/nexus.loom/releases/tag/v0.5.0) focuses on long runs that must stay inside a context window and recover from tool mistakes.

- **Per-model budgets** (`--model-config`, `--reserve-tokens`), provider-reported token counts for compaction, and one compact-and-retry on a context overflow.
- **`google-agent-platform-openai`**, `LOOM_EXTRA_BODY` and `LOOM_GENERATION_CONFIG` for sampling and thinking settings, and `tools/providerprobe`.
- **Turn-cap notices** (`--turn-warning`, `--no-turn-notices`) that leave the frozen prefix unchanged.
- **`--context-pack`** for an IKB context pack.
- **Recoverable `path_escape`** (fatal only under `--phi`), unlimited consecutive tool errors by default, and extra `TaskResult` fields (`partial_output`, `last_error`, `turns_used`, `max_turns`).
- **Read-tool footers** with the total line count and a `continue with start_line=K` hint.

**Companion version.** [nexus-lite](/nexus-lite/) `v0.7.0` (like every release since `v0.5.4`) installs loom `0.6.2` by default; run `nexus-lite loom install --version 0.7.0` for `v0.7.0` (loop mode needs loom `v0.4.0` or newer).

## Three IBSI radiomics verification suites

`nexus_lite.demos.loom_radiomics_tasks` defines three pluggable benchmark tasks (`--task NAME[,NAME...]|all`) with **93 hidden unit tests** across 12 pure-stdlib modules. The tests live outside the workspace and never appear in any prompt. A reviewer agent sees only failing test names and failure kinds, and rework is bounded to two rounds.

| Task | Worker modules | Hidden tests | Focus |
| :--- | :--- | :---: | :--- |
| `radiomics-firstorder` | `discretise`, `roi`, `moments`, `distribution` | 33 | IBSI fixed bin width and number, 3D ROI extraction and re-segmentation, first-order statistics |
| `radiomics-texture` | `glcm`, `glcm_features`, `glrlm`, `glrlm_features` | 34 | Mask-aware 2D GLCM and GLRLM across four angles and their features |
| `radiomics-stats` | `icc`, `fdr`, `standardise`, `cindex` | 26 | ICC(3,1), Benjamini-Hochberg FDR, train-only z-scoring, Harrell's C-index |

Two notes on what is runnable:

- `python examples/loom_radiomics.py --providers mock` is an **offline scripted run**. loom's mock provider cannot call tools, so scripted in-process agents write the files and loom is never called. It checks the harness, not a model.
- The stale `--no-stm` flag in `nexus_lite/demos/loom_multi_agent.py` (which broke live-provider runs on loom `v0.5.0`) was fixed in `nexus-lite v0.5.2+`.

For full PET SUV standardization see **[qradiomics](/qradiomics/)** `v0.9.11` (`qradiomics.io.dicom.pet_suv`).

---
