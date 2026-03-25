# Project Workflow

## Guiding Principles

1. **The Plan is the Source of Truth:** All work must be tracked in `plan.md`
2. **The Tech Stack is Deliberate:** Changes to the tech stack must be documented in `tech-stack.md` *before* implementation
3. **Test-Driven Development:** Write unit tests before implementing functionality
4. **High Code Coverage:** Aim for >80% code coverage for all modules
5. **User Experience First:** Every decision should prioritize user experience
6. **Non-Interactive & CI-Aware:** Prefer non-interactive commands. Use `CI=true` for watch-mode tools

## Task Workflow

### Standard Task Workflow

1. **Select Task:** Choose next available task from `plan.md`
2. **Mark In Progress:** Change `[ ]` to `[~]`
3. **Write Failing Tests (Red Phase):** Create tests defining expected behavior. Confirm they fail.
4. **Implement to Pass Tests (Green Phase):** Write minimum code to pass. Confirm all pass.
5. **Refactor (Optional):** Improve clarity and performance without changing behavior.
6. **Verify Coverage:** Target >80% for new code.
7. **Document Deviations:** If implementation differs from tech stack, STOP, update `tech-stack.md` first.
8. **Commit Code:** Stage changes, propose commit message (e.g., `feat(ui): Create calculator structure`).
9. **Attach Task Summary with Git Notes:** Draft summary, attach to commit with `git notes add`.
10. **Record Task Commit SHA:** Update plan task from `[~]` to `[x]` with 7-char SHA.
11. **Commit Plan Update:** `conductor(plan): Mark task '<name>' as complete`

### Phase Completion Verification and Checkpointing Protocol

Triggered after a task concludes a phase:

1. **Announce protocol start**
2. **Ensure test coverage** — Determine phase scope via git diff, verify/create test files
3. **Execute automated tests** — Announce command, run tests, debug (max 2 attempts)
4. **Propose manual verification plan** — Step-by-step with commands and expected outcomes
5. **Await user confirmation**
6. **Create checkpoint commit** — `conductor(checkpoint): Checkpoint end of Phase X`
7. **Attach verification report** as git note
8. **Record checkpoint SHA** in plan heading
9. **Commit plan update** — `conductor(plan): Mark phase '<name>' as complete`

### Quality Gates

Before marking any task complete:
- [ ] All tests pass
- [ ] Code coverage >80%
- [ ] Follows code style guides
- [ ] Public functions documented
- [ ] Type safety enforced
- [ ] No linting errors
- [ ] Mobile works (if applicable)
- [ ] Documentation updated
- [ ] No security vulnerabilities

## Commit Guidelines

Format: `<type>(<scope>): <description>`

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

## Definition of Done

1. Code implemented to specification
2. Unit tests written and passing
3. Code coverage meets requirements
4. Documentation complete
5. All linting/analysis passes
6. Works on mobile (if applicable)
7. Notes added to `plan.md`
8. Changes committed with proper message
9. Git note attached to commit

## Testing Requirements

- Every module has corresponding tests
- Mock external dependencies
- Test success and failure cases
- Integration tests for complete user flows
- Verify database transactions, auth, form submissions

## Emergency Procedures

### Critical Bug
1. Hotfix branch → failing test → minimal fix → deploy → document

### Security Breach
1. Rotate secrets → review logs → patch → notify → document
