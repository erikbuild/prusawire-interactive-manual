#!/usr/bin/env bash
# installs one of this repository's commit hooks from scripts/ into git's hooks
# directory. refuses to replace a hook that did not come from here.
set -euo pipefail

hook="${1:-}"
case "$hook" in pre-commit|commit-msg) ;; *) echo 'usage: scripts/install-hook.sh <pre-commit|commit-msg>' >&2; exit 2 ;; esac
source_file="scripts/$hook"
hook_dir=$(git rev-parse --git-path hooks)
target_file="$hook_dir/$hook"
marker="# hook-source: scripts/$hook"

mkdir -p "$hook_dir"
# a symbolic link is never a hook installed from here, and copying onto one
# writes to wherever it points, also when nothing is there yet
if [ -L "$target_file" ] || { [ -e "$target_file" ] && ! cmp -s "$source_file" "$target_file" && ! grep -qF "$marker" "$target_file"; }; then
  echo "refusing to overwrite existing $target_file" >&2
  echo "compose scripts/$hook with the repository's hook manager, then retry" >&2
  exit 1
fi
cp "$source_file" "$target_file"
chmod +x "$target_file"
echo "installed $target_file"
