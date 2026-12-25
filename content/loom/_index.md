---
title: "loom: Sandboxed Go Leaf-Agent CLI"
date: "2026-11-01T12:00:00.000-05:00"
lastmod: "2026-12-24T23:00:00.000-05:00"
math: true
categories:
  - "news"
  - "research"
  - "open-source"
  - "ai"
  - "research-tools"
tags:
  - "Loom"
  - "Nexus-Lite"
  - "QRadiomics"
  - "medimage"
  - "Multi-Agent"
  - "Go"
  - "CLI"
  - "Google Colab"
  - "Ollama"
  - "PHI"
  - "Radiomics"
  - "Reproducibility"
cover:
  image: "loom-overview.svg"
  alt: "loom zero-dependency sandboxed leaf-agent CLI architecture for nexus-lite and qradiomics"
  relative: true
aliases:
  - /nexus-loom/
  - /2026/11/01/introducing-loom/
  - /projects/loom/
  - /posts/2026-11-01-introducing-loom/
description: "loom v0.7.0 is a zero-dependency Go CLI that runs one budgeted, sandboxed, traced AI agent per task with PHI-safe local model enforcement."
schema: "software"
doi: "https://doi.org/10.5281/zenodo.24734832"
schemaCategory: "DeveloperApplication"
schemaFeatures: "Zero-dependency Go single-agent CLI, workspace and glob confinement, per-file locking, hard turn/token/time budgets, persistent file-bus loop mode, PHI local-only model confinement, JSONL execution traces"
layout: "project"
project:
  name: "loom"
  version: "0.7.0"
  source: "github"
  live_id: "choilab-jefferson/nexus.loom"
  tagline: "A Go command-line agent that runs one budgeted, traced task per call and returns a machine-readable result."
  install: "curl -fsSL -o loom https://github.com/choilab-jefferson/nexus.loom/releases/download/v0.7.0/loom-linux-amd64 && chmod +x loom"
  note: "Linux amd64 binary from release v0.7.0. Other platforms and checksums are on the releases page."
  links:
    - label: "GitHub"
      url: "https://github.com/choilab-jefferson/nexus.loom"
    - label: "Releases"
      url: "https://github.com/choilab-jefferson/nexus.loom/releases"
    - label: "Zenodo DOI"
      url: "https://doi.org/10.5281/zenodo.24734832"
    - label: "Contract"
      url: "https://github.com/choilab-jefferson/nexus.loom/blob/main/docs/contract.md"
  artifact_title: "A task in, a trace and a result out"
  artifact: |
    task.json
    { "schema_version": 1,
      "task_id": "fix-discretise",
      "instruction": "Fix the failing edge case",
      "constraints": {
        "max_turns": 8,
        "allow_commands": ["pytest -q"] } }

    trace.jsonl, one event per line
    run_start, turn_start, tool_call,
    tool_result, stop, done

    TaskResult on stdout (--json)
    { "schema_version": 1,
      "exit_code": 0,
      "status": "success",
      "turns": <n>,
      "usage": { "total_tokens": <n> },
      "files_changed": {
        "added": [], "modified": [], "deleted": [] } }
  artifact_note: "Field and event names from the machine contract. The process exit code equals exit_code. Numbers are left as placeholders."
  gives:
    - t: "One bounded task per call"
      d: "Hard budgets for turns, tokens, time and tool calls. The run ends with an exit code you can branch on."
    - t: "A machine-readable contract"
      d: "A JSON result, a JSONL trace and fixed exit codes, versioned with schema_version."
    - t: "Confined file tools"
      d: "File tools stay inside the workspace. Commands run only if you allow them."
    - t: "Resumable and continuable"
      d: "Every turn is checkpointed, and a conversation can move between providers as a context file."
    - t: "Standard library only"
      d: "Written in Go with no third-party modules, shipped as one binary."
  steps:
    - t: "Download the release binary."
      cmd: "curl -fsSL -o loom https://github.com/choilab-jefferson/nexus.loom/releases/download/v0.7.0/loom-linux-amd64 && chmod +x loom"
    - t: "Run an offline smoke test. No key and no network are needed."
      cmd: "./loom -p \"hello\" --provider mock --json"
    - t: "Run a real task in a workspace, with a local model."
      cmd: "./loom -p \"Add unit tests for foo()\" --workspace ./work --provider ollama"
    - t: "Or keep a worker on a file bus."
      cmd: "./loom serve --bus-dir .nexus/bus --name loom-a1 --workspace ./work --provider ollama"
  deeper:
    - t: "Building a harness on loom"
      url: "/loom/harness-integration/"
      d: "Task JSON, TaskResult, exit codes, trace events and a complete Python loop."
    - t: "loom v0.7.0 reference"
      url: "/loom/reference/"
      d: "Provider and flag tables, what changed in v0.5.0–v0.7.0, and the IBSI verification suites."
    - t: "nexus-lite and loom in context"
      url: "/nexus-lite/in-context/"
      d: "Similar projects and a three-runtime comparison."
---

**[loom](https://github.com/choilab-jefferson/nexus.loom)** (`v0.7.0`, MIT) is a small single-agent CLI written in Go (standard library only, no third-party modules). One call runs one bounded task for an unattended worker: it talks to a model (a hosted API or a local one), runs the tools the model asks for inside a workspace, stops on hard budgets, and reports a JSON result, a trace and an exit code. It can run one-shot or stay alive as a worker on a shared file bus (`loom serve`).

loom is deliberately **not** an orchestrator. In our stack each layer has one job:

| Layer | Project | Job |
| :--- | :--- | :--- |
| Domain tools | **[qradiomics](/qradiomics/)** (`qr`) and **[medimage](/medimage/)** | Radiomics, DICOM, shape biomarkers, and a 13-chapter Colab course |
| Multi-agent environment | **[nexus-lite](/nexus-lite/)** | File bus, wake-up, detached jobs, ledgers, orchestration, team roles |
| Single agent worker | **loom** | One sandboxed agent run with a contract |

- **Repository:** [github.com/choilab-jefferson/nexus.loom](https://github.com/choilab-jefferson/nexus.loom) · **Releases:** [binaries for linux and darwin (amd64, arm64) with `checksums.txt`](https://github.com/choilab-jefferson/nexus.loom/releases) · **Contract:** [`docs/contract.md`](https://github.com/choilab-jefferson/nexus.loom/blob/main/docs/contract.md) · **DOI:** [10.5281/zenodo.24734832](https://doi.org/10.5281/zenodo.24734832)
- **Colab notebooks that use loom:** [Loom + IBSI suite](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/loom_multi_agent_colab.ipynb) · [Core primitives](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/nexus_lite_colab_demo.ipynb) · [QRadiomics + MedImage](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/qradiomics_medimage_colab_demo.ipynb)

## How a loom run works

One loom call is one user turn. The caller owns the prompt loop and the history.

![A frozen prefix and the prompt go to the model, loom runs tool calls in the workspace, compaction runs before each send, and the run ends in a result, trace and context file](loom-run-loop.svg)

1. **Frozen prefix.** The system prompt, the sorted tool schemas, `AGENTS.md` (if found) and an optional context pack are hashed once. The hash must not change during the run, so provider prompt caches stay valid.
2. **Tool loop.** The model answers or asks for tools. loom runs each call and feeds the observation back. The 15 built-in tools are `read_file`, `list_dir`, `search`, `edit_file`, `write_file`, `run_command`, `run_script`, `run_readonly`, `fetch_url`, `job_start`, `job_status`, `job_log`, `job_wait`, `job_kill` and `escalate`. Which of them the model sees is decided by your flags, not by the prompt.
3. **Compaction.** Before every send, old tool results are folded when the context nears the budget. One provider overflow triggers one compact-and-retry.
4. **Stop.** The run ends on `end_turn` (exit `0`), a budget limit (`4`), the model calling `escalate` (`3`), a failure (`1`), a harness or policy error (`2`) or an interrupt (`130`). loom writes a `TaskResult`, a JSONL trace and, if asked, an updated `loom.context.v1` file.

## What the sandbox does and does not do

Be precise about the boundary. loom confines its **file tools**: they resolve symlinks and refuse paths outside `--workspace` or the `--read-glob` / `--write-glob` patterns. `run_command` runs only allowlisted `argv` prefixes (`--allow-cmd`), never through a shell, and rejects interpreter eval flags (`python -c`).

That is not a container. **The globs and the workspace do not confine children started by `run_command` or `job_start`**, which run with your user's file permissions and can read or write anything you can. Since `v0.5.0`, a file-tool path escape is a recoverable tool error, and the operating-system sandbox around loom (container, VM, restricted user) is the hard boundary. The exception is `--phi`, where an escape is fatal (exit `2`). With an empty `--allow-cmd` list, `run_command` and the job tools are not exposed to the model at all.

What loom reads on its own is also small but not zero. No configuration file is required, and loom reads no Nexus memory state. Optional inputs are `AGENTS.md` auto-loading (walks up from the workspace to the git root; `--no-agents-md` turns it off), a key file you name with `--token-file` (no key file is read without that flag), the `NEXUS_SENSITIVITY=phi` environment variable (which turns on PHI mode), and `LOOM_*` variables.

## Why loom

In one line: loom is one agent, nexus-lite is the coordination mechanism, and the policy sits above both. loom is a single-agent worker, so the nearest alternatives are other minimal coding-agent harnesses such as [pi](https://github.com/badlogic/pi-mono); the multi-agent neighbours are covered in the nexus-lite post. loom's niche is the contract around one run: hard budgets, a JSON result, a trace and an exit code, with a standard-library Go binary. A small comparison of loom v0.5.0 against pi and mini-swe-agent (n=3 per cell, all three at ceiling) is in [nexus-lite and loom in context](/nexus-lite/in-context/#runtime-comparison-loom-vs-pi-vs-mini-swe-agent). A note on the name: "loom" is a common name, and this one is [choilab-jefferson/nexus.loom](https://github.com/choilab-jefferson/nexus.loom), a Go single-agent worker, unrelated to other tools called Loom.

Interactive terminals such as `agy`, `claude` and `opencode` are good for open-ended sessions. Unattended pipelines in Colab, CI and HPC also need a worker with a contract:

1. **Standard library only.** One static binary, no daemon, no TTY prompts. `go.mod` has zero `require` lines.
2. **Safe edits.** `edit_file` applies unique multi-block replacements and returns a unified diff. `write_file` refuses to overwrite a file the run has not read, using a SHA-256 stale-write guard. `constraints.readonly_commands` enables a shell-less `run_readonly` for `git` and `glab` inspection.
3. **Hard budgets.** `--max-turns`, `--max-total-tokens`, `--max-output-tokens`, `--max-tool-calls` and `--deadline`, each with a defined exit code. Background `job_*` tools handle ML runs that outlive a command timeout.
4. **Composable context.** `--context-out` and `--context-in` serialize the conversation as `loom.context.v1`, a plain JSON file you can trim, redact or hand to a different provider.
5. **Local-only mode.** `--phi` refuses non-local model endpoints. API keys (`*_API_KEY`, `*TOKEN*`) are scrubbed from child environments, and error messages and the traced `argv` of commands are redacted.
6. **Parallel and resumable.** Workers may share one `--workspace` (per-file `flock` in the write tools) as long as each has its own `--trace`. Every turn is checkpointed, so `loom resume <trace>` continues an interrupted run.

## Install and 60-second quickstart

```bash
# Option 1: via nexus-lite (downloads and SHA-256-verifies ~/.local/bin/loom).
# nexus-lite 0.5.4–0.6.0 installs loom 0.6.2 by default; pass --version 0.7.0 for the latest.
pip install -U nexus-lite && nexus-lite loom install --version 0.7.0

# Option 2: checksum-verified prebuilt binary (Linux amd64 shown)
curl -fsSL -o loom https://github.com/choilab-jefferson/nexus.loom/releases/download/v0.7.0/loom-linux-amd64
curl -fsSL -o checksums.txt https://github.com/choilab-jefferson/nexus.loom/releases/download/v0.7.0/checksums.txt
grep loom-linux-amd64 checksums.txt | sed 's/loom-linux-amd64/loom/' | sha256sum -c -
chmod +x loom && ./loom version

# Option 3: Go
go install github.com/choilab-jefferson/nexus.loom/cmd/loom@latest
```

```bash
loom -p "hello" --provider mock --json                  # offline smoke test, no key, no network
loom -p "Add unit tests for foo()" --workspace ./work --provider ollama
export ANTHROPIC_API_KEY=sk-...
loom -p "Fix the failing edge case in discretise.py" --workspace ./work --provider anthropic \
  --allow-cmd "pytest -q" --max-cmd-timeout 60s --max-turns 8 --trace run.jsonl --json
# one conversation across providers
loom -p "Draft discretise.py" --provider anthropic --context-out - \
  | loom -p "Add edge-case tests" --provider gemini --context-in - --context-out ctx.json
# persistent worker on a file bus
loom serve --bus-dir .nexus/bus --name loom-a1 --workspace ./work --provider anthropic --allow-cmd "pytest -q"
```

`--provider auto` (the default) picks the first configured key among `ANTHROPIC_API_KEY`, `GEMINI_API_KEY` / `GOOGLE_API_KEY` and `OPENAI_API_KEY`, then falls back to a reachable local Ollama server.

## Build your own harness on loom

loom was designed as a contract-first leaf. The supported integration surface is [`docs/contract.md`](https://github.com/choilab-jefferson/nexus.loom/blob/main/docs/contract.md): `schema_version` is `1`, changes are additive, and consumers must ignore unknown keys. Nothing requires nexus-lite; loom leaves verification, memory editing, routing and policy to the harness. A run takes a task JSON and returns a `TaskResult` whose `exit_code` is also the process exit code (`0` success, `1` task failure, `2` harness or policy error, `3` escalation, `4` budget, `130` interrupted). The full walk-through, including a 20-line Python loop, trace events, `loom capabilities --json` and the file-bus host, is in **[Building a harness on loom](/loom/harness-integration/)**.

## loom + nexus-lite as a multi-agent environment

| | **loom** | **nexus-lite** |
| :--- | :--- | :--- |
| Role | One sandboxed agent worker | The environment around the workers |
| Provides | Bounded run, tool confinement, trace, resume, `loom serve` | File bus, wake-up, cursors, `agent run`, detached jobs with `--notify`, ledgers, ballots, team roles, compute shipping |
| Leaves out | Sub-agents and orchestration | Running a model's tool calls safely |

![One shared bus directory with a human lead, a planner harness, two loom workers and CLI runners around it](bus-topology.svg)

Every participant reads and writes the same bus directory, which can sit on a VM, a sandbox or a Colab Drive mount. A `loom serve` worker registers a session file, wakes on the same signals as other participants, reads its inbox between turns and answers with `loom.result` messages. Background jobs report through the shared `job` message kind, whether they were started by `nexus-lite job start --notify` or by loom's own `job_start`. nexus-lite also ships a team protocol (lead, planner, builder, runner) in its `nexus-agent-team` skill; the roles and the rule that approvals come from the human lead are described in [nexus-lite: team roles, loom workers and a `qr` sketch](/nexus-lite/multi-agent-team-and-imaging/#team-roles).

The code for making loom a bus member from nexus-lite (an adapter and a command agent) and the multi-worker pattern are in [Building a harness on loom](/loom/harness-integration/#making-loom-a-bus-member-from-nexus-lite). For a medical imaging example (a planner, `qr` extraction runners and a reviewer on one bus), see [nexus-lite: team roles, loom workers and a `qr` sketch](/nexus-lite/multi-agent-team-and-imaging/#medical-imaging-use-case-coordinating-qr-over-the-bus).

## Details

- **[Building a harness on loom](/loom/harness-integration/):** task JSON, `TaskResult`, exit codes, trace events, capabilities, the file-bus host and a complete Python loop.
- **[loom v0.7.0 reference](/loom/reference/):** provider and flag tables, what changed in `v0.5.0–v0.7.0`, and the three IBSI verification suites (93 hidden tests).
- **[nexus-lite and loom in context](/nexus-lite/in-context/):** similar projects and a three-runtime comparison (loom, pi, mini-swe-agent).
- **[Terminal workspace walkthrough (`herdr + nexus-lite + loom`)](/posts/2026-12-20-herdr-lite-loom-agent-workspace/):** end-to-end setup with `herdr` panes, a wake-up bridge, `loom serve` workers, and a live Colab notebook.

For full PET SUV standardization see **[qradiomics](/qradiomics/)** `v0.9.11` (`qradiomics.io.dicom.pet_suv`).

## Citing

If you use `loom` in research or reproducible workflows, please cite the software ([`CITATION.cff`](https://github.com/choilab-jefferson/nexus.loom/blob/main/CITATION.cff)):

- Choi W. *Loom: Zero-Dependency Go Sandboxed Single-Agent Execution CLI* (v0.7.0, 2026). [doi:10.5281/zenodo.24734832](https://doi.org/10.5281/zenodo.24734832) · [github.com/choilab-jefferson/nexus.loom](https://github.com/choilab-jefferson/nexus.loom)

---

## Acknowledgements

- **Google**: Supported through **[Google Antigravity for Science](https://antigravity.google/use-cases/science/)**.
- **Anthropic**: Supported through the **[Claude Team Plan for Scientists](https://claude.com/programs/team-plan-for-scientists)** program.

---

*Computational Healthcare & Oncology Informatics (CHOI) Lab, Department of Radiation Oncology, Sidney Kimmel Medical College at Thomas Jefferson University* · [Wookjin Choi, Ph.D.](/profile/) · MIT License
