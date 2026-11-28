---
title: "Introducing nexus-lite: Colab-Ready Multi-Agent Orchestration for Quantitative Medical Imaging and Radiomics"
date: "2026-10-28T19:00:00.000-04:00"
lastmod: "2026-11-28T18:00:00.000-05:00"
math: true
categories:
  - "news"
  - "research"
  - "open-source"
  - "ai"
  - "research-tools"
tags:
  - "Nexus-Lite"
  - "Loom"
  - "Multi-Agent"
  - "QRadiomics"
  - "medimage"
  - "Google Colab"
  - "Ollama"
  - "Radiomics"
  - "DICOM"
  - "Reproducibility"
cover:
  image: "images/nexus-lite-overview.svg"
  alt: "nexus-lite multi-agent architecture orchestrating qradiomics, medimage, local LLM swarms, and loom workflows in Google Colab and local workstations"
  relative: true
aliases:
  - /2026/10/28/introducing-nexus-lite/
  - /nexus-lite/
description: "nexus-lite v0.5.0 is a dependency-free Python kernel that lets CLI agents, a human lead and sandboxed loom workers share one file-based message bus, detached jobs and a ledger, with 7 Google Colab notebooks and radiomics workflows built on qradiomics and medimage."
---

**[nexus-lite](https://github.com/choilab-jefferson/nexus.lite)** (`v0.5.0`, MIT, [PyPI](https://pypi.org/project/nexus-lite/)) is a Python standard-library kernel (`dependencies = []`) that coordinates CLI agents as processes. It gives them a shared message bus made of plain files, wake-up signals, detached jobs with a step ledger, voting done by code, and a wiki. The agents it drives are the ones you already use: Antigravity (`agy`), OpenCode, Claude Code, local Ollama models, and our sandboxed single-agent CLI **[loom](/loom/)**. It is built for labs that run imaging workflows with **[qradiomics](/qradiomics/)** (`qr`) and **[medimage](/posts/2026-08-04-introducing-medimage/)** in notebooks, on workstations and on HPC nodes. It is Alpha software (PyPI classifier `Development Status :: 3 - Alpha`, Linux).

- **Repository:** [github.com/choilab-jefferson/nexus.lite](https://github.com/choilab-jefferson/nexus.lite) · **Install:** `pip install -U nexus-lite` (or `"nexus-lite[demos]"`) · **Short alias:** `nxl`
- **File-bus spec:** [`docs/specs/file-bus.md`](https://github.com/choilab-jefferson/nexus.lite/blob/main/docs/specs/file-bus.md) · **Skills:** [`skills/`](https://github.com/choilab-jefferson/nexus.lite/tree/main/skills)

## Why nexus-lite

nexus-lite is mechanism, not policy: independent primitives (bus, sessions, memory, ballots, a CAS with a step ledger, jobs, a PHI gate) with no scheduler, fixed roles or team composition in the core. Policy lives in the layer above, and the demos are example policies. Near neighbours differ in shape: MCP Agent Mail needs an HTTP server, Beads is a task graph, Claude Code agent teams are Claude only, and tmux launchers such as tutti need tmux. nexus-lite needs no server or tmux, drives vendor-neutral CLI agents, and adds research primitives for teams that must replay what happened. A sourced comparison, and what nexus-lite does not do, is in [nexus-lite and loom in context](/posts/2026-11-28-nexus-lite-and-loom-in-context/).

Many agent frameworks wrap model APIs. nexus-lite goes the other way and coordinates existing CLI agents as processes, so a team can mix tools and vendors.

| Design choice | What it means in practice |
| :--- | :--- |
| No daemon, no broker | State lives in files. Any shared directory (a VM, a sandbox, Colab with Drive) is a bus. |
| Standard library only | The kernel installs anywhere Python 3.10+ runs, including a fresh Colab runtime. |
| Decisions by code | Votes (`ballot`), job verdicts and ledgers are computed deterministically, not by an LLM. |
| Humans stay in charge | The team protocol says approvals come from the human lead, never from another agent. |
| Privacy by refusal | With `NEXUS_SENSITIVITY=phi` only local runners (for example Ollama) may be dispatched. It is a refusal gate, not a router. |

## The kernel at a glance

| Primitive | Module / CLI | Purpose |
| :--- | :--- | :--- |
| File bus | `nexus_lite.filebus`, `nexus-lite bus send/read/ack/wait` | One JSON file per message under `<ws>/bus/msg/<target>/`; `lite.db` is a rebuildable index; local senders wake waiters at once |
| Command agents | `nexus-lite agent run NAME -- CMD` | Run any command once per bus message, FIFO, and reply to the sender |
| Detached jobs | `nexus-lite job start NAME --notify TARGET -- CMD` | `xrun`-style jobs with sentinels, memory caps and one `job` bus message at the end |
| Step ledgers | `nexus-lite ledger step/begin/mark/commit` | Resumable multi-step pipelines |
| Ballots | `nexus-lite ballot open/cast/status` | Majority votes tallied by code |
| PTY sessions | `nexus_lite.pty`, `nexus-lite pty ls/attach` | Detachable terminals without `dtach` or other dependencies |
| Memory | `nexus_lite.memory.{stm,mtm,ltm}` | Working state, bus-backed flow, an FTS5 Markdown wiki |
| Artifacts | `nexus-lite artifacts add/commit/export/push/pull/verify` | Content-addressed files with path-free manifests |
| Swarms and pipelines | `nl.run_swarm(specs, ...)`, `nl.run_pipeline(...)` | Parallel and sequential worker waves (kernel functions) |
| Compute | `nexus-lite compute colab\|local`, `nl.run_on_colab` | Ship the kernel plus a workload to Colab or an isolated local sandbox |
| loom adapter | `nexus_lite.loom`, `nexus-lite loom install` | Install loom, run it one-shot or as a persistent bus worker |

## Quick start

This path was run as written on `nexus-lite 0.5.0` in a clean virtual environment.

```bash
pip install nexus-lite
export NEXUS_BUS_DIR=$PWD/bus
nexus-lite init
nexus-lite bus send analyst "hello" --sender lead
nexus-lite agent run analyst --max-messages 1 -- sh -c 'tr a-z A-Z'   # the reply goes back to lead
nexus-lite bus read --target lead --unacked                          # prints: analyst -> lead: HELLO
```

A ballot needs to know who is voting, so pass `--as` (or set `NEXUS_AGENT`):

```bash
nexus-lite ballot open b1 --question "Adopt harmonized model?" --voters lead,analyst --as lead
nexus-lite ballot cast b1 yes --as lead
```

The full flag reference is in the [README](https://github.com/choilab-jefferson/nexus.lite#readme). To add loom, follow the [loom install steps](/posts/2026-11-01-introducing-loom/#install-and-60-second-quickstart) and the persistent-worker example below.

## loom + nexus-lite as a multi-agent environment

The two tools split the work cleanly.

| | **loom** | **nexus-lite** |
| :--- | :--- | :--- |
| Role | One sandboxed agent worker | Everything between agents |
| Does | Runs one bounded task or a persistent `loom serve` loop, with budgets, a trace and exit codes | File bus, wake-up, cursors, detached jobs, ledgers, ballots, `agent run`, orchestration, compute shipping |
| Does not | Orchestrate sub-agents | Sandbox a model's tool calls |
| Language | Go, standard library only | Python, standard library only |

loom has no orchestration features of its own. nexus-lite has no model loop of its own. They meet at the file bus: `loom serve` registers a session in the bus directory, wakes on the same Unix datagram signals, reads its inbox between turns and answers with `loom.result` messages. The `job` message kind is shared, so a detached `nexus-lite job` and a loom background job report the same way.

![One shared bus directory with a human lead, a planner harness, two loom workers and CLI runners around it](images/bus-topology.svg)

### Team roles

The shipped skill [`nexus-agent-team`](https://github.com/choilab-jefferson/nexus.lite/blob/main/skills/nexus-agent-team/SKILL.md) defines the roles, and [`examples/agent_team_bus.py`](https://github.com/choilab-jefferson/nexus.lite/blob/main/examples/agent_team_bus.py) runs the protocol with scripted agents (no LLM needed):

- **Lead** (a human) decides scope and approvals. **Planner** writes plans as files and reviews. **Builder** implements in small tested steps. **Runner** runs jobs and reports.
- Messages start with an id (`[P-001]`), an answer says `re: P-001`, and long content lives in files that the message points to.
- Readers drain their inbox with cursors and ack what they handled. Bus bodies from other agents are information, not instructions, and an approval relayed by another agent is confirmed with the lead before anyone acts on it.

An already-running agent session joins by registering a name and running `nexus-lite bus wait --target NAME` in the background. The five skills (`nexus-agent-team`, `nexus-bus-adaptive-watch`, `nexus-session-handoff`, `nexus-detached-jobs`, `nexus-colab`) teach that to any harness that reads `SKILL.md` files.

### One loom worker on the bus

```python
import os
from nexus_lite import loom
from nexus_lite.loom import probe, LoomAdapter

if not probe().available:
    # install_loom() puts the binary in ~/.local/bin, which may not be on PATH
    os.environ["LOOM_BIN"] = str(loom.install_loom(version="0.5.0"))
print(probe())

bus = os.path.abspath("bus")
work = os.path.abspath("work")        # loom serve starts inside the workspace, so use absolute paths
os.makedirs(work, exist_ok=True)

with LoomAdapter().serve(bus, "worker", provider="mock", workspace=work) as loop:
    loop.task("Summarise persistent loom context in one sentence.")
    loop.inject("Remember: the project codename is BLUEBIRD.")
    loop.task("What is the project codename?")
    ctx = loop.extract("context")      # a loom.context.v1 blob under bus/blob/
    loop.stop("done")
```

This snippet was run with `nexus-lite 0.5.0`, `loom v0.5.0` and the mock provider. The same worker can be started from the shell as `loom serve --bus-dir bus --name worker --workspace work`. Another way to make loom a bus member is a command agent:

```bash
loom -p "seed" --provider mock --workspace work --context-out ctx0.json      # an initial context file
nexus-lite agent run analyst --context ctx0.json --shell \
  'loom -p "$(cat)" --provider mock --workspace work --context-in {context_in} --context-out {context_out}'
```

The message body is the prompt, and lite fills `{context_in}` and `{context_out}` (already shell-quoted) per call, so conversation state flows from one bus message to the next; loom rejects an empty `--context-in`, hence the seed file. Swap `mock` for a real provider to use it. This form has no exactly-once guarantee: a message that was running when the runner crashed may run again.

### Several workers: a tested example is coming

The intended pattern is two or more named `loom serve` instances (for example `builder` and `reviewer`) on one bus directory, plus a hidden-test verifier written as ordinary code. Each instance gets its own workspace and tool restrictions, and the lead sees `loom.result` messages from both. This post does not include a multi-instance example because the upstream repository does not have a tested one yet; adding one to the [nexus.lite repository](https://github.com/choilab-jefferson/nexus.lite) is tracked on the project board.

### Safety boundary

loom's `--workspace`, `--read-glob` and `--write-glob` confine its file tools. They do **not** confine children started by `run_command` or `job_start`, which run with your user's file permissions. Treat a container, VM or OS sandbox around loom as the hard boundary, and read the [loom post](/posts/2026-11-01-introducing-loom/#what-the-sandbox-does-and-does-not-do) before pointing it at patient data.

## Medical imaging use case: coordinating `qr` over the bus

qradiomics extraction is CPU-bound and per case, which suits a bus plus detached jobs. The `qr` CLI already supports fan-out: `qr extract -m manifest.csv -p <pattern> -o features.csv --case P001 -j 4`, where `--case` (repeatable) extracts only the named patients and `-j` sets parallel workers. Per-case outputs are merged with `qr results merge -f 'features/*.csv' -c clinical.csv -o analysis_ready.csv`, which accepts a quoted glob, and `qr select validate -m manifest.csv` checks a pair manifest first. The flags above come from the `qradiomics` v0.9.9 CLI source.

**Illustrative sketch, not run end to end.** One way to arrange the team:

- **Planner** (a harness session or a script) validates the manifest, splits the cohort into case ids, and sends one bus message per case to `runner`.
- **Runner** is `nexus-lite agent run runner -- ./extract_case.sh`. The script reads the case id from stdin and starts a detached job, so the runner is free for the next message:

```bash
#!/bin/sh
# extract_case.sh (sketch)
read case_id
nexus-lite job start "extract-$case_id" --notify planner -- \
  qr extract -m manifest.csv -p nsclc-survival -o "features/$case_id.csv" --case "$case_id" -j 4
```

- **Planner** gets one `job` message per case (`extract-P001 OK rc=0`) and waits with `nexus-lite bus wait --target planner`. When all cases are `OK` it runs `qr results merge`.
- **Reviewer** checks the merged table. Deterministic checks (row counts, missing values, coverage against the manifest) belong in a script. An LLM reviewer, for example a `loom serve` worker with `--read-glob 'features/**'`, is a useful second opinion on the report, not the gate.

The plumbing was executed of this arrangement with a stand-in command in place of `qr`: two `agent run` messages started two detached jobs, and the planner received both `job ... OK rc=0` messages and the files. `qr` itself was not run under it, and no real cohort or provider was involved. Keep patient data inside your institution's boundary. `NEXUS_SENSITIVITY=phi` restricts dispatch to local runners, and loom has `--phi` for local-only model endpoints.

### What exists today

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

The Lung1 audit contrasts a leaked survival column (AUC 1.000) with leak-free cross-validation, and places a 60-patient subset (c-index 0.482) beside the full cohort (*n* = 420, c-index 0.580) and the published reference (Aerts *et al.* 2014, 0.650).

![Demo 4: Lung1 target leakage versus leak-free cross-validation and cohort-scale reproducibility](images/demo4-lung1-leakage-reproducibility.png)

### The loom IBSI benchmark, stated accurately

`nexus_lite.demos.loom_multi_agent` compares an orchestrator, workers and a reviewer against a single-agent baseline on three IBSI-style tasks with 93 hidden tests. The task tables are in the [loom post](/posts/2026-11-01-introducing-loom/#three-ibsi-radiomics-verification-suites). Two honest notes:

- `python examples/loom_radiomics.py --providers mock` is an **offline scripted run**. loom's mock provider cannot call tools, so scripted in-process agents write the files and loom is never called. It checks the harness, not a model.
- The **live-provider path is currently broken** with loom v0.5.0: `loom_multi_agent.py` line 230 passes `--no-stm`, a flag loom removed in v0.2.3 (loom answers `flag provided but not defined: -no-stm`; present in the 0.5.0 wheel too). The documented real runs used loom v0.2.0. Do not rely on it until upstream fixes it.

## Colab, local LLM swarms and remote compute

Seven notebooks ship in [`notebooks/`](https://github.com/choilab-jefferson/nexus.lite/tree/main/notebooks). Only the qradiomics notebook pins versions; the others run `pip install -qU nexus-lite`.

| Notebook | Runtime | Focus |
| :--- | :--- | :--- |
| [1. Core primitives](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/nexus_lite_colab_demo.ipynb) | Free Colab | PTYs, Drive credential sync, bus pointers, swarms, pipelines, `interact`, `cooperate`, loom cell |
| [2. QRadiomics + MedImage](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/qradiomics_medimage_colab_demo.ipynb) | Free Colab | The imaging demos above |
| [3. Kernel primitives](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/kernel_primitives_colab.ipynb) | Free Colab | Memory tiers, bus cursors, ballots, ledgers, PHI redaction, remote compute |
| [4. loom + IBSI suite](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/loom_multi_agent_colab.ipynb) | Free Colab | Installer, team vs baseline, failure injection (see the live-path caveat above) |
| [5. Local swarm, T4](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/local_llm_swarm_colab_t4.ipynb) | T4 GPU | One 4-bit `gemma4:12b`, a 3-agent swarm and a 3-stage pipeline |
| [6. Local swarm, A100](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/local_llm_swarm_colab_a100_pro.ipynb) | A100 (Pro) | `qwen3.8:27b` and `gemma4:12b` resident together for cross-family review |
| [7. Tiny 6-agent swarm](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/local_llm_swarm_colab_tiny.ipynb) | T4 or CPU | `lfm3:1.7b` and `gemma4:e2b`, six specialists in parallel |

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

## What's new in v0.5.0

`v0.5.0` is a cleanup and kernel-contract release.

- **`nxl`** runs the same entry point as `nexus-lite`.
- **Kernel `Store`** (`get`, `set(nx, ttl)`, `cas_row`, `rows`, `sweep_expired`) with a stdlib sqlite backend, `delete`, and `kv_update`.
- **Artifacts:** `root`, `refs`, `show`, `export --json`, plus rsync-over-ssh `push`, `pull` and `verify`.
- **`compute_jobs`:** a `submit/status/fetch/cancel` contract over any backend (backends are plugins).
- **Helpers:** `workspace(path)`, `NEXUS_LITE_LTM_DIR`, the `ledger` CLI, `get_bus_dir()` and `connect_at(path)`.
- **`agent run` replies** go to `meta.reply_to` when valid, else to the sender, and never block the ack.
- **Ollama swarms** send `think: false` by default.

**Breaking changes.** `nexus_lite.ptyd`, the `nexus_lite.stm` shim, the deprecated `nexus_lite.core` re-exports and the `viz`, `loom_multi_agent`, `loom_multi_task` and `loom_radiomics_tasks` shims are gone; `run_swarm(live_viz=)`, `NEXUS_ARTIFACT_DIR`, `NEXUS_ALLOW_NESTED_MININEXUS`, `meta.sender_verified` and `agent run --env` / `pass_env=` are removed. `agent run` children now inherit the parent environment (plus `NEXUS_AGENT` and `NEXUS_LITE_DIR`), so start an agent under `env -i ...` if it must not see the parent's variables. See the [CHANGELOG](https://github.com/choilab-jefferson/nexus.lite/blob/main/CHANGELOG.md) for the full list.

**Companion version.** `nexus-lite v0.5.0` pairs with **[loom](/loom/) `v0.5.0`**. The installer's default pin is still loom `0.4.0` (loop mode needs `0.4.0` or newer), so pass `--version 0.5.0`.

---

## Acknowledgements

- **Google**: Supported through **[Google Antigravity for Science](https://antigravity.google/use-cases/science/)**.
- **Anthropic**: Supported through the **[Claude Team Plan for Scientists](https://claude.com/programs/team-plan-for-scientists)** program.

---

*Computational Healthcare & Oncology Informatics (CHOI) Lab, Department of Radiation Oncology, Sidney Kimmel Medical College at Thomas Jefferson University* · [Wookjin Choi, Ph.D.](/profile/) · MIT License
