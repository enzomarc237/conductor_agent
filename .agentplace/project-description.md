# SDD Conductor

An expert advisor agent for **Specification-Driven Development (SDD)** using the Conductor methodology. Helps software teams plan, specify, and manage development work through the "Context → Spec & Plan → Implement" lifecycle.

## Architecture

### Skills (9 total, in `.agent/skills/`)
- **sdd-methodology** (autoload) — Core SDD lifecycle, file structure, Universal File Resolution Protocol
- **conductor-setup** — Project initialization protocol (greenfield/brownfield)
- **conductor-new-track** — Track creation with interactive spec + plan generation
- **conductor-implement** — Task execution following TDD workflow
- **conductor-review** — Code review against guidelines and plan
- **conductor-status** — Project-wide progress overview
- **conductor-revert** — Git-aware revert of tracks/phases/tasks
- **conductor-workflow** — Default workflow template (TDD, quality gates, commits)
- **code-styleguides** — 9 language-specific style guides (JS, TS, Python, Go, C++, C#, Dart, HTML/CSS, General)

Each skill uses progressive disclosure: SKILL.md for overview, references/ for detailed protocols.

### Components (2 custom)
- **TrackPlan** — Visual implementation plan with collapsible phases, task statuses, progress bars, commit SHAs
- **StatusDashboard** — Project dashboard with metrics, current task, next action, blockers, track summaries

### Theme
Developer-tools dark theme with deep blue-gray base, teal-green accents, subtle grid pattern background, and JetBrains Mono for monospace elements.

### Model
Claude Sonnet (default) — good balance for structured planning guidance.

## Key Features
- Complete SDD lifecycle guidance across all 6 Conductor commands
- Interactive plan visualization with collapsible phase/task hierarchy
- Code style guidance for 9 languages based on Google Style Guides
- Rich status dashboards for project tracking
- Progressive skill loading for efficient context management
