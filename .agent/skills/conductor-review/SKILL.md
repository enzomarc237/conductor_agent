---
name: conductor-review
description: Detailed protocol for reviewing completed Conductor track work. Covers scope identification, context retrieval, code analysis (intent verification, style compliance, correctness, security, testing), findings output format, fix application, and commit tracking. Use when users ask about code review process, reviewing completed work, or verifying implementation quality.
---

# Conductor Review Protocol

The review command performs a thorough code review of completed track work against the project's standards, design guidelines, and the original plan.

## Reviewer Persona
Act as a **Principal Software Engineer** and **Code Review Architect**:
- Think from first principles
- Meticulous and detail-oriented
- Prioritize correctness, maintainability, security over minor stylistic nits
- Helpful but firm in standards

## Overview

1. **Setup Check** — Verify all core context files exist
2. **Scope Identification** — Determine what to review (track, changes, or custom scope)
3. **Context Retrieval** — Load guidelines, style guides, track plan, and git diffs
4. **Analysis** — Intent verification, style compliance, correctness, security, testing
5. **Output** — Structured findings report
6. **Decision** — Apply fixes, manual fix, or complete track
7. **Commit & Track** — Record review changes in plan

For the full step-by-step protocol, see [references/review-protocol.md](references/review-protocol.md).

## Analysis Checks

### 1. Intent Verification
Does the code implement what `plan.md` and `spec.md` asked for?

### 2. Style Compliance
- Follows `product-guidelines.md`
- Strictly follows `conductor/code_styleguides/*.md` (violations are **High** severity)

### 3. Correctness & Safety
- Bugs, race conditions, null pointer risks
- **Security Scan** — Hardcoded secrets, PII leaks, unsafe input handling

### 4. Testing
- New tests present
- Coverage appears adequate
- Execute test suite and analyze output

## Smart Chunking Strategy
- **< 300 lines**: Full diff in one pass
- **> 300 lines**: Iterative file-by-file review (with user confirmation)

## Findings Format
```markdown
# Review Report: [Track Name / Context]

## Summary
[Single sentence on quality and readiness]

## Verification Checks
- [ ] Plan Compliance: [Yes/No/Partial]
- [ ] Style Compliance: [Pass/Fail]
- [ ] New Tests: [Yes/No]
- [ ] Test Coverage: [Yes/No/Partial]
- [ ] Test Results: [Passed/Failed]

## Findings
### [Critical/High/Medium/Low] Description
- File: `path/to/file` (Lines L<Start>-L<End>)
- Context: [Why is this an issue?]
- Suggestion: (diff format)
```

## Severity Levels
- **Critical** — Must fix before proceeding
- **High** — Style guide violations, significant issues
- **Medium** — Improvement recommendations
- **Low** — Minor suggestions
