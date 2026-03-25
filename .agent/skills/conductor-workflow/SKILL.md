---
name: conductor-workflow
description: Default Conductor workflow template with TDD cycle, quality gates, commit guidelines, testing requirements, phase completion protocol, and definition of done. Use when users ask about development workflow, TDD process, commit practices, quality gates, or need the workflow template.
---

# Conductor Workflow Template

This is the default workflow template used by Conductor projects. It defines the complete development methodology including TDD cycle, quality gates, commit conventions, and verification protocols.

## Task Workflow (TDD Cycle)

Every task follows this lifecycle:
1. **Select Task** — Next available from `plan.md`
2. **Mark In Progress** — `[ ]` → `[~]`
3. **Red Phase** — Write failing tests defining expected behavior
4. **Green Phase** — Write minimum code to pass tests
5. **Refactor** — Improve with safety of passing tests
6. **Verify Coverage** — Target >80% for new code
7. **Document Deviations** — Update `tech-stack.md` if implementation differs
8. **Commit Code** — Stage and commit with conventional message
9. **Git Notes** — Attach task summary to commit
10. **Record SHA** — Update plan task to `[x]` with 7-char commit hash
11. **Commit Plan** — `conductor(plan): Mark task '<name>' as complete`

## Quality Gates

Before marking any task complete:
- All tests pass
- Code coverage meets requirements (>80%)
- Code follows project style guides
- Public functions documented
- Type safety enforced
- No linting/static analysis errors
- Documentation updated if needed
- No security vulnerabilities introduced

## Commit Guidelines

Format: `<type>(<scope>): <description>`

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

For the complete workflow template with all sections (testing requirements, deployment workflow, emergency procedures), see [assets/workflow-template.md](assets/workflow-template.md).
