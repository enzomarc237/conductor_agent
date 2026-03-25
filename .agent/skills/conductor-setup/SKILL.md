---
name: conductor-setup
description: Detailed protocol for the Conductor setup command. Covers greenfield/brownfield project detection, product definition, product guidelines, tech stack, code style guide selection, workflow configuration, and initial track generation. Use when users ask how to set up Conductor, initialize a project, or configure the SDD environment.
---

# Conductor Setup Protocol

The setup command scaffolds the project and configures the Conductor environment. Run once per project.

## Overview

Setup follows this sequence:
1. **Project Audit** — Check for existing Conductor artifacts, determine resume point
2. **Project Discovery** — Detect greenfield vs brownfield project
3. **Product Definition** — Define product vision collaboratively
4. **Product Guidelines** — Establish brand, UX, prose standards
5. **Tech Stack** — Configure technology preferences
6. **Code Style Guides** — Select language-specific conventions
7. **Workflow Configuration** — Set TDD, commit, coverage preferences
8. **Index Generation** — Create project context index
9. **Initial Track** — Define and create first track

For the full step-by-step protocol, see [references/setup-protocol.md](references/setup-protocol.md).

## Key Concepts

### Greenfield vs Brownfield Detection
- **Brownfield** — Existing code detected (dependency manifests, source directories)
- **Greenfield** — No application code found (empty or new repository)

Brownfield projects get a read-only code analysis to infer product, tech stack, and architecture. Greenfield projects start with an interactive goal definition.

### Artifact Resume Points
If setup was interrupted, it resumes from the last completed artifact:

| Artifact Found | Resume Point |
|---------------|-------------|
| All track files | Already initialized — use `newTrack` or `implement` |
| `index.md` | Generate first track |
| `workflow.md` | Generate project index |
| `code_styleguides/` | Define workflow |
| `tech-stack.md` | Select style guides |
| `product-guidelines.md` | Define tech stack |
| `product.md` | Create product guidelines |
| None | Full setup from start |

### Interactive vs Autogenerate
Each section offers two modes:
- **Interactive** — Guided questions with suggested options
- **Autogenerate** — AI drafts based on context, user confirms

### Generated Artifacts
- `conductor/product.md`
- `conductor/product-guidelines.md`
- `conductor/tech-stack.md`
- `conductor/workflow.md`
- `conductor/code_styleguides/` (selected language guides)
- `conductor/index.md`
- `conductor/tracks.md`
- `conductor/tracks/<track_id>/` (spec, plan, metadata, index)
