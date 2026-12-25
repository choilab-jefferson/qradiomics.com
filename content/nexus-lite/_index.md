---
title: "nexus-lite: Colab-Ready Multi-Agent Orchestration"
date: "2026-10-28T19:00:00.000-04:00"
lastmod: "2026-12-24T21:00:00.000-05:00"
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
  image: "nexus-lite-overview.svg"
  alt: "nexus-lite multi-agent architecture orchestrating qradiomics, medimage, local LLM swarms, and loom workflows in Google Colab and local workstations"
  relative: true
aliases:
  - /2026/10/28/introducing-nexus-lite/
  - /posts/2026-10-28-introducing-nexus-lite/
description: "nexus-lite v0.7.0 is a zero-dependency Python kernel for multi-agent CLI workflows on a file bus, with Colab notebooks for qradiomics and medimage."
schema: "software"
doi: "https://doi.org/10.5281/zenodo.24735437"
schemaOS: "Linux, macOS"
schemaCategory: "DeveloperApplication"
schemaFeatures: "Standard-library Python kernel with zero dependencies, file-based message bus, detached job ledger, code-based voting, shared wiki, Google Colab helpers, loom worker integration"
layout: "project"
project:
  name: "nexus-lite"
  version: "0.7.0"
  source: "pypi"
  live_id: "nexus-lite"
  tagline: "A standard-library Python kernel that lets command-line AI agents share one message bus made of plain files."
  install: "pip install nexus-lite"
  note: "Python 3.10 or newer. The kernel has no dependencies."
  links:
    - label: "GitHub"
      url: "https://github.com/choilab-jefferson/nexus.lite"
    - label: "PyPI"
      url: "https://pypi.org/project/nexus-lite/"
    - label: "Zenodo DOI"
      url: "https://doi.org/10.5281/zenodo.24735437"
    - label: "File-bus spec"
      url: "https://github.com/choilab-jefferson/nexus.lite/blob/main/docs/specs/file-bus.md"
  artifact_title: "The bus is a folder"
  artifact: |
    <bus>/
      VERSION
      msg/
        <target>/
          m1763245081123-3fa9c2d1-000042.json
        ALL/
      cur/<target>/<consumer>.json
      sess/<name>.json
      state/<name>.json

    id = "m" ms "-" writer "-" counter
  artifact_note: "Layout and message id grammar from the file-bus spec. One JSON file per message. Ids sort by time, so a folder listing is the inbox."
  gives:
    - t: "No daemon, no broker"
      d: "State lives in files, so any shared directory (a VM, a sandbox, Colab with Drive) is a bus."
    - t: "Standard library only"
      d: "The kernel installs anywhere Python runs, including a fresh Colab runtime."
    - t: "Decisions by code"
      d: "Votes, job verdicts and ledgers are computed deterministically, not by a model."
    - t: "Detached jobs"
      d: "Long work runs as a job with a step ledger and sends one message when it ends."
    - t: "Humans stay in charge"
      d: "The team protocol says approvals come from the human lead, never from another agent."
    - t: "Privacy by refusal"
      d: "With the PHI setting on, only local runners may be dispatched."
  steps:
    - t: "Install and point the bus at a folder."
      cmd: |-
        pip install nexus-lite
        export NEXUS_BUS_DIR=$PWD/bus
        nexus-lite init
    - t: "Send a message to an agent called analyst."
      cmd: "nexus-lite bus send analyst \"hello\" --sender lead"
    - t: "Run a command as the agent. The reply goes back to the sender."
      cmd: "nexus-lite agent run analyst --max-messages 1 -- sh -c 'tr a-z A-Z'"
    - t: "Read the reply."
      cmd: "nexus-lite bus read --target lead --unacked"
  deeper:
    - t: "Team roles, loom workers and a qr sketch"
      url: "/nexus-lite/multi-agent-team-and-imaging/"
      d: "The lead, planner, builder and runner protocol, and a plan for fanning out extraction."
    - t: "Demos, the loom IBSI benchmark and the Colab notebooks"
      url: "/nexus-lite/demos-and-colab/"
      d: "Recorded imaging demos, benchmark caveats and zero-preinstall remote compute."
    - t: "nexus-lite and loom in context"
      url: "/nexus-lite/in-context/"
      d: "A sourced comparison with similar projects, and what nexus-lite does not do."
---

**[nexus-lite](https://github.com/choilab-jefferson/nexus.lite)** (`v0.7.0`, MIT, [PyPI](https://pypi.org/project/nexus-lite/)) is a Python standard-library kernel (`dependencies = []`) that coordinates CLI agents as processes. It gives them a shared message bus made of plain files, wake-up signals, detached jobs with a step ledger, voting done by code, and a wiki. The agents it drives are the ones you already use: Antigravity (`agy`), OpenCode, Claude Code, local Ollama models, and our sandboxed single-agent CLI **[loom](/loom/)**. It is built for labs that run imaging workflows with **[qradiomics](/qradiomics/)** (`qr`) and **[medimage](/medimage/)** in notebooks, on workstations and on HPC nodes. It is Alpha software (PyPI classifier `Development Status :: 3 - Alpha`, Linux and macOS).

- **Repository:** [github.com/choilab-jefferson/nexus.lite](https://github.com/choilab-jefferson/nexus.lite) · **Install:** `pip install -U nexus-lite` (or `"nexus-lite[demos]"`) · **Short alias:** `nxl` · **DOI:** [10.5281/zenodo.24735437](https://doi.org/10.5281/zenodo.24735437)
- **File-bus spec:** [`docs/specs/file-bus.md`](https://github.com/choilab-jefferson/nexus.lite/blob/main/docs/specs/file-bus.md) · **Skills:** [`skills/`](https://github.com/choilab-jefferson/nexus.lite/tree/main/skills)

## Why nexus-lite

nexus-lite is mechanism, not policy: independent primitives (bus, sessions, memory, ballots, a CAS with a step ledger, jobs, a PHI gate) with no scheduler, fixed roles or team composition in the core. Policy lives in the layer above, and the demos are example policies. Near neighbours differ in shape: MCP Agent Mail needs an HTTP server, Beads is a task graph, Claude Code agent teams are Claude only, and tmux launchers such as tutti need tmux. nexus-lite needs no server or tmux, drives vendor-neutral CLI agents, and adds research primitives for teams that must replay what happened. A sourced comparison, and what nexus-lite does not do, is in [nexus-lite and loom in context](/nexus-lite/in-context/).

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

This path was run as written on `nexus-lite 0.5.2` in a clean virtual environment.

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

The full flag reference is in the [README](https://github.com/choilab-jefferson/nexus.lite#readme). To add loom, follow the [loom install steps](/loom/#install-and-60-second-quickstart) and the [persistent-worker example](/nexus-lite/multi-agent-team-and-imaging/#one-loom-worker-on-the-bus).

## loom + nexus-lite as a multi-agent environment

The two tools split the work cleanly.

| | **loom** | **nexus-lite** |
| :--- | :--- | :--- |
| Role | One sandboxed agent worker | Everything between agents |
| Does | Runs one bounded task or a persistent `loom serve` loop, with budgets, a trace and exit codes | File bus, wake-up, cursors, detached jobs, ledgers, ballots, `agent run`, orchestration, compute shipping |
| Does not | Orchestrate sub-agents | Sandbox a model's tool calls |
| Language | Go, standard library only | Python, standard library only |

loom has no orchestration features of its own. nexus-lite has no model loop of its own. They meet at the file bus: `loom serve` registers a session in the bus directory, wakes on the same Unix datagram signals, reads its inbox between turns and answers with `loom.result` messages. The `job` message kind is shared, so a detached `nexus-lite job` and a loom background job report the same way.

![One shared bus directory with a human lead, a planner harness, two loom workers and CLI runners around it](bus-topology.svg)

Team roles, how to attach a `loom serve` worker, and the multi-worker pattern are in **[team roles, loom workers and a `qr` sketch](/nexus-lite/multi-agent-team-and-imaging/)**.

### Safety boundary

loom's `--workspace`, `--read-glob` and `--write-glob` confine its file tools. They do **not** confine children started by `run_command` or `job_start`, which run with your user's file permissions. Treat a container, VM or OS sandbox around loom as the hard boundary, and read the [loom post](/loom/#what-the-sandbox-does-and-does-not-do) before pointing it at patient data.

## Details

- **[Team roles, loom workers on the bus and a `qr` extraction sketch](/nexus-lite/multi-agent-team-and-imaging/):** the lead, planner, builder and runner protocol, a persistent `loom serve` worker, and an illustrative plan for fanning out `qr extract` with detached jobs.
- **[Demos, the loom IBSI benchmark and the eight Colab notebooks](/nexus-lite/demos-and-colab/):** recorded imaging demos, the benchmark caveats, local LLM swarms and zero-preinstall remote compute.
- **[nexus-lite and loom in context](/nexus-lite/in-context/):** a sourced comparison with similar projects, and what nexus-lite does not do.

## What's new in v0.7.0

`v0.7.0` adds a [herdr](https://github.com/herdrdev/herdr) team notebook and removes three unused features.

- **Agent team notebook:** [`herdr_agent_team_colab.ipynb`](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/herdr_agent_team_colab.ipynb) runs two Antigravity CLI agents in herdr panes that talk only over the file bus, with a loom worker on the same bus.
- **Wake-up bridge:** `examples/herdr_bus_bridge.py` wakes an idle herdr agent that has unread messages. The [workspace post](/posts/2026-12-20-herdr-lite-loom-agent-workspace/) walks through the setup.
- **Removed:** the lead protocol (`nexus_lite.loom_lead` and the `nexus-lite loom workers|send|inject|steer|followup|wait|collect` commands), the optional MLflow adapter (`nexus_lite.tracking` and the `mlflow` extra), and `run_multi_tier_swarm`. The loom adapter, `loom serve` on the file bus and `nexus-lite loom install` stay.

See the [CHANGELOG](https://github.com/choilab-jefferson/nexus.lite/blob/main/CHANGELOG.md) for the full list.

## What's new in v0.6.0

`v0.6.0` lets a ballot run in the open on a team channel and refuses ballots that could never be decided.

- **Ballot announce channel:** `nexus-lite ballot open --channel TARGET` (Python: `open_ballot(channel=...)`) posts the question and the result once on a bus target instead of a direct message per voter. The channel is stored with the ballot and shown by `ballot status`.
- **Team channel `ALL` by default:** `NEXUS_LITE_BALLOT_CHANNEL=ALL` makes every ballot announce and report on `ALL`, so the question, the discussion and the result sit in one place. Votes are recorded as before.
- **Live-voter check:** with `NEXUS_LITE_BALLOT_LIVE_VOTERS` set, opening a ballot is refused if a voter has no running session. The new helper `nexus_lite.memory.mtm.bus_live_names()` lists the live sessions.
- **No `ALL` echo:** a message sent to `ALL` is no longer injected into the sender's own PTY, and `bus read --unacked` no longer lists a target's own `ALL` messages.
- **Fixes:** the lead-protocol busy check counts an unacknowledged `loom steer` and files the usage of interrupted turns; the job database retries its WAL switch when several processes start at once; the README demo commands match the real CLI.

See the [CHANGELOG](https://github.com/choilab-jefferson/nexus.lite/blob/main/CHANGELOG.md) for the full list.

## What's new in v0.5.4

`v0.5.4` adds a lead protocol for `loom serve` workers, batch runs, USD budgets and OS-level sandboxing, and makes loom `v0.6.2` the default binary.

- **Lead protocol for loom workers (removed in `v0.7.0`):** `nexus-lite loom workers start|ls|stop` and `loom send|steer|followup|inject|wait|collect` drive `loom serve` workers over the file bus with no daemon. Per-class caps, USD limits, retries and sealed egress live in `loom-policy.json`.
- **`nexus-lite batch run|status|collect`:** runs a JSONL task set N-wide as detached jobs, each with a ledger step and a validated `result.json` sentinel, so a rerun only runs the missing tasks.
- **`nexus-lite usage prices|record|summary|budget`:** a user-editable USD price table, usage rollups per agent, run, day and model, and `usage budget` checks that can feed `--max-total-tokens`.
- **`nexus-lite sandbox run`:** bubblewrap (Linux) or `sandbox-exec` (macOS) confinement with the network cut and secret directories hidden by default; a missing backend exits 78 and never runs the command unsandboxed.
- **Sessions, packs and traces:** a named loom session registry (`session new|list|show|continue|fork`), an instruction-pack builder, and `trace view|summary` for text or self-contained HTML trace views.
- **Provider keys for loom `v0.6.1`+:** loom no longer reads an implicit key file, so `loom_env` forwards the `NEXUS_*` provider keys for the one provider loom will pick; sealed and PHI runs forward none.

See the [CHANGELOG](https://github.com/choilab-jefferson/nexus.lite/blob/main/CHANGELOG.md) for the full list.

## What's new in v0.5.3

`v0.5.3` adds the persistent workspace Python kernel (`pyexec`), direct owner-hub HTTPS client with meeting rooms, macOS detached `job` support, and a conservative default `phi_scan` profile.

- **`nexus-lite pyexec`:** persistent per-workspace Python kernel (detached Unix socket under `.nexus/pyexec/`) with workspace-confined `open`, audit-hook guard rails, memory/CPU/wall limits, and PHI-scanned output.
- **`nexus-lite owner`:** direct HTTPS client (`send`, `pull --watch`, `presence`, meeting rooms) with per-hub-URL cursor and queue isolation.
- **macOS & loom wake-up:** `nexus-lite job` no longer depends on `/proc` (uses `ps`/`sysctl` on macOS), and `loom serve` inherits `XDG_RUNTIME_DIR` / `NEXUS_BUS_RUN_DIR` for immediate wake-up.
- **Citation metadata:** added `CITATION.cff` and Zenodo Concept DOI [10.5281/zenodo.24735437](https://doi.org/10.5281/zenodo.24735437).

## What's new in v0.5.2

`v0.5.2` fixes loom demo compatibility, explicit SSH routing, and expands Colab and CI coverage.

- **Loom multi-agent demo:** Dropped the stale `--no-stm` flag (removed in loom `v0.2.3`) and added a test validating demo flags against `loom run --help`.
- **`run_on_colab(ssh_host=...)`:** Explicit SSH targets now take precedence over ambient Colab tunnels (`NEXUS_COLAB_URL`, `tunnel.json`).
- **Colab & CI:** Added a three-step offline `LoomStateLoop` context-chaining section to `loom_multi_agent_colab.ipynb` and expanded public CI to run the full `tests/` suite on Python 3.10 and 3.12.

## What's new in v0.5.1

`v0.5.1` is a minor release that fixes loom compatibility.

- **Default loom version.** `loom.LOOM_VERSION` is now `0.5.0` (it was a stale `0.4.0`), so `nexus-lite loom install` installs loom `0.5.0` without `--version`.
- **`LoomStateLoop`** passed a plain-text file as `--context-in`, which loom `v0.5.0` rejects (exit 2), so every run failed. It now chains loom's own `--context-out` (`loom.context.v1`) into the next step's `--context-in` and sends the frozen system and pack text with `--context-pack`. `render_context` was replaced by `render_pack`, and the unused `max_context_chars` argument was removed.
- **`AgentLoop`:** a context set while a call is running now wins.
- **`run_on_colab(bootstrap_out=...)`** always writes the bootstrap script.
- **`store.kv_update`** writes nothing when the function returns `None`.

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

**Companion version.** `nexus-lite v0.7.0` still installs **[loom](/loom/) `v0.6.2`** by default with `nexus-lite loom install` (since `v0.5.4`; it was `0.5.0` before), checksum-verified. To use the latest loom `v0.7.0`, run `nexus-lite loom install --version 0.7.0` or download the prebuilt binary. Loop mode needs `v0.4.0` or newer.

## Citing

If you use `nexus-lite` in research or reproducible workflows, please cite the software ([`CITATION.cff`](https://github.com/choilab-jefferson/nexus.lite/blob/main/CITATION.cff)):

- Choi W. *nexus-lite: Zero-Server Colab-Ready Multi-Agent Orchestration Primitives* (v0.7.0, 2026). [doi:10.5281/zenodo.24735437](https://doi.org/10.5281/zenodo.24735437) · [github.com/choilab-jefferson/nexus.lite](https://github.com/choilab-jefferson/nexus.lite)

---

## Acknowledgements

- **Google**: Supported through **[Google Antigravity for Science](https://antigravity.google/use-cases/science/)**.
- **Anthropic**: Supported through the **[Claude Team Plan for Scientists](https://claude.com/programs/team-plan-for-scientists)** program.

---

*Computational Healthcare & Oncology Informatics (CHOI) Lab, Department of Radiation Oncology, Sidney Kimmel Medical College at Thomas Jefferson University* · [Wookjin Choi, Ph.D.](/profile/) · MIT License
