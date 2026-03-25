---
name: conductor-status
description: Protocol for displaying Conductor project status. Covers tracks registry parsing, plan analysis, progress calculation, and status presentation. Use when users ask about project status, progress, current tasks, or track overview.
---

# Conductor Status Protocol

The status command provides a comprehensive overview of project progress by parsing the tracks registry and all track implementation plans.

## Protocol

1. **Setup Check** — Verify core context files exist
2. **Parse Tracks Registry** — Read `conductor/tracks.md`, identify all tracks with status
3. **Parse Track Plans** — For each track, read its `plan.md` and extract task statuses
4. **Generate Summary** — Calculate totals and present overview

## Status Markers
- `[ ]` — Pending/Not started
- `[~]` — In Progress
- `[x]` — Completed

## Track Format Recognition
Supports both formats:
- New: `- [ ] **Track: <Description>**`
- Legacy: `## [ ] Track: <Description>`

## Output Format

The status report includes:
- **Current Date/Time**
- **Project Status** — On Track, Behind Schedule, or Blocked
- **Current Phase and Task** — What's in progress right now
- **Next Action Needed** — Next pending task
- **Blockers** — Any explicitly marked blockers
- **Phases (total)** — Count of all phases
- **Tasks (total)** — Count of all tasks
- **Progress** — `completed/total (percentage%)`

For the full step-by-step protocol, see [references/status-protocol.md](references/status-protocol.md).
