---
name: conductor-revert
description: Protocol for git-aware reverting of Conductor work units. Covers interactive target selection, git history reconciliation, ghost commit handling, execution planning, and plan state verification. Use when users ask how to undo, revert, or roll back tracks, phases, or tasks.
---

# Conductor Revert Protocol

The revert command serves as a git-aware assistant for reverting logical units of work tracked by Conductor — Tracks, Phases, and Tasks.

## Overview

1. **Setup Check** — Verify tracks registry exists and is non-empty
2. **Target Selection** — Interactive identification of what to revert
3. **Git Reconciliation** — Find all commits associated with the target
4. **Execution Plan** — Present clear plan for user confirmation
5. **Execution** — Revert commits, verify plan state

For the full step-by-step protocol, see [references/revert-protocol.md](references/revert-protocol.md).

## Target Selection Paths

### Path A: Direct (user specifies target)
Find the referenced item in tracks registry or plan, confirm selection.

### Path B: Guided Menu (no target specified)
1. Scan all plans for in-progress items (priority) or recently completed items (fallback)
2. Present top 3-4 as options in a hierarchical menu
3. Process selection or allow custom input

## Git Reconciliation

### Implementation Commits
- Find primary SHA(s) from plan markers
- Handle "ghost" commits (rewritten from rebase/squash) by searching for similar messages

### Associated Plan-Update Commits
- For each implementation commit, find the corresponding plan update commit

### Track Creation Commit (full track revert only)
- Find the commit that first introduced the track entry in tracks registry

## Execution
- `git revert --no-edit <sha>` for each commit, most recent first
- Handle merge conflicts with clear user instructions
- Verify plan state after all reverts
- Announce completion with synchronized plan
