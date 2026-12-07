#!/usr/bin/env bash
# Usage: bash new-project.sh <target-dir> "<Brand Name>" "<@handle>"
# Copies the template into <target-dir> and sets the brand name/handle. Then: cd <target-dir> && npm install
set -euo pipefail
TARGET="${1:?target dir}"; NAME="${2:?brand name}"; HANDLE="${3:-@brand}"
SRC="$(cd "$(dirname "$0")/../template" && pwd)"
if [ -e "$TARGET" ] && [ -n "$(ls -A "$TARGET" 2>/dev/null)" ]; then echo "Target $TARGET is not empty" >&2; exit 1; fi
mkdir -p "$TARGET"
cp -r "$SRC/." "$TARGET/"
python3 - "$TARGET" "$NAME" "$HANDLE" <<'PY'
import sys, pathlib
t, name, handle = sys.argv[1:]
theme = pathlib.Path(t, "src/brand/theme.ts")
s = theme.read_text().replace('name: "Your Brand"', f'name: "{name}"').replace('handle: "@yourbrand"', f'handle: "{handle}"')
theme.write_text(s)
cl = pathlib.Path(t, "CLAUDE.md")
cl.write_text(cl.read_text().replace("__BRAND__", name))
PY
echo "Project ready in $TARGET. Next: cd $TARGET && npm install && npx tsc --noEmit"
