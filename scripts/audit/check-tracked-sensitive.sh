#!/usr/bin/env bash
# checks for files tracked by git that must not be in it. the names are listed
# in scripts/lib/sensitive-names.sh, which the pre-commit hook also uses.
set -euo pipefail

# git ls-files lists below the current directory only, so the check starts at
# the top of the repository this script belongs to
cd "$(dirname "$0")/../.."
hits=$(git ls-files -z | bash scripts/lib/sensitive-names.sh)

if [ -n "$hits" ]; then
  echo "FAIL: sensitive files tracked in git:"
  echo "$hits" | sed 's/^/  /'
  echo ""
  echo "fix: git rm --cached <file> && add pattern to .gitignore"
  exit 1
fi

echo "no sensitive files tracked"
