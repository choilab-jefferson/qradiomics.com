---
title: "Introducing loom: A Zero-Dependency Sandboxed Leaf-Agent CLI for Reproducible Multi-Agent Workflows"
date: "2026-11-01T12:00:00.000-05:00"
lastmod: "2026-11-28T18:00:00.000-05:00"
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
  image: "images/loom-overview.svg"
  alt: "loom zero-dependency sandboxed leaf-agent CLI architecture for nexus-lite and qradiomics"
  relative: true
aliases:
  - /loom/
  - /nexus-loom/
  - /2026/11/01/introducing-loom/
  - /projects/loom/
description: "loom v0.5.0 is a Go standard-library CLI that runs one budgeted, traced coding agent per task with a machine-readable contract, and nexus-lite turns several of them into a multi-agent team."
---

**[loom](https://github.com/choilab-jefferson/nexus.loom)** (`v0.5.0`, MIT) is a small single-agent CLI written in Go (standard library only, no third-party modules). One call runs one bounded task for an unattended worker: it talks to a model, runs the tools the model asks for inside a workspace, stops on hard budgets, and reports a JSON result, a trace and an exit code. It can run one-shot or stay alive as a worker on a shared file bus (`loom serve`).

loom is deliberately **not** an orchestrator. In our stack each layer has one job:

| Layer | Project | Job |
| :--- | :--- | :--- |
| Domain tools | **[qradiomics](/qradiomics/)** (`qr`) and **[medimage](/posts/2026-08-04-introducing-medimage/)** | Radiomics, DICOM, shape biomarkers, and a 13-chapter Colab course |
| Multi-agent environment | **[nexus-lite](/nexus-lite/)** | File bus, wake-up, detached jobs, ledgers, orchestration, team roles |
| Single agent worker | **loom** | One sandboxed agent run with a contract |

- **Repository:** [github.com/choilab-jefferson/nexus.loom](https://github.com/choilab-jefferson/nexus.loom) · **Releases:** [binaries for linux and darwin (amd64, arm64) with `checksums.txt`](https://github.com/choilab-jefferson/nexus.loom/releases) · **Contract:** [`docs/contract.md`](https://github.com/choilab-jefferson/nexus.loom/blob/main/docs/contract.md)
- **Colab notebooks that use loom:** [Loom + IBSI suite](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/loom_multi_agent_colab.ipynb) · [Core primitives](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/nexus_lite_colab_demo.ipynb) · [QRadiomics + MedImage](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/qradiomics_medimage_colab_demo.ipynb)

## How a loom run works

One loom call is one user turn. The caller owns the prompt loop and the history.

![A frozen prefix and the prompt go to the model, loom runs tool calls in the workspace, compaction runs before each send, and the run ends in a result, trace and context file](images/loom-run-loop.svg)

1. **Frozen prefix.** The system prompt, the sorted tool schemas, `AGENTS.md` (if found) and an optional context pack are hashed once. The hash must not change during the run, so provider prompt caches stay valid.
2. **Tool loop.** The model answers or asks for tools. loom runs each call and feeds the observation back. The 13 built-in tools are `read_file`, `list_dir`, `search`, `edit_file`, `write_file`, `run_command`, `run_readonly`, `job_start`, `job_status`, `job_log`, `job_wait`, `job_kill` and `escalate`. Which of them the model sees is decided by your flags, not by the prompt.
3. **Compaction.** Before every send, old tool results are folded when the context nears the budget. One provider overflow triggers one compact-and-retry.
4. **Stop.** The run ends on `end_turn` (exit `0`), a budget limit (`4`), the model calling `escalate` (`3`), a failure (`1`), a harness or policy error (`2`) or an interrupt (`130`). loom writes a `TaskResult`, a JSONL trace and, if asked, an updated `loom.context.v1` file.

## What the sandbox does and does not do

Be precise about the boundary. loom confines its **file tools**: they resolve symlinks and refuse paths outside `--workspace` or the `--read-glob` / `--write-glob` patterns. `run_command` runs only allowlisted `argv` prefixes (`--allow-cmd`), never through a shell, and rejects interpreter eval flags (`python -c`).

That is not a container. **The globs and the workspace do not confine children started by `run_command` or `job_start`**, which run with your user's file permissions and can read or write anything you can. Since `v0.5.0`, a file-tool path escape is a recoverable tool error, and the operating-system sandbox around loom (container, VM, restricted user) is the hard boundary. The exception is `--phi`, where an escape is fatal (exit `2`). With an empty `--allow-cmd` list, `run_command` and the job tools are not exposed to the model at all.

What loom reads on its own is also small but not zero. No configuration file is required, and loom reads no Nexus memory state. Optional inputs are `AGENTS.md` auto-loading (walks up from the workspace to the git root; `--no-agents-md` turns it off), a `~/.config/nexus/tokens.env` key fallback if that file exists, the `NEXUS_SENSITIVITY=phi` environment variable (which turns on PHI mode), and `LOOM_*` variables.

## Why loom

In one line: loom is one agent, nexus-lite is the coordination mechanism, and the policy sits above both. loom is a single-agent worker, so the nearest alternatives are other minimal coding-agent harnesses such as [pi](https://github.com/badlogic/pi-mono); the multi-agent neighbours are covered in the nexus-lite post. loom's niche is the contract around one run: hard budgets, a JSON result, a trace and an exit code, with a standard-library Go binary. A first, small comparison against pi (n=3 per cell, measured before two loom fixes) is in [nexus-lite and loom in context](/posts/2026-11-28-nexus-lite-and-loom-in-context/#early-runtime-comparison-loom-vs-pi). A note on the name: "loom" is a common name, and this one is [choilab-jefferson/nexus.loom](https://github.com/choilab-jefferson/nexus.loom), a Go single-agent worker, unrelated to other tools called Loom.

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
# The installer's default pin is loom 0.4.0, so ask for 0.5.0 explicitly.
pip install nexus-lite && nexus-lite loom install --version 0.5.0

# Option 2: checksum-verified prebuilt binary (Linux amd64 shown)
curl -fsSL -o loom https://github.com/choilab-jefferson/nexus.loom/releases/download/v0.5.0/loom-linux-amd64
curl -fsSL -o checksums.txt https://github.com/choilab-jefferson/nexus.loom/releases/download/v0.5.0/checksums.txt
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

loom was designed as a contract-first leaf. The supported integration surface is [`docs/contract.md`](https://github.com/choilab-jefferson/nexus.loom/blob/main/docs/contract.md): `schema_version` is `1`, changes are additive, and consumers must ignore unknown keys. Nothing here requires nexus-lite. It is one harness that uses this surface, and yours can too. loom leaves verification, memory editing, routing and policy to the harness.

**1. Task JSON in.** A minimal task file, then run it. These examples were run with loom `v0.5.0` and the mock provider.

```json
{"task_id": "demo-1", "instruction": "hello", "constraints": {"max_turns": 4}}
```

```bash
loom run --task-file task.json --workspace work --provider mock --json --trace t.jsonl --context-out ctx.json
```

`constraints` also takes `max_total_tokens`, `allow_commands`, `tools`, `read_globs`, `write_globs`, `readonly_commands`, `pass_env`, `keep_tool_results` and more (see the contract). `seed_files`, `error_trace`, `system_prompt`, `repo_summary` and `context_in` / `context_out` are top-level keys.

**2. TaskResult out.** The process exit code equals `exit_code`:

```json
{"schema_version":1,"exit_code":0,"status":"success","output":"mock task complete","turns":1,"prefix_hash":"c1bf99...","compactions":0,"run_id":"fd422f59a3d4b3b1","usage":{"prompt_tokens":616,"completion_tokens":0,"total_tokens":616},"files_changed":{"added":[],"modified":[],"deleted":[],"truncated":false},"user_turn":1,"cumulative_usage":{"prompt_tokens":616,"completion_tokens":0,"total_tokens":616},"context_path":"ctx.json"}
```

`files_changed` (workspace-relative paths) is the field a verifier wants. On exit `3` loom prints an `EscalationPayload` instead: `reason`, `attempts`, `last_error`, optional `patch` and `branch`, `cloud_eligible` and a `task_slice` that you can hand to a stronger model or a human.

**3. Exit codes.** Branch on them:

| Code | Meaning | Typical harness action |
| :---: | :--- | :--- |
| `0` | Success (`ok`) | Verify `files_changed` with your own tests |
| `1` | Task failure: provider error, `max_turns`, `constraint_failure` | Retry on another provider with `--context-in` |
| `2` | Harness or policy error, bad flags | Fix the call; do not retry blindly |
| `3` | The model called `escalate` | Send `task_slice` to a stronger model or a person |
| `4` | Token, deadline or tool-call budget exhausted | Raise the budget or split the task |
| `130` | Interrupted | `loom resume <trace>` |

**4. A complete loop in 20 lines.** This provider-agnostic Python harness was run with the mock provider (success path). The retry and escalation branches are the contract's documented behaviour.

```python
import json, subprocess, sys

def run_loom(task, provider, ctx_in=None, ctx_out="ctx.json"):
    json.dump(task, open("task.json", "w"))
    cmd = ["loom", "run", "--task-file", "task.json", "--workspace", "work",
           "--provider", provider, "--json", "--trace", "run.jsonl", "--context-out", ctx_out]
    if ctx_in:
        cmd += ["--context-in", ctx_in]
    p = subprocess.run(cmd, capture_output=True, text=True)
    return p.returncode, json.loads(p.stdout)       # exit 3 prints the EscalationPayload itself

task = {"task_id": "t1", "instruction": "Write discretise.py", "constraints": {"max_turns": 8}}
rc, out = run_loom(task, "mock")
if rc == 1:                                          # task failure: retry elsewhere, same context
    rc, out = run_loom(task, "mock2", ctx_in="ctx.json")
if rc == 3:                                          # model asked for a handoff
    print("escalate:", out["reason"], out["task_slice"])
elif rc == 0:
    print("changed:", out["files_changed"])
else:                                                # 4 budget, 130 interrupted, 2 harness error
    sys.exit(rc)
```

**5. Trace events.** `--trace` writes one JSON object per line (mode `0600`, append-only). Event types are `run_start`, `turn_start`, `compaction`, `stop`, `tool_call`, `tool_result`, `policy_violation_recovered`, `escalation_required`, `checkpoint`, `turn_notice` and exactly one `done`. Argument values are never traced, only an `args_hash` (plus the redacted `argv` of commands). The last line of the run above, verbatim:

```json
{"exit_code":0,"run_id":"fd422f59a3d4b3b1","schema_version":1,"status":"success","t":"done","tool_errors_total":0,"turns":1,"usage":{"prompt_tokens":616,"completion_tokens":0,"total_tokens":616},"wall_ms":0}
```

**6. Feature gating.** `loom capabilities --json` returns the tools, providers, exit codes and `default_models` the installed binary supports. Its `loop_mode` entry, verbatim:

```json
{"bus_format": "nexus.filebus", "bus_version": 1, "command": "loom serve --bus-dir DIR --name ID", "kinds": ["loom.task", "loom.prompt", "loom.inject", "loom.extract", "loom.stop", "loom.resume", "loom.result", "loom.extracted", "loom.state", "job"]}
```

**7. A file-bus host.** `loom serve` speaks a language-neutral protocol: one JSON file per message, written by temp file plus rename, so a Python or Go program needs only its standard library. A host sends `loom.task` (or `loom.prompt`), `loom.inject`, `loom.extract`, `loom.resume` and `loom.stop`, and receives `loom.result`, `loom.extracted`, `loom.state` and `job` messages. The bus layout and message schema are in the nexus-lite [file-bus spec](https://github.com/choilab-jefferson/nexus.lite/blob/main/docs/specs/file-bus.md), and section 13 describes an external runner that creates a bus directory per task, launches `loom serve` and keeps its own policy gates.

**8. Go embedding.** The Go packages are importable (`engine.RunTask`, a one-method `providers.Provider`, `pkg/filebus`). The contract versions only the JSON surfaces, so treat the Go API as possible but not stable.

## loom + nexus-lite as a multi-agent environment

| | **loom** | **nexus-lite** |
| :--- | :--- | :--- |
| Role | One sandboxed agent worker | The environment around the workers |
| Provides | Bounded run, tool confinement, trace, resume, `loom serve` | File bus, wake-up, cursors, `agent run`, detached jobs with `--notify`, ledgers, ballots, team roles, compute shipping |
| Leaves out | Sub-agents and orchestration | Running a model's tool calls safely |

![One shared bus directory with a human lead, a planner harness, two loom workers and CLI runners around it](images/bus-topology.svg)

Every participant reads and writes the same bus directory, which can sit on a VM, a sandbox or a Colab Drive mount. A `loom serve` worker registers a session file, wakes on the same signals as other participants, reads its inbox between turns and answers with `loom.result` messages. Background jobs report through the shared `job` message kind, whether they were started by `nexus-lite job start --notify` or by loom's own `job_start`. nexus-lite also ships a team protocol (lead, planner, builder, runner) in its `nexus-agent-team` skill; the roles and the rule that approvals come from the human lead are described in the [nexus-lite post](/posts/2026-10-28-introducing-nexus-lite/#team-roles).

Two ways to make loom a bus member from nexus-lite:

```python
import os
from nexus_lite import loom
from nexus_lite.loom import probe, LoomAdapter

if not probe().available:
    os.environ["LOOM_BIN"] = str(loom.install_loom(version="0.5.0"))   # ~/.local/bin may not be on PATH
bus, work = os.path.abspath("bus"), os.path.abspath("work")             # loom serve starts inside the workspace
os.makedirs(work, exist_ok=True)
with LoomAdapter().serve(bus, "worker", provider="mock", workspace=work) as loop:
    loop.task("Summarise persistent loom context in one sentence.")
    loop.inject("Remember: the project codename is BLUEBIRD.")
    loop.task("What is the project codename?")
    loop.stop("done")
```

The second is a command agent, `nexus-lite agent run NAME --shell 'loom -p "$(cat)" ... --context-in {context_in} --context-out {context_out}'`, shown in full in the nexus-lite post. Both were run with the mock provider.

**Several workers on one bus.** The pattern is two or more named `loom serve` instances, for example `builder` and `reviewer`, each with its own workspace and tool limits, plus a verifier written as ordinary code. A tested multi-instance example is not published yet; the [nexus-lite repository](https://github.com/choilab-jefferson/nexus.lite) is where it will land, so this post describes the pattern and does not show code for it.

For a medical imaging example (a planner, `qr` extraction runners and a reviewer on one bus), see the [nexus-lite post](/posts/2026-10-28-introducing-nexus-lite/#medical-imaging-use-case-coordinating-qr-over-the-bus).

## Providers, flags and exit codes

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

**Companion version.** loom `v0.5.0` pairs with [nexus-lite](/nexus-lite/) `v0.5.0`. Loop mode needs loom `v0.4.0` or newer.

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

## Acknowledgements

- **Google**: Supported through **[Google Antigravity for Science](https://antigravity.google/use-cases/science/)**.
- **Anthropic**: Supported through the **[Claude Team Plan for Scientists](https://claude.com/programs/team-plan-for-scientists)** program.

---

*Computational Healthcare & Oncology Informatics (CHOI) Lab, Department of Radiation Oncology, Sidney Kimmel Medical College at Thomas Jefferson University* · [Wookjin Choi, Ph.D.](/profile/) · MIT License
