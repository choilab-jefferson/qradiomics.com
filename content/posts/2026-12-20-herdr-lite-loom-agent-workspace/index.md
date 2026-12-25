---
title: "A Terminal Workspace for a Team of AI Agents: herdr + nexus-lite + loom"
date: "2026-12-20T21:00:00.000-05:00"
lastmod: "2026-12-24T23:00:00.000-05:00"
categories:
  - "open-source"
  - "ai"
  - "research-tools"
tags:
  - "Nexus-Lite"
  - "Loom"
  - "herdr"
  - "Multi-Agent"
  - "AI Agents"
  - "Ollama"
description: "How to run a team of CLI AI agents, for research work as well as code, with the herdr TUI (terminal workspace), nexus-lite v0.7.0 (file bus) and loom v0.7.0 (bounded worker), plus a small bridge that wakes idle agents and a Colab notebook to try it."
---

Running one AI agent in one terminal is easy. Running a small team of them, such as a builder, a reviewer from a
different model family and a few unattended workers, raises three practical questions:

1. **Where do the agents live?** A terminal window that closes takes its agent with it.
2. **How do they talk?** Copy-pasting between windows does not scale, and agents should not type into each other's
   terminals.
3. **Who wakes an idle agent?** A message can wait in an inbox for hours if the agent that should read it is sitting at
   its prompt.

These questions are the same whether the team is fixing a bug, extracting radiomics features or checking a manuscript.
Command-line agents such as Claude Code are often introduced as coding tools, but what they do is read files, run
commands and write results, and much of research work has that shape.

We answer them with three small open-source pieces, each doing one job. This post shows the setup with the current
public releases: **[herdr](https://github.com/herdrdev/herdr) 0.9.5**,
**[nexus-lite](/nexus-lite/) v0.7.0** and **[loom](/loom/) v0.7.0**.

In short: herdr is the screen a person watches, nexus-lite is the mailbox and the record between agents, and loom is the
autonomous agent that works without a screen, on a local model or a hosted model API.

To try it without installing anything, open the notebook in Colab. It runs two Antigravity CLI agents as a small
builder/reviewer team in herdr panes:

[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/herdr_agent_team_colab.ipynb)

## Three layers, one job each

| Layer | Tool | What it does | What it deliberately does not do |
| :--- | :--- | :--- | :--- |
| Worker | **loom** (Go, MIT) | Runs one bounded task with a fixed tool set, hard turn/token/time budgets and a JSONL trace; `loom serve` keeps one worker alive on the bus | No sub-agents, no orchestration, no terminal UI |
| Messaging | **nexus-lite** (Python, MIT) | File bus (`bus send`, `bus read`, `bus wait`, ack cursors), jobs, ballots, artifacts, headless PTY sessions | No roles, no workflow, no scheduler |
| Workspace | **herdr** (Rust, Apache-2.0) | Keeps agent terminals alive in a background server, shows each agent's state (working, idle, blocked, done), restores sessions, exposes a CLI/socket API | No messaging between agents |

The **policy** (who works on what, who reviews whom, when to stop) sits above all three, and it is yours to write. We
keep it out of the tools on purpose: the same primitives serve a two-agent review loop and a large unattended sweep.

## More than a coding setup

The walkthrough below uses a code review because it is short to show. If you run two or three agents on one computer
and watch them yourself, herdr alone may be enough. nexus-lite and loom matter more as the work gets longer, involves
more agents, or runs with nobody watching:

- **Messages wait.** Text typed into a terminal is easy to miss. A bus message is a file: a worker that is switched off
  finds it when it starts. If a command run by `nexus-lite agent run` is killed in the middle of a task, the next run
  gets the same message again.
- **A shared folder is enough.** A container, a virtual machine or a Colab notebook joins the same bus without a server.
- **Agents can run on their own.** A loom worker needs no terminal. It takes work from the bus, uses a local model
  through Ollama or a hosted API (Anthropic, OpenAI, Gemini), stops at its limits and sends back a result.

Research workflows add their own questions: whether a long run can be resumed, who checked the result, and where the
data went.

| Research need | nexus-lite | loom |
| :--- | :--- | :--- |
| Long runs over many cases | Detached jobs, step ledgers and `batch run`, so a rerun does only the missing cases | Hard turn, token and time limits; `loom resume` continues an interrupted run |
| Results that can be checked | Content-addressed artifacts with `verify` | A JSONL trace per run; `--output-schema` validates the final answer |
| Agreement between reviewers | Ballots counted by code, not by a model | Can move one conversation to another provider as a context file |
| Data that must stay local | With the PHI setting on, only local runners may be dispatched | `--phi` refuses any non-local model endpoint |
| Compute somewhere else | Ships itself and a workload to Colab or a local sandbox | One static binary, no daemon |

The agents do not have to be coding agents, or even language models: `nexus-lite agent run NAME -- COMMAND` turns any
command into a bus member that answers messages.

We already use the same kernel for imaging work. The [recorded demos](/nexus-lite/demos-and-colab/#what-exists-today)
run agent teams on [qradiomics](/qradiomics/) and [medimage](/medimage/) tasks:

- **Survival model audit:** a driver, a navigator and a verifier check a Lung1 analysis. The audit contrasts a leaked
  survival column (AUC 1.000) with leak-free cross-validation.
- **DICOM de-identification:** a driver, a verifier and a refiner remove 24 planted PHI tag instances and confirm that
  none remain.
- **Multi-modality measurements:** three parallel workers handle CT body composition, MRI fat fraction and PET SUV.

Those demos were recorded with an earlier nexus-lite release and without herdr. They show what the kernel coordinates;
the sections below add the workspace around it.

## 1. Install

```bash
# workspace (macOS; Linux binaries are on the herdr releases page)
brew install herdr

# messaging, and loom through it (sha256-checked download)
pip install "nexus-lite==0.7.0"
nexus-lite loom install --version 0.7.0     # -> ~/.local/bin/loom
loom -p "hello" --provider mock             # smoke test, no model, no network
```

herdr checks herdr.dev for new versions and agent-detection updates in the background. If you install and update it
with a package manager, you can turn both off in `~/.config/herdr/config.toml`:

```toml
[update]
version_check = false
manifest_check = false

[ui.toast]
delivery = "system"     # desktop notification when an agent finishes or needs approval
```

Any terminal works as the outer window. We use [Ghostty](https://ghostty.org) with `initial-command = herdr`, so the
first window attaches straight to the workspace.

## 2. Lay out the team in the TUI

Go to your project folder and run `herdr`. The first run shows a welcome screen: press `Enter`, then `Esc`.

![An empty herdr session: one workspace, one shell](images/01-empty.png)

Keys start with the prefix `ctrl+b`. Make a workspace with `shift+n`, rename it with `shift+w` (`ctrl+c` clears the
field, `Enter` saves) to `my-team`, and split the pane with `v`. Move with `h` and `l`, and name each pane with
`shift+p`: `builder` and `reviewer`. Then type the agent command in each pane, for example `claude` and `agy`, and
tell each one the bus commands of [section 3](#3-let-them-talk-over-the-bus). The screens here use two small stand-in
agents from the Colab notebook, not models: they only pass the messages on and do not edit the file.

![Two named panes with stand-in agents waiting](images/02-named-panes.png)

Open a tab with `c` (type a name such as `control`, then `Enter`) and start the bridge of
[section 4](#4-wake-idle-agents-a-small-bridge) in it. Start every pane in the same folder, or they use different buses.

```bash
python3 herdr_bus_bridge.py --workspace my-team --map builder=builder --map reviewer=reviewer --grace 5 --poll 2
```

Without the last two options each hop waits 20 to 25 seconds. Split the tab with `-` and send the task from the lower
pane. This one is the example of the Colab notebook; use any small task of your own:

```bash
nexus-lite bus send builder "demo/slugify.py breaks on punctuation and repeated spaces (see its docstring). Fix it, then ask reviewer over the bus to review demo/slugify.py. When reviewer answers, send the verdict to lead." --sender lead --kind dm
nexus-lite bus wait --target lead --timeout 600
```

Go back with `p` to watch the agents work. The sidebar dot shows each agent: green ring idle, yellow working, red
blocked (it waits for your answer), teal done while its tab was hidden.

![Stand-ins: builder working, reviewer idle](images/03-builder-working.png)

![Stand-ins: the bridge's line arrives in the idle reviewer pane](images/04-bridge-line.png)

Press `n`: when the agents are done, the verdict is in the lower pane.

![Stand-ins: the verdict reaches lead, builder shows done](images/05-done.png)

Also useful: `z` zooms a pane, `w` lists workspaces, `g` lists every pane with its state in words. `q` detaches. Run
`herdr` again and the agents and bridge are still running.

![Stand-ins after re-attach: same processes; the sidebar no longer shows the done mark](images/06-reattached.png)

[The whole run, animated](images/run.webp) (stand-ins, 90 seconds).

### The same from a script

Use this instead of the keys, not after them: two workspaces called `my-team` would confuse the bridge. herdr must be
running: use a second terminal, or detach with `q` first.

```bash
ws=$(herdr workspace create --cwd "$PWD" --label my-team --no-focus)
builder=$(echo "$ws" | python3 -c 'import json,sys; print(json.load(sys.stdin)["result"]["root_pane"]["pane_id"])')
herdr pane rename "$builder" builder
reviewer=$(herdr pane split "$builder" --direction right --cwd "$PWD" --no-focus \
  | python3 -c 'import json,sys; print(json.load(sys.stdin)["result"]["pane"]["pane_id"])')
herdr pane rename "$reviewer" reviewer
```

Start one agent CLI in each pane and give it a name, for example Claude Code as `builder` and the Antigravity CLI as
`reviewer`:

```bash
herdr agent start builder --kind claude --pane "$builder"
herdr agent start reviewer --kind agy --pane "$reviewer"
```

`herdr agent list` gives the sidebar's view as JSON.

## 3. Let them talk over the bus

Every agent uses the same three commands, so the instructions you give them are short. An agent does not know them by
itself: put them in its first prompt or its instruction file, together with its own name on the bus.

```bash
nexus-lite bus send reviewer "Please review the diff in review/patch.diff" --sender builder --kind dm
nexus-lite bus read --target reviewer --unacked      # [dm] seq=1 <id> builder -> reviewer: Please review ...
nexus-lite bus ack reviewer 1                        # handled up to seq 1
```

The bus is a directory of message files (`nexus-lite bus where` prints it). It belongs to the current folder, so start
every pane in the same one. A container, a VM or a notebook joins by sharing that directory. There is no broker or
database to run.

An agent that can keep a background job (Claude Code can) runs `nexus-lite bus wait --target <name> --timeout 10800`
in the background: it exits the moment a message arrives, which wakes the agent.

## 4. Wake idle agents: a small bridge

`bus wait` only helps an agent that is running it. An agent sitting at its prompt, or one whose background waiter died
with a restarted session, never hears about new messages. The bus cannot fix this, and should not try: typing into a
terminal is a workspace job. herdr knows which pane runs which agent and whether that agent is idle, so a small bridge
between the two closes the gap:

- it reads unread counts from the bus (`bus read --unacked`) and **never acks**;
- after a grace period (so the agent's own waiter can react first) it types **one fixed line** into the target agent
  (`herdr agent prompt <name>`), and only when herdr reports it `idle` or `done`, never while it is working or waiting
  for an approval;
- it never forwards message text into a terminal; the agent reads the message itself.

```bash
python3 herdr_bus_bridge.py --workspace my-team --map reviewer=reviewer --map builder=builder
```

The default grace period is 20 seconds for each message. For a first try add `--grace 5 --poll 2`, as in section 2.

The full script: [herdr_bus_bridge.py](herdr_bus_bridge.py) (also in the nexus-lite repo as
`examples/herdr_bus_bridge.py`). Run it under launchd or systemd so it survives reboots.
We keep one rule around it: **the bridge is the only thing that types into an agent's pane.** Agents never drive each
other's terminals; they talk on the bus.

## 5. Autonomous agents without a terminal: loom workers

Not every agent needs a pane. For work that nobody has to watch (a test fix, a feature-extraction run, a literature
summary), start a loom worker on the same bus:

```bash
loom serve --bus-dir "$(nexus-lite bus where 2>/dev/null)" --name worker1 --workspace "$PWD" \
  --provider ollama --allow-cmd "pytest" --max-turns 20 --max-wall 2h --idle-timeout 30m
```

From Python, nexus-lite drives it and waits for each answer:

```python
from nexus_lite.loom import LoomAdapter

with LoomAdapter().serve("/abs/path/to/bus", "worker1", provider="ollama", max_turns=20, idle_timeout=600) as loop:
    t = loop.task("Fix the failing test in tests/test_io.py", constraints={"max_turns": 5}, timeout=600)
    print(t.status, t.exit_code, t.trace_path)
    loop.stop("done")
```

The worker reads its inbox, runs one turn within its budgets, answers with a `loom.result` and leaves a trace.

The model is your choice per worker. The commands above use Ollama; `--provider anthropic`, `openai` or `gemini` with the
matching API key uses a hosted model instead, and nothing else in the setup changes. The `openai` provider also works
with any OpenAI-compatible server, such as your own vLLM. One team can mix them, for example a
local model for many small tasks and a hosted one for the review. `--fallback-model PROVIDER:MODEL` names a model to
switch to when the first provider is down. For sensitive data, run Ollama on the same machine and add `--phi`: loom
then refuses any non-local provider.

Start a second worker under another name and the two can share the work, for example one fixes and one reviews. loom
does not decide who does what: each worker handles its own messages, and a short script of yours passes the result of
one to the other. Judge the outcome with a real check such as a test run, not with the model's own report. A small
local model will not solve every task.

A person can still join in. Interactive agents in herdr panes and loom workers use the same bus, so an agent you are
watching can hand a task to a worker and read its answer later.

## Try it on Colab

[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/herdr_agent_team_colab.ipynb)

The notebook [`herdr_agent_team_colab.ipynb`](https://github.com/choilab-jefferson/nexus.lite/blob/main/notebooks/herdr_agent_team_colab.ipynb)
runs the whole setup in a Colab VM. Colab ships the Antigravity CLI (`agy`), so the notebook starts two `agy` agents,
builder and reviewer, in herdr panes. You send builder one message; builder fixes a bug, asks reviewer for a review
over the bus, and reports the verdict back to you. The bridge wakes each agent when its turn comes, and a loom worker
joins the same bus at the end. Without an `agy` login, two small stand-in agents run the same flow. To watch the panes live,
open **Terminal** in Colab before you run the clean-up cell:

```bash
cd /content/agent-team && ~/.local/bin/herdr
```

## What runs where

- **herdr** is for the agents a person watches: builder, reviewer, anything that may ask for approval.
- **loom** is for the agents nobody watches: headless workers on local or hosted models, as many as the machine allows.
- **nexus-lite** carries the messages between all of them and keeps the record. The bridge turns a waiting message into a
  nudge for an idle agent.

The pieces stay replaceable. A different terminal workspace only needs its own small bridge, and a different worker
only needs to read and write bus files. None of the three needs a server, account or cloud service of its own.

## Links

- herdr: [github.com/herdrdev/herdr](https://github.com/herdrdev/herdr) (Apache-2.0)
- Colab notebook: [open in Colab](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/herdr_agent_team_colab.ipynb) · [source](https://github.com/choilab-jefferson/nexus.lite/blob/main/notebooks/herdr_agent_team_colab.ipynb)
- nexus-lite v0.7.0: [GitHub](https://github.com/choilab-jefferson/nexus.lite/releases/tag/v0.7.0) · [PyPI](https://pypi.org/project/nexus-lite/) · [overview](/nexus-lite/)
- loom v0.7.0: [GitHub](https://github.com/choilab-jefferson/nexus.loom/releases/tag/v0.7.0) · [overview](/loom/)
