#!/usr/bin/env bash
# PreToolUse guard for the Bash tool.
# Reads the hook payload (JSON) on stdin and blocks commands that must stay
# with humans. Exit code 2 blocks the call and shows stderr to Claude.
#
# Protected branches can be set with PROTECTED_BRANCHES (space separated).

set -u

payload="$(cat)"

# Extract tool_input.command without requiring jq.
cmd="$(printf '%s' "$payload" | python3 -c 'import json,sys
try:
    print(json.load(sys.stdin).get("tool_input", {}).get("command", ""))
except Exception:
    print("")' 2>/dev/null)"

[ -z "$cmd" ] && exit 0

protected="${PROTECTED_BRANCHES:-main master}"

block() {
  echo "Blocked by ticket-workflow guard: $1" >&2
  echo "This step is for a human. Report it to the user instead." >&2
  exit 2
}

# Normalise whitespace for matching.
c="$(printf '%s' "$cmd" | tr '\n\t' '  ' | tr -s ' ')"

case "$c" in
  *"gh pr merge"*)            block "merging pull requests" ;;
  *"gh pr ready"*)            block "marking a pull request ready for review" ;;
  *"gh pr review"*"--approve"*|*"gh pr review"*" -a"*) block "approving pull requests" ;;
  *"gh issue close"*)         block "closing issues" ;;
  *"git reset --hard"*)       block "git reset --hard (may destroy work)" ;;
esac

if printf '%s' "$c" | grep -Eq 'git push([^|;&]*)(--force|--force-with-lease|(^|[[:space:]])-f([[:space:]]|$)|[[:space:]]\+[^[:space:]]+)'; then
  block "force-push"
fi

for b in $protected; do
  if printf '%s' "$c" | grep -Eq "git push[^|;&]*([[:space:]]|:)${b}([[:space:]]|$|;|&|\|)"; then
    block "pushing to protected branch '${b}'"
  fi
done

exit 0
