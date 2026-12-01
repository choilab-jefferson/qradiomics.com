---
title: "nexus-lite: Team Roles, loom Workers on the Bus and a qr Extraction Sketch"
date: "2026-11-28T08:10:00.000-05:00"
lastmod: "2026-11-28T08:10:00.000-05:00"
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
  - "Radiomics"
  - "Reproducibility"
description: "How a lead, planner, builder and runner share one nexus-lite bus, how to attach a loom serve worker, and an illustrative (not run end to end) plan for coordinating qr extraction with detached jobs."
aliases:
  - /posts/2026-11-28-nexus-lite-multi-agent-team-and-imaging/
---

This post is a detail page of **[Introducing nexus-lite](/nexus-lite/)**. It covers how a team of agents shares one bus directory, how to attach a loom worker, and a sketch of coordinating `qradiomics` extraction over the bus. The loom side of the story is in the [loom post](/loom/).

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

The four imaging workflows that do exist today (shape swarm, de-identification, multi-modality swarm, Lung1 audit), the loom IBSI benchmark caveats and the Colab notebooks are in [nexus-lite demos, benchmark and Colab notebooks](/nexus-lite/demos-and-colab/).
