---
name: conductor-implement
description: Detailed protocol for implementing Conductor tracks. Covers track selection, status management, task execution following the workflow, phase completion verification, document synchronization, and track cleanup. Use when users ask how to implement a track, execute tasks from a plan, manage implementation progress, or handle track completion.
---

# Conductor Implement Protocol

The implement command executes tasks defined in a track's implementation plan, following the project's workflow methodology precisely.

## Overview

1. **Setup Check** — Verify Conductor environment
2. **Track Selection** — Identify track to implement (by name or next incomplete)
3. **Task Execution** — Work through plan tasks following workflow
4. **Document Sync** — Update project docs on track completion
5. **Track Cleanup** — Archive, delete, or keep completed track

For the full step-by-step protocol, see [references/implement-protocol.md](references/implement-protocol.md).

## Track Selection
- If track name provided: exact case-insensitive match against tracks registry
- If no name: select first non-completed track
- Track status updated to `[~]` (In Progress) before work begins

## Task Execution Lifecycle

Each task follows the workflow defined in `conductor/workflow.md`:

### Standard TDD Cycle
1. Select next task from plan, mark `[~]`
2. **Red Phase** — Write failing tests
3. **Green Phase** — Implement minimum code to pass
4. **Refactor** — Improve with passing tests as safety net
5. Verify coverage (>80% target)
6. Commit code changes
7. Attach task summary via git notes
8. Record commit SHA in plan, mark `[x]`
9. Commit plan update

### Phase Completion Protocol
After each phase completes:
1. Ensure test coverage for all phase changes
2. Run automated tests with proactive debugging (max 2 fix attempts)
3. Propose detailed manual verification plan
4. Await user confirmation
5. Create checkpoint commit with verification report as git note
6. Record checkpoint SHA in plan

## Document Synchronization
On track completion, analyze spec for impacts to:
- **Product Definition** — New features affecting product description
- **Tech Stack** — Technology changes
- **Product Guidelines** — Core identity changes (rare, with explicit warning)

Each update requires user confirmation with diff preview.

## Track Cleanup Options
- **Review** — Run `/conductor:review` first
- **Archive** — Move to `conductor/archive/`
- **Delete** — Permanently remove (requires double confirmation)
- **Skip** — Leave in tracks registry
