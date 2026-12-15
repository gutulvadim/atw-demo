---
name: ticket
description: Take a GitHub issue from URL to a draft pull request with passing checks and a QA handoff comment. Use when the user runs /ticket <issue url> or asks to "do", "implement" or "pick up" a GitHub issue.
---

# Ticket: issue → draft PR → QA handoff

Input: a GitHub issue URL (`https://github.com/<owner>/<repo>/issues/<n>`).
Read the **Project settings** and **Never** sections of `CLAUDE.md` first. They override anything below.

## 1. Understand the issue

```bash
gh issue view <url> --comments
```

- Read the description, every comment and any linked PRs or issues.
- Write down, in 2-5 bullets, what "done" means for this issue.
- If the acceptance criteria are missing or contradictory, post **one** short comment on the issue with your specific questions (`gh issue comment <url> --body ...`), tell the user, and stop.

## 2. Branch

```bash
git fetch origin
git switch -c <n>-<short-slug> origin/<base branch>
```

`<short-slug>`: 2-5 lowercase words from the issue title, joined by hyphens.
If the branch already exists, ask the user whether to continue it or start over.

## 3. Implement

- Find the relevant code before editing. Prefer existing patterns and helpers.
- Make the smallest change that satisfies the "done" bullets.
- Add or update tests that would fail without your change.

## 4. Run the checks

Run every command listed under **Checks** in `CLAUDE.md`, in order.

- If one fails, fix the cause and run **all** checks again.
- Do not disable, skip or delete a test or lint rule to get green. If a failure is unrelated to your change, stop and report it.

## 5. Commit and open a draft PR

```bash
git add -A
git commit -m "<imperative summary> (#<n>)"
git push -u origin HEAD
gh pr create --draft --fill-first --body "$(cat <<'EOF'
## What
<one or two sentences>

## Why
Implements: <issue url>

## How to test
1. <step>
2. <step>
EOF
)"
```

## 6. Wait for CI

```bash
gh pr checks --watch
```

If a check fails, read its log (`gh run view <run-id> --log-failed`), fix the cause, re-run step 4, commit and push. Repeat until green.

## 7. QA handoff

Post a comment on the **issue** (not the PR):

```bash
gh issue comment <url> --body "$(cat <<'EOF'
<QA mention from CLAUDE.md> Ready for testing: <test link>

**What changed:** <one sentence>

**Test steps**
1. <step>
2. <step>
EOF
)"
```

## 8. Report back

Tell the user, in a few lines: the PR link, what changed, which checks ran, and anything you were unsure about.
Do not merge, close the issue or mark the PR ready for review.
