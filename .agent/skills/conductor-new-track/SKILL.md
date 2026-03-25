---
name: conductor-new-track
description: Detailed protocol for creating new Conductor tracks (features or bugs). Covers track description, interactive specification generation, plan generation with TDD workflow, track artifact creation, and tracks registry updates. Use when users ask how to create a new track, write specifications, generate implementation plans, or start a new feature/bug.
---

# Conductor New Track Protocol

The newTrack command creates a new track — a high-level unit of work (feature, bug fix, chore). It generates specification and implementation plan artifacts through interactive collaboration.

## Overview

1. **Setup Check** — Verify Conductor environment exists
2. **Track Description** — Get description, infer type (Feature vs Bug/Chore)
3. **Specification Generation** — Interactive Q&A to build `spec.md`
4. **Plan Generation** — Create phased `plan.md` based on spec and workflow
5. **Artifact Creation** — Write files, update tracks registry, commit

For the full step-by-step protocol, see [references/new-track-protocol.md](references/new-track-protocol.md).

## Specification Generation

### Question Strategy
- **Features**: 3-4 questions about functionality, UI/UX, interactions, inputs/outputs
- **Bugs/Chores**: 2-3 questions about reproduction, scope, success criteria
- Batch up to 4 related questions per interaction
- Provide 2-3 plausible options for each question
- Reference product definition and tech stack for context-aware questions

### Spec Structure
- Overview
- Functional Requirements
- Non-Functional Requirements (if applicable)
- Acceptance Criteria
- Out of Scope

## Plan Generation

### Structure
Plans use a hierarchical format:
```markdown
## Phase: <Phase Name>
- [ ] Task: <Description>
    - [ ] <Sub-task 1>
    - [ ] <Sub-task 2>
```

### Critical Rules
- Plan structure MUST follow the workflow file (e.g., TDD → "Write Tests" then "Implement")
- Status markers `[ ]` on EVERY task and sub-task
- Phase completion verification tasks appended to each phase (if defined in workflow)
- Format: `- [ ] Task: Conductor - User Manual Verification '<Phase Name>' (Protocol in workflow.md)`

### Track ID Format
`shortname_YYYYMMDD` — Derived from description, must be unique against existing tracks.

## Generated Artifacts
```
conductor/tracks/<track_id>/
  index.md       — Links to spec, plan, metadata
  spec.md        — Confirmed specification
  plan.md        — Confirmed implementation plan
  metadata.json  — {track_id, type, status, created_at, updated_at, description}
```

The tracks registry (`conductor/tracks.md`) is updated with a new entry linking to the track.
