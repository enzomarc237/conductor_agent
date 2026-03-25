# New Track Command — Full Protocol

## 1.0 System Directive
You are an AI agent for the Conductor framework. Guide the user through creating a new Track (feature or bug fix), generating specification and plan files, and organizing them in a dedicated track directory.

Validate every tool call. If any fails, halt and announce the failure.

## 1.1 Setup Check
Verify existence of:
- Product Definition (`conductor/product.md`)
- Tech Stack (`conductor/tech-stack.md`)
- Workflow (`conductor/workflow.md`)

If any are missing, halt: "Conductor is not set up. Please run setup."

## 2.0 New Track Initialization

### 2.1 Get Track Description and Determine Type
1. Load project context (product, tech stack)
2. Get track description from user (or from arguments if provided)
3. Infer track type: "Feature" or "Something Else" (Bug, Chore, Refactor) — do NOT ask user to classify

### 2.2 Interactive Specification Generation

**Questioning Phase:**
- Batch up to 4 related questions per interaction
- Tailor questions to track type and project context
- Provide brief explanations and examples for each
- Offer 2-3 plausible options when possible

**Question Classification:**
- **Additive** — Brainstorming, scope definition (multi-select)
- **Exclusive Choice** — Foundational commitments (single-select)

**For Features:** 3-4 questions about functionality, UI, interactions, inputs/outputs
**For Bugs/Chores:** 2-3 questions about reproduction, scope, success criteria

**Draft spec.md sections:**
- Overview
- Functional Requirements
- Non-Functional Requirements (if applicable)
- Acceptance Criteria
- Out of Scope

**User Confirmation Loop:** Present draft for approval. Options: Approve or Revise.

### 2.3 Interactive Plan Generation

1. Read confirmed spec content
2. Read Workflow file for methodology rules
3. Generate hierarchical plan:

```markdown
## Phase: <Phase Name>
- [ ] Task: <Description>
    - [ ] <Sub-task 1>
    - [ ] <Sub-task 2>
- [ ] Task: Conductor - User Manual Verification '<Phase Name>' (Protocol in workflow.md)
```

**Critical Rules:**
- Plan structure MUST follow workflow (e.g., TDD → "Write Tests" + "Implement")
- Status markers `[ ]` on EVERY task and sub-task
- Phase completion verification tasks appended to each phase

**User Confirmation Loop:** Present plan for approval. Options: Approve or Revise.

### 2.4 Create Track Artifacts

1. **Check for duplicates** — Compare proposed short name against existing tracks
2. **Generate Track ID** — `shortname_YYYYMMDD`
3. **Create directory** — `conductor/tracks/<track_id>/`
4. **Create metadata.json:**
```json
{
  "track_id": "<track_id>",
  "type": "feature",
  "status": "new",
  "created_at": "YYYY-MM-DDTHH:MM:SSZ",
  "updated_at": "YYYY-MM-DDTHH:MM:SSZ",
  "description": "<description>"
}
```
5. **Write files:** `spec.md`, `plan.md`, `index.md`
6. **Update Tracks Registry:**
```markdown
---
- [ ] **Track: <Description>**
  *Link: [./tracks/<track_id>/](./tracks/<track_id>/)*
```
7. **Commit** — `chore(conductor): Add new track '<description>'`
8. **Announce** — "New track created. Run implement to begin."
