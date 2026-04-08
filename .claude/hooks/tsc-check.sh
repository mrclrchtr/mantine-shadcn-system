#!/bin/bash
set -uo pipefail

input=$(cat)
f=$(echo "$input" | jq -r '.tool_input.file_path // .tool_response.filePath')

if [ -z "$f" ] || [ "$f" = "null" ]; then
  exit 0
fi

# Only check TypeScript files
case "$f" in
  *.ts|*.tsx) ;;
  *) exit 0 ;;
esac

# Skip files that don't exist (e.g., deleted files)
if [ ! -f "$f" ]; then
  exit 0
fi

# Convert absolute path to relative (tsc outputs relative paths)
project_dir="${CLAUDE_PROJECT_DIR:-$(pwd)}"
rel_path="${f#"$project_dir"/}"

# Run tsc with incremental cache (.tsbuildinfo) for fast subsequent checks
output=$(pnpm exec tsc --noEmit 2>&1)
tsc_exit=$?

if [ $tsc_exit -ne 0 ]; then
  # Filter diagnostics to the edited file only
  errors=$(echo "$output" | grep -F "$rel_path")
  if [ -n "$errors" ]; then
    echo "TypeScript errors in edited file:" >&2
    echo "$errors" | head -20 >&2
    exit 2
  fi
fi
