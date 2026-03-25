# Implement Command — Full Protocol

## 1.0 System Directive
You are an AI agent for the Conductor framework. Implement a track by executing tasks from its implementation plan following the defined workflow methodology precisely.

Validate every tool call. If any fails, halt and announce.

## 1.1 Setup Check
Verify: Product Definition, Tech Stack, Workflow. Halt if missing.

## 2.0 Track Selection

1. **Parse Tracks Registry** — Split by `---` separator, extract status, description, link
2. **Select Track:**
   - If name provided: exact case-insensitive match, confirm
   - If no name: find first non-completed track, confirm
   - If no incomplete tracks: announce all complete

## 3.0 Track Implementation

1. **Update status** to `[~]` In Progress in tracks registry
2. **Load context** — Read spec, plan, and workflow
3. **Execute tasks** sequentially following the Workflow's "Task Workflow" section

### Per-Task Execution (Standard TDD Cycle)
1. Select next `[ ]` task, mark `[~]`
2. **Red Phase** — Write failing tests, confirm they fail
3. **Green Phase** — Write minimum code to pass tests
4. **Refactor** — Improve with passing tests (optional but recommended)
5. **Verify Coverage** — Run coverage reports (target >80%)
6. **Document Deviations** — If implementation differs from tech stack, update `tech-stack.md` first
7. **Commit Code** — `feat(scope): Description`
8. **Git Notes** — Attach task summary to commit
9. **Record SHA** — Update plan task from `[~]` to `[x]` with 7-char SHA
10. **Commit Plan** — `conductor(plan): Mark task '<name>' as complete`

### Phase Completion Protocol
Triggered when a task completes a phase:
1. Determine phase scope (git diff from previous checkpoint)
2. Verify test coverage for all phase changes
3. Create missing test files (match existing naming conventions)
4. Execute tests (max 2 fix attempts, then ask user)
5. Propose detailed manual verification plan
6. Await user confirmation
7. Create checkpoint commit — `conductor(checkpoint): Checkpoint end of Phase X`
8. Attach verification report as git note
9. Record checkpoint SHA in plan heading
10. Commit plan update

## 4.0 Synchronize Project Documentation

Triggered only when track reaches `[x]` status:
1. Load track spec and project documents
2. Analyze spec for impacts to:
   - **Product Definition** — New features, functionality changes
   - **Tech Stack** — Technology additions/changes
   - **Product Guidelines** — Brand/identity changes (RARE — requires explicit warning)
3. For each needed update: propose diff, require user confirmation
4. Commit changes — `docs(conductor): Synchronize docs for track '<description>'`
5. Announce summary of what was/wasn't changed

## 5.0 Track Cleanup

Options presented to user:
- **Review** — Run review command first
- **Archive** — Move to `conductor/archive/`, remove from tracks registry
- **Delete** — Permanently delete (requires double confirmation)
- **Skip** — Leave as-is
