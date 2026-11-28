---
title: "Building a Harness on loom: Task JSON, TaskResult, Exit Codes, Trace and the File Bus"
date: "2026-11-28T08:00:00.000-05:00"
lastmod: "2026-11-28T08:00:00.000-05:00"
categories:
  - "news"
  - "research"
  - "open-source"
  - "ai"
  - "research-tools"
tags:
  - "Loom"
  - "Nexus-Lite"
  - "Multi-Agent"
  - "Go"
  - "CLI"
  - "Reproducibility"
description: "How to drive loom v0.5.0 from your own harness: task JSON in, TaskResult and exit codes out, trace events, capability probing, a file-bus host and a 20-line loop, with every example run on the mock provider."
---

This post is a detail page of **[Introducing loom](/posts/2026-11-01-introducing-loom/)**. It collects the integration surface for people who want to drive loom from their own harness: the task and result JSON, exit codes, trace events, capability probing and the file-bus host. Nothing here requires nexus-lite.

## The contract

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

## Making loom a bus member from nexus-lite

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

The second is a command agent, `nexus-lite agent run NAME --shell 'loom -p "$(cat)" ... --context-in {context_in} --context-out {context_out}'`, shown in full in the [nexus-lite team and imaging post](/posts/2026-11-28-nexus-lite-multi-agent-team-and-imaging/#one-loom-worker-on-the-bus). Both were run with the mock provider.

**Several workers on one bus.** The pattern is two or more named `loom serve` instances, for example `builder` and `reviewer`, each with its own workspace and tool limits, plus a verifier written as ordinary code. A tested multi-instance example is not published yet; the [nexus-lite repository](https://github.com/choilab-jefferson/nexus.lite) is where it will land, so this post describes the pattern and does not show code for it.

For a medical imaging example (a planner, `qr` extraction runners and a reviewer on one bus), see the [nexus-lite team and imaging post](/posts/2026-11-28-nexus-lite-multi-agent-team-and-imaging/#medical-imaging-use-case-coordinating-qr-over-the-bus).

For provider and flag tables, budgets and what changed in `v0.5.0`, see [loom reference](/posts/2026-11-28-loom-reference/).
