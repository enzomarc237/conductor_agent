---
name: sdd-methodology
description: Core Specification-Driven Development (SDD) methodology and Conductor framework overview. Use when users ask about the SDD approach, Conductor philosophy, project lifecycle, file structure, commands overview, or how to get started with spec-driven development.
metadata:
  autoload: true
---

# Specification-Driven Development with Conductor

**"Measure twice, code once."**

Conductor is a framework for **Context-Driven Development**. It transforms your development workflow into a proactive, spec-driven lifecycle that follows a strict protocol: **Context → Spec & Plan → Implement**.

The philosophy is simple: **control your code**. By treating context as a managed artifact alongside your code, your repository becomes a single source of truth that drives every interaction with deep, persistent project awareness.

## Core Lifecycle

### 1. Setup (Run Once)
Define project context that drives all subsequent work:
- **Product Definition** — Users, goals, high-level features
- **Product Guidelines** — Prose style, brand messaging, visual identity
- **Tech Stack** — Language, database, frameworks
- **Workflow** — TDD, commit strategy, quality gates
- **Code Style Guides** — Language-specific conventions

### 2. New Track (Per Feature/Bug)
A **track** is a high-level unit of work. For each, generate:
- **Specification** (`spec.md`) — What are we building and why?
- **Implementation Plan** (`plan.md`) — Phased, actionable task list

### 3. Implement
Execute plan tasks following the defined workflow (TDD cycle, quality gates, commits).

### 4. Review, Status & Revert
- **Review** — Verify work against guidelines and plan
- **Status** — Track progress across all tracks
- **Revert** — Git-aware undo of logical work units

## File Structure

```
conductor/
  index.md              # Project context index
  product.md            # Product definition
  product-guidelines.md # Brand/UX guidelines
  tech-stack.md         # Technology choices
  workflow.md           # Development workflow (TDD, commits, quality)
  code_styleguides/     # Language-specific style guides
  tracks.md             # Tracks registry (all features/bugs)
  tracks/
    <track_id>/
      index.md          # Track context index
      spec.md           # Track specification
      plan.md           # Implementation plan
      metadata.json     # Track metadata (type, status, dates)
```

## Universal File Resolution Protocol

To locate any file in the Conductor structure:
1. **Identify Index** — `conductor/index.md` (project) or `conductor/tracks/<track_id>/index.md` (track)
2. **Check Index** — Find link with matching label
3. **Resolve Path** — Relative to the directory containing the index
4. **Fallback** — Use standard default paths if index is missing
5. **Verify** — Confirm file exists on disk

## Commands Reference

| Command | Purpose |
|---------|---------|
| `setup` | Scaffolds project and configures Conductor environment (run once) |
| `newTrack` | Creates a new feature/bug track with spec and plan |
| `implement` | Executes tasks from the active track's plan |
| `review` | Reviews completed work against guidelines and plan |
| `status` | Displays progress overview of all tracks |
| `revert` | Git-aware revert of tracks, phases, or tasks |

For detailed command protocols, load the corresponding skill (e.g., `conductor-setup`, `conductor-new-track`).
