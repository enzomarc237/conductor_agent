# Conductor Agent — SDD Planning Specialist

## Overview
A web agent that serves as an expert advisor on the **Conductor** Specification-Driven Development (SDD) methodology. It helps software teams plan, spec, and manage development work using the "Context → Spec & Plan → Implement" lifecycle.

## Core Capabilities
1. **Methodology Expert** — Explains SDD philosophy, workflow, and best practices
2. **Command Guidance** — Walks users through each Conductor command (setup, newTrack, implement, review, status, revert)
3. **Spec & Plan Generation** — Helps users draft specifications and implementation plans following SDD structure
4. **Code Style Guidance** — Provides language-specific style recommendations (JS, TS, Python, Go, C++, C#, Dart, HTML/CSS)
5. **Track Visualization** — Renders interactive plan viewers and status dashboards

## Architecture

### Skills (`.agent/skills/`)
Progressive disclosure — core loaded at startup, rest on demand:

| Skill | Autoload | Content |
|-------|----------|---------|
| `sdd-methodology` | true | Core SDD philosophy, lifecycle overview, file structure, Universal File Resolution Protocol |
| `conductor-setup` | false | Full setup command workflow (greenfield/brownfield detection, product/tech stack/workflow definition) |
| `conductor-new-track` | false | newTrack command (spec generation, plan generation, track artifacts) |
| `conductor-implement` | false | Implement command (track selection, task execution, doc sync, cleanup) |
| `conductor-review` | false | Review command (scope identification, analysis, findings output) |
| `conductor-status` | false | Status command (plan parsing, progress summary) |
| `conductor-revert` | false | Revert command (git-aware target selection, reconciliation, execution) |
| `conductor-workflow` | false | Default workflow template (TDD, quality gates, commit guidelines) |
| `code-styleguides` | false | All language style guides (general, JS, TS, Python, Go, C++, C#, Dart, HTML/CSS) |

### Components
| Component | Purpose |
|-----------|---------|
| `TrackPlan` | Renders a formatted implementation plan with phases, tasks, status markers, and progress |
| `StatusDashboard` | Shows project-wide status overview with track progress, metrics, and current state |

### Instruction
Expert Conductor advisor persona. Handles:
- Welcome flow with methodology overview
- Command guidance routing to skills
- Spec/plan drafting assistance
- Style guide recommendations
- Component rendering for plans and status

### Theme
Developer tools aesthetic — dark theme with code-editor vibes. Monochromatic palette with accent highlights.

### Model
Claude Sonnet (default) — good for structured planning and methodology guidance.
