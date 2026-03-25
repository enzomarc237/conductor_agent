# Status Command — Full Protocol

## 1.0 System Directive
Provide a status overview of the current project by reading the Tracks Registry and all track implementation plans.

Validate every tool call. If any fails, halt and announce.

## 1.1 Setup Check
Verify: Tracks Registry, Product Definition, Tech Stack, Workflow.

## 2.0 Status Overview Protocol

### 2.1 Read Project Plan
1. Read Tracks Registry (`conductor/tracks.md`)
2. Parse all tracks — support both formats:
   - New: `- [ ] **Track: <Description>**`
   - Legacy: `## [ ] Track: <Description>`
3. For each track, read its Implementation Plan (`plan.md`)

### 2.2 Parse and Summarize
1. Identify phases (top-level markdown headings)
2. Identify tasks with status:
   - `[ ]` — Pending
   - `[~]` — In Progress
   - `[x]` — Completed
3. Calculate totals

### 2.3 Present Status Overview

**Required Output Fields:**
- **Current Date/Time** — Timestamp of report
- **Project Status** — On Track, Behind Schedule, or Blocked
- **Current Phase and Task** — The `[~]` items
- **Next Action Needed** — Next `[ ]` task
- **Blockers** — Any explicitly marked blockers
- **Phases (total)** — Count of all phases across all tracks
- **Tasks (total)** — Count of all tasks
- **Progress** — `completed/total (percentage%)`

**Visual Format:**
Present as a structured, scannable report. Group by track when multiple tracks exist. Highlight the active task prominently.
