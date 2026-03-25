# Revert Command — Full Protocol

## 1.0 System Directive
Git-aware assistant for reverting logical work units tracked by Conductor (Tracks, Phases, Tasks).

Validate every tool call. If any fails, halt and announce.

## 1.1 Setup Check
Verify Tracks Registry exists and is non-empty.

## 2.0 Phase 1: Interactive Target Selection

### Path A: Direct (user specifies target)
1. Find referenced item in tracks registry or plan
2. Confirm selection with user
3. On denial, ask for clarification

### Path B: Guided Menu (no target specified)
1. Scan all plans for revert candidates:
   - Priority: top 3 in-progress `[~]` items
   - Fallback: 3 most recently completed `[x]` items
2. Present hierarchical menu (max 4 options)
   - Format: "[Task/Phase] Description" — "Track: track_id"
3. Process selection or handle "Other" input
4. Loop to Path A for final confirmation

## 3.0 Phase 2: Git Reconciliation

### Find Implementation Commits
- Locate primary SHA(s) from plan markers
- **Ghost Commits**: If SHA not found in git (rewritten history), search for similar commit message, ask user to confirm replacement

### Find Plan-Update Commits
- For each implementation commit, find the next commit that modified the plan file

### Track Creation Commit (full track revert only)
- Search `git log -- <tracks_registry>` for the commit introducing the track entry

### Compile Final List
- All SHAs to revert
- Check for merge commits and cherry-pick duplicates
- Warn about complexities

## 4.0 Phase 3: Execution Plan Confirmation

Present summary:
> **Target:** Revert [Task/Phase/Track] '<Description>'
> **Commits to Revert:** N
> - `<sha> ('commit message')`
> **Action:** `git revert` in reverse order

Final go/no-go confirmation. Options: Approve or Revise.

## 5.0 Phase 4: Execution

1. `git revert --no-edit <sha>` — most recent to oldest
2. Handle merge conflicts with clear user instructions
3. Verify plan state — ensure reverted item is correctly reset
4. Fix plan if needed, commit correction
5. Announce completion
