---
title: "A Terminal Workspace for a Team of Coding Agents: herdr + nexus-lite + loom"
date: "2026-12-20T21:00:00.000-05:00"
categories:
  - "open-source"
  - "ai"
  - "research-tools"
tags:
  - "Nexus-Lite"
  - "Loom"
  - "herdr"
  - "Multi-Agent"
  - "Coding Agents"
  - "Ollama"
description: "How we run several CLI coding agents side by side with herdr (terminal workspace), nexus-lite v0.7.0 (file bus) and loom v0.7.0 (bounded worker), plus a small bridge that wakes idle agents and a Colab notebook to try it."
---

Running one coding agent in one terminal is easy. Running a small team of them, such as a builder, a reviewer from a
different model family and a few unattended workers, raises three practical questions:

1. **Where do the agents live?** A terminal window that closes takes its agent with it.
2. **How do they talk?** Copy-pasting between windows does not scale, and agents should not type into each other's
   terminals.
3. **Who wakes an idle agent?** A message can wait in an inbox for hours if the agent that should read it is sitting at
   its prompt.

We answer these with three small open-source pieces, each doing one job. This post shows the setup with the current
public releases: **[herdr](https://github.com/herdrdev/herdr) 0.9.5**,
**[nexus-lite](/nexus-lite/) v0.7.0** and **[loom](/loom/) v0.7.0**.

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

## 2. Lay out the team

Run `herdr` once to start its background server, then build the workspace from another shell:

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

herdr shows their state in the sidebar; `herdr agent list` gives the same view as JSON. Closing the window does not
stop them: run `herdr` again to reattach.

## 3. Let them talk over the bus

Every agent uses the same three commands, so the instructions you give them are short:

```bash
nexus-lite bus send reviewer "Please review the diff in review/patch.diff" --sender builder --kind dm
nexus-lite bus read --target reviewer --unacked      # [dm] seq=1 <id> builder -> reviewer: Please review ...
nexus-lite bus ack reviewer 1                        # handled up to seq 1
```

The bus is a directory of message files (`nexus-lite bus where` prints it), so a container, a VM or a notebook joins by
sharing that directory. There is no broker or database to run.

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

The full script: [herdr_bus_bridge.py](herdr_bus_bridge.py) (also in the nexus-lite repo as
`examples/herdr_bus_bridge.py`). Run it under launchd or systemd so it survives reboots.
We keep one rule around it: **the bridge is the only thing that types into an agent's pane.** Agents never drive each
other's terminals; they talk on the bus.

## 5. Add unattended workers with loom

For work that needs no human watching (a test fix, a feature-extraction run, a literature summary), start a loom worker
on the same bus instead of another interactive agent:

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

loom needs no terminal at all: it reads its inbox, runs one turn within its budgets, answers with a `loom.result` and
leaves a trace. A local model through Ollama keeps the data on the machine; `--phi` refuses any non-local provider.

## Try it on Colab

[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/herdr_agent_team_colab.ipynb)

The notebook [`herdr_agent_team_colab.ipynb`](https://github.com/choilab-jefferson/nexus.lite/blob/main/notebooks/herdr_agent_team_colab.ipynb)
runs the whole setup in a Colab VM. Colab ships the Antigravity CLI (`agy`), so the notebook starts two `agy` agents,
builder and reviewer, in herdr panes. You send builder one message; builder fixes a bug, asks reviewer for a review
over the bus, and reports the verdict back to you. The bridge wakes each agent when its turn comes, and a loom worker
joins the same bus at the end. Without an `agy` login, two small stand-in agents run the same flow. Open **Terminal**
in Colab and run `herdr` to watch the panes live.

## What runs where

- **herdr** holds the agents a person watches: builder, reviewer, anything that may ask for approval.
- **loom** workers run headless on the bus, as many as the machine allows.
- **nexus-lite** carries every message between them, and the bridge turns a waiting message into a nudge for an idle agent.

The pieces stay replaceable. A different terminal workspace only needs its own small bridge, and a different worker
only needs to read and write bus files. None of the three needs a server, account or cloud service of its own.

## Links

- herdr: [github.com/herdrdev/herdr](https://github.com/herdrdev/herdr) (Apache-2.0)
- Colab notebook: [open in Colab](https://colab.research.google.com/github/choilab-jefferson/nexus.lite/blob/main/notebooks/herdr_agent_team_colab.ipynb) · [source](https://github.com/choilab-jefferson/nexus.lite/blob/main/notebooks/herdr_agent_team_colab.ipynb)
- nexus-lite v0.7.0: [GitHub](https://github.com/choilab-jefferson/nexus.lite/releases/tag/v0.7.0) · [PyPI](https://pypi.org/project/nexus-lite/) · [overview](/nexus-lite/)
- loom v0.7.0: [GitHub](https://github.com/choilab-jefferson/nexus.loom/releases/tag/v0.7.0) · [overview](/loom/)
