#!/bin/bash
set -uo pipefail

input=$(cat)
command=$(echo "$input" | jq -r '.tool_input.command // ""')

if [ -z "$command" ]; then
  exit 0
fi

if echo "$command" | grep -qE '(curl|wget|fetch)\s+.*(github\.(com|io)|githubusercontent\.com)'; then
  cat >&2 <<'MSG'
Use `gh` CLI instead of curl/wget/fetch for GitHub.
The `gh` CLI handles authentication, pagination, and API versioning automatically.
Examples:
  - gh api repos/owner/repo/contents/path
  - gh release download
  - gh pr view 123
  - gh api /repos/owner/repo/issues
MSG
  exit 2
fi
