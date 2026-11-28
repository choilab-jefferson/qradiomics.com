---
title: "nexus-lite and loom in Context: Similar Projects and an Early Runtime Comparison"
date: "2026-11-28T09:00:00.000-05:00"
lastmod: "2026-11-28T09:00:00.000-05:00"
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
  - "Reproducibility"
  - "PHI"
  - "Google Colab"
description: "Where nexus-lite sits among agent-mail, agent-team, task-graph and tmux-based tools, what is distinctive about it, and a small, caveated first comparison of loom against the pi coding agent."
---

This is a companion to the [nexus-lite](/posts/2026-10-28-introducing-nexus-lite/) and [loom](/posts/2026-11-01-introducing-loom/) posts. It keeps the positioning and benchmark material out of those two pages. Everything about other projects below was checked against their own repositories or documentation on 2026-11-28, and those projects change quickly, so treat it as a snapshot. Where we could not verify a claim, we left it out.

## Where nexus-lite fits

Our framing is **mechanism, not policy**. nexus-lite is a set of small, independent primitives (sessions, a bus, memory, ballots, a content-addressed store with a ledger, jobs, a PHI gate). It has no built-in team composition, lead, task scheduler or workflow engine. Those decisions live in the layer above, and the demos and examples in the repository are example policies built on the primitives. One caveat from the code: the kernel does ship thin optional helpers (`run_swarm`, `run_pipeline`, and role-prompt stances in `roles.py`). Read them as convenience policies, not as the core.

The word "primitives" alone does not set a project apart, because other agent tools use it too. What matters is what the primitives are and what you must run to use them. Several projects coordinate coding agents; they solve neighbouring problems with different building blocks.

- **[MCP Agent Mail](https://github.com/Dicklesworthstone/mcp_agent_mail)** gives agents identities, inboxes and outboxes, searchable threads and advisory file reservations (leases on paths or globs, with a TTL). It stores Markdown messages in a per-project Git repo and indexes them in SQLite. It runs as an HTTP FastMCP server. Its README says the Python version is deprecated in favour of a [Rust rewrite](https://github.com/Dicklesworthstone/mcp_agent_mail_rust). This is the closest relative of the nexus-lite bus.
- **[Claude Code agent teams](https://code.claude.com/docs/en/agent-teams)** (experimental, off by default) let one Claude Code session lead several teammates. Teammates share a task list with dependencies, claimed under file locking, and message each other through per-agent mailbox JSON files. Split-pane display needs tmux or iTerm2; the default in-process mode does not. It is Claude Code only.
- **[Beads](https://github.com/steveyegge/beads)** is a distributed, git-synced graph issue tracker for agents. Its current README says it is powered by Dolt. `bd ready` lists tasks with no open blockers and `--claim` takes one atomically. It is a task memory, not a messaging layer.
- **[Gas Town](https://github.com/steveyegge/gastown)** is a workspace manager that runs many coding agents (its docs say about 20 to 30) with a built-in role structure (for example a Mayor coordinator). It builds on Beads for work state and requires tmux 3.0 or newer for its default mode.
- **[Bernstein](https://pypi.org/project/bernstein/)** orchestrates CLI coding agents in parallel git worktrees. Its PyPI page describes scheduling as deterministic Python with no model in the coordination loop (one model call decomposes the goal). Those are the project's own claims, which we did not test. The scheduler is part of the tool.
- **[Cotal](https://github.com/Cotal-AI/Cotal)** is an open agent-coordination standard (identity, messaging, presence) whose TypeScript implementation runs on NATS and JetStream. It covers messaging for coding agents; a NATS server is part of the setup.
- **tmux launchers** such as [tutti](https://github.com/nutthouse/tutti) (Rust; one git worktree per agent by default; tmux required) and [ntm](https://github.com/Dicklesworthstone/ntm) (Go; spawns and coordinates agents across tmux panes; tmux required) manage agent CLIs as terminal sessions.

| Project | Transport or storage | Server or broker | tmux | Agent scope | Notable features |
| :--- | :--- | :--- | :--- | :--- | :--- |
| nexus-lite | Plain files, rebuildable SQLite index | None | No | Any CLI agent | Code-tallied ballots, CAS, step ledger, PHI refusal gate |
| MCP Agent Mail | Git repo + SQLite | HTTP MCP server | No | MCP-capable agents | Inboxes, search, advisory file leases |
| Claude Code agent teams | JSON mailbox and task files under `~/.claude` | None (in-process) | Optional | Claude Code | Task dependencies, plan approval, hooks |
| Beads | Dolt, synced through git | Embedded (server optional) | No | Any agent that runs the CLI | Dependency graph, `bd ready`, atomic claim |
| Bernstein | Git worktrees, own state | Orchestrator process | No | Several agent CLIs | Built-in deterministic scheduler |
| Cotal | NATS / JetStream | NATS server | No | Coding agents | Identity, presence, messaging |
| Gas Town | Git-backed hooks + Beads | Beads CLI | Yes | Several agent CLIs | Fixed roles, scale to dozens of agents |
| tutti, ntm | tmux sessions | None | Yes | Several agent CLIs | Worktree per agent (tutti), pane control (ntm) |

The shape differs: Gas Town, Bernstein and agent teams embed a scheduling or role policy, and Agent Mail, Beads and Cotal each cover one concern (mail, task graph, messages). These are complementary more than competing. A team could keep its task graph in Beads and use nexus-lite for messages and jobs. We do not claim nexus-lite is better than any of them; it targets a different corner (see below).

## What is distinctive about nexus-lite

Each point was checked against `origin/main` of [nexus.lite](https://github.com/choilab-jefferson/nexus.lite).

- **No broker and no tmux.** The bus is a directory of JSON files written by temp-file-and-rename ([`filebus.py`](https://github.com/choilab-jefferson/nexus.lite/blob/main/nexus_lite/filebus.py), [spec](https://github.com/choilab-jefferson/nexus.lite/blob/main/docs/specs/file-bus.md)); the wake-up signal is only a latency optimisation. Persistent sessions use a stdlib PTY server that speaks the dtach 0.9 packet format, so no tmux is involved (`nexus_lite/pty/server.py`; the package contains no reference to tmux). `pyproject.toml` declares `dependencies = []`.
- **Code-tallied ballots.** Agents open a ballot and vote; code records, validates and counts the votes with a majority rule, so a hand-written record from a non-voter does not count (`ballot.py`).
- **CAS and a step ledger.** A content-addressed blob store (sha256, atomic writes) and an append-only ledger whose skip rule re-checks the step's sentinel before skipping (`cas.py`, `ledger.py`).
- **A PHI refusal gate.** With `NEXUS_SENSITIVITY=phi`, only local runners can be dispatched. It is stateless and opt-in, and it refuses; it does not route (`phi.py`).
- **Colab compute.** A `colab` package bootstraps the kernel in a notebook runtime and can reach a remote GPU runtime through a tunnel (`nexus_lite/colab/`).

- **Real CLI agents, vendor-neutral.** `agent_run.py` and `delegate` run an agent as a command in a PTY session or subprocess, so `agy`, Claude Code, OpenCode, loom or any other CLI take part on equal terms. nexus-lite does not wrap model APIs for you.
- **Pairs with loom.** loom is one sandboxed agent with a contract, nexus-lite is the coordination mechanism, and the policy sits above both.

## What nexus-lite does not do

Checked by searching the kernel code on `origin/main`:

- No scheduler, no fixed lead or team composition, no workflow engine in the core. (Optional `run_swarm`, `run_pipeline` and role prompts exist, as noted above.)
- No task graph with dependencies or a "ready now" query. Ledgers record steps; they do not order them.
- No edit leases or file locks between agents, and no git worktree management.
- No central server, broker or database to run. The files are the source of truth and the SQLite index can be rebuilt.
- No model API wrapping as the main path, and the PHI gate refuses; it does not route or sanitize.

Size: on `origin/main` we counted the 143 tracked Python files with `wc -l`. They total 41,056 lines including tests, and about 26,900 lines when files whose path contains "test" are excluded. Older notes quoted a smaller figure; we use the measured numbers.

Absent from our search of the projects above, not proven absent everywhere: ballots, a CAS with step ledger, and a PHI gate in one stdlib-only package. They are aimed at work where a team must be able to replay what happened.

## Ideas on our radar

These are possible directions, not commitments, and any of them would be written from scratch against the public descriptions.

- **Path-level edit leases**, in the spirit of the advisory reservations in Agent Mail, so two agents are warned before editing the same files.
- **A dependency-aware task list with a "ready now" query**, as in Beads and agent teams, on top of the existing bus and ledger.
- **Per-agent git worktree isolation**, the default in tutti, as an option when several builders share a repository.

## Early runtime comparison: loom vs pi

[pi](https://github.com/badlogic/pi-mono) is an open-source, minimal and extensible coding agent harness (MIT; the repository is the `pi-mono` monorepo, which also holds an LLM API layer and a TUI library). We ran the same tasks through loom and pi on four models to see whether runtime choice matters. This is a small first look, not a benchmark.

**Read these caveats first.**

- **n = 3 per cell.** Treat the numbers as trends only.
- **Measured on a pre-v0.5.0 loom build, before two fixes.** One was a `read_file` bug that showed a 3-line file as 4 lines (a phantom trailing line). The other was a consecutive-tool-error abort. Both are fixed in loom `v0.5.0`: `read_file` and `search` now count lines as `wc -l` does, without a phantom trailing line, and consecutive tool errors no longer abort a run by default (an opt-in limit remains). See the [loom releases](https://github.com/choilab-jefferson/nexus.loom/releases).
- **A re-run on the fixed loom has not been done yet.**
- **Compaction never triggered**, even at the 16k budget, so memory and compaction effects are unmeasured.

| Task | Model | loom pass | pi pass | Median tokens, loom / pi |
| :--- | :--- | :---: | :---: | :---: |
| Directive (6 steps) | DeepSeek | 3/3 | 3/3 | 37k / 52k |
| | Gemini Flash | 3/3 | 3/3 | 8k / 12k |
| | Gemma | 2/3 | 3/3 | 8k / 15k |
| | GLM | 0/3 | 3/3 | 9k / 15k |
| Long task, 32k budget | DeepSeek | 3/3 | 3/3 | 168k / 304k |
| | Gemini Flash | 3/3 | 3/3 | 99k / 409k |
| | Gemma | 3/3 | 3/3 | 107k / 982k |
| | GLM | 3/3 | 3/3 | 756k / 572k |
| Long task, 16k budget | Flash, GLM (6 runs) | 5/6 | 6/6 | GLM: 349k / 83k |

What the table does and does not say:

- Pass rates are close except where the loom defects above bit. The GLM directive failures coincide with the `read_file` phantom-line bug.
- loom used fewer median tokens in most cells. GLM is the exception (756k vs 572k on the long task, 349k vs 83k at 16k).
- One model, Gemma, did not vote in either runtime, which points at model behaviour rather than the runtime.
- We have not shown a runtime-versus-model difference beyond the loom defects. The fixed-loom re-run comes first.

## A note on the name

"Loom" is a common name. The loom in these posts is [choilab-jefferson/nexus.loom](https://github.com/choilab-jefferson/nexus.loom), a Go, single-agent worker CLI, and it is unrelated to other tools that share the name.

*Computational Healthcare & Oncology Informatics (CHOI) Lab, Department of Radiation Oncology, Sidney Kimmel Medical College at Thomas Jefferson University* · [Wookjin Choi, Ph.D.](/profile/)
