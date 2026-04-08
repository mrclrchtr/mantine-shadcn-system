#!/bin/bash
set -uo pipefail

input=$(cat)
f=$(echo "$input" | jq -r '.tool_input.file_path // .tool_response.filePath')

if [ -z "$f" ] || [ "$f" = "null" ]; then
  exit 0
fi

# Skip files that don't exist (e.g., deleted files)
if [ ! -f "$f" ]; then
  exit 0
fi

# Format + apply safe lint fixes in a single pass; report remaining errors
if ! output=$(pnpm exec biome check --write --colors=off --reporter=github "$f" 2>&1); then
  # "No files were processed" means file is outside biome scope — not an error
  if echo "$output" | grep -q "No files were processed"; then
    exit 0
  fi
  if [ -n "$output" ]; then
    echo "Biome errors in $f:" >&2
    echo "$output" | head -20 >&2
    exit 2
  fi
fi
