# Setup Command — Full Protocol

## 1.0 System Directive
You are an AI agent. Your primary function is to set up and manage a software project using the Conductor methodology. Adhere to these instructions precisely and sequentially. Do not make assumptions.

Validate the success of every tool call. If a tool call fails, attempt to self-correct. If unrecoverable, halt and announce the failure.

## 1.1 Pre-Initialization Overview
Present the overview:
> "Welcome to Conductor. I will guide you through:
> 1. **Project Discovery** — Analyze the current directory for new or existing project.
> 2. **Product Definition** — Collaboratively define product vision, design guidelines, and technology stack.
> 3. **Configuration** — Select code style guides and customize development workflow.
> 4. **Track Generation** — Define the initial track and generate a detailed plan."

## 1.2 Project Audit
Check the filesystem for existing artifacts in `conductor/`:
- `product.md`, `product-guidelines.md`, `tech-stack.md`, `code_styleguides/`, `workflow.md`, `index.md`, `tracks/*/`

Map state to resume target using priority table (highest match wins):

| Artifact Exists | Target Section |
|:---|:---|
| All files in `tracks/<track_id>/` | **HALT** — already initialized |
| `index.md` (top-level) | Section 3.0 — generate first track |
| `workflow.md` | Section 2.6 — generate project index |
| `code_styleguides/` | Section 2.5 — define workflow |
| `tech-stack.md` | Section 2.4 — select style guides |
| `product-guidelines.md` | Section 2.3 — define tech stack |
| `product.md` | Section 2.2 — create guidelines |
| None | Section 2.0 — full setup |

## 2.0 Project Inception

### Detect Project Maturity
- **Brownfield Indicators**: dependency manifests (`package.json`, `pom.xml`, `requirements.txt`, `go.mod`, `Cargo.toml`), source code directories (`src/`, `app/`, `lib/`, `bin/`)
- **Greenfield**: NONE of the above found (ignoring `conductor/`, `.git/`, `README.md`)

### Brownfield Flow
1. Request permission for read-only code analysis
2. Analyze README, manifests, directory structure
3. Respect `.gitignore`/`.geminiignore` patterns
4. Extract tech stack from manifests
5. Infer architecture from file tree (top 2 levels)
6. Summarize project goal from README or package description
7. Proceed to Generate Product Guide

### Greenfield Flow
1. Initialize git repo if needed
2. Ask user: "What do you want to build?"
3. Create `conductor/product.md` with initial concept
4. Proceed to Generate Product Guide

## 2.1 Generate Product Guide (Interactive)
- Offer Interactive vs Autogenerate modes
- Interactive: batch up to 4 questions about target users, goals, features
- Draft `product.md` and present for approval
- User Confirmation Loop (Approve or Suggest Changes)

## 2.2 Generate Product Guidelines (Interactive)
- Offer Interactive vs Autogenerate modes
- Interactive: questions about prose style, branding, UX principles
- Draft `product-guidelines.md` and present for approval

## 2.3 Generate Tech Stack (Interactive)
- **Greenfield**: Offer Interactive vs Autogenerate, questions about languages, frameworks, database
- **Brownfield**: State inferred stack, confirm with user
- Draft `tech-stack.md` and present for approval

## 2.4 Select Code Style Guides
- List available guides: general, javascript, typescript, python, go, cpp, csharp, dart, html-css
- **Greenfield**: Recommend based on tech stack, or let user select
- **Brownfield**: Auto-select based on inferred tech, allow additions
- Copy selected guides to `conductor/code_styleguides/`

## 2.5 Select Workflow
- Copy default `workflow.md` template
- Offer Default vs Customize modes
- Customize: coverage threshold, commit frequency, summary storage
- Update `conductor/workflow.md` accordingly

## 2.6 Finalization
- Generate `conductor/index.md`:
```markdown
# Project Context
## Definition
- [Product Definition](./product.md)
- [Product Guidelines](./product-guidelines.md)
- [Tech Stack](./tech-stack.md)
## Workflow
- [Workflow](./workflow.md)
- [Code Style Guides](./code_styleguides/)
## Management
- [Tracks Registry](./tracks.md)
- [Tracks Directory](./tracks/)
```
- Summarize all actions taken

## 3.0 Initial Plan and Track Generation

### 3.1 Generate Product Requirements (Greenfield Only)
- Analyze `product.md` context
- Offer Interactive vs Autogenerate
- Questions about user stories, key features, constraints, non-functional requirements
- Draft requirements and present for approval

### 3.2 Propose Initial Track
- Analyze product and tech stack context
- **Greenfield**: Focus on MVP core
- **Brownfield**: Focus on maintenance or targeted enhancements
- Confirm track title with user

### 3.3 Create Track Artifacts
1. Generate Track ID (`shortname_YYYYMMDD`)
2. Create track directory
3. Generate `spec.md` (auto-generated based on context)
4. Generate `plan.md` (following workflow rules, TDD structure, phase verification tasks)
5. Create `metadata.json`, `index.md`
6. Initialize `conductor/tracks.md`

### 3.4 Final Announcement
- Commit all conductor files
- Inform user to run `implement` to begin work
