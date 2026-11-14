#!/usr/bin/env bash
# check-secret-history.sh
#
# scans committed git history for high-signal secret patterns. this is the
# no-dependency backstop: `gitleaks git` is more thorough, but requires the
# tool to be installed. this script needs only git + grep, so it runs anywhere
# CI or a fresh clone lands.
#
# a match here means a secret was committed at some point, even if a later
# commit removed it - the blob still lives in history and must be rotated and
# purged (git filter-repo), not just deleted in a new commit.
#
# exit 0: no secrets found in history
# exit 1: a secret pattern matched a historical blob
# exit 2: not a git repo / git unavailable
set -euo pipefail

if ! command -v git >/dev/null 2>&1; then
  echo "error: git not on PATH" >&2
  exit 2
fi
# git grep searches below the current directory only, so the scan starts at
# the top of the repository this script belongs to
cd "$(dirname "$0")/../.."
if ! git rev-parse --git-dir >/dev/null 2>&1; then
  echo "error: not inside a git repository" >&2
  exit 2
fi

# high-signal patterns. kept in sync with scripts/pre-commit (source of truth).
# only the low-false-positive ones live here - a history scan that cries wolf
# gets ignored.
PATTERNS='AKIA[0-9A-Z]{16}
ASIA[0-9A-Z]{16}
AIza[0-9A-Za-z_-]{35}
ya29\.[0-9A-Za-z_-]+
ghp_[0-9a-zA-Z]{36}
gh[ousr]_[0-9a-zA-Z]{36}
glpat-[0-9a-zA-Z_-]{20}
npm_[A-Za-z0-9]{36}
xox[baprs]-[0-9A-Za-z-]{10,}
xapp-1-[0-9A-Za-z-]{10,}
sk-ant-api03-[A-Za-z0-9_-]{90,}
sk-proj-[A-Za-z0-9_-]{40,}
sk-[A-Za-z0-9]{48}
sk_live_[0-9a-zA-Z]{24}
rk_live_[0-9a-zA-Z]{24}
hf_[A-Za-z0-9]{34}
hvs\.[A-Za-z0-9_-]{24,}
SG\.[A-Za-z0-9_-]{22}\.[A-Za-z0-9_-]{43}
xkeysib-[a-z0-9]{64}-[a-zA-Z0-9]{16}
-----BEGIN (RSA |EC |DSA |OPENSSH |PGP )?PRIVATE KEY-----'

# build one alternation for a single pass over history.
alt="$(printf '%s' "$PATTERNS" | paste -sd '|' -)"

echo "── scanning full git history for committed secrets ──"

# git grep across every commit reachable from all refs. -a reads binary blobs
# as text, so a secret inside one is found. -l prints <commit>:<file> and never
# the matched content.
# -e binds the pattern explicitly: the alternation currently starts with AKIA,
# but a future pattern starting with a dash must not become grep options.
# revs are piped through xargs, not $(...)-expanded: a large history overflows
# ARG_MAX and the exec failure would read as "no secrets found".
# git grep exits 1 for "no match", so the exit status cannot tell a clean
# history from a failed scan. anything on stderr can: a scan that could not
# read a commit or a file has not shown the history to be clean
SCAN_ERRORS=$(mktemp)
trap 'rm -f "$SCAN_ERRORS"' EXIT
hits="$({ git rev-list --all | LC_ALL=C xargs git grep -a -l -E -e "$alt"; } 2>"$SCAN_ERRORS" || true)"

if [ -s "$SCAN_ERRORS" ]; then
  echo "FAIL: the history scan could not read everything it had to:" >&2
  sed 's/^/  /' "$SCAN_ERRORS" >&2
  exit 1
fi

if [ -n "$hits" ]; then
  echo "FAIL: secret patterns found in git history:" >&2
  printf '%s\n' "$hits" | sed 's/^/  /' | sort -u | head -50 >&2
  cat >&2 <<'EOF'

these blobs live in history even if a newer commit removed them.
fix:
  1. rotate the exposed credential now - assume it is compromised
  2. purge it from history: git filter-repo --replace-text <patterns>
  3. force-push the rewritten history (coordinate with the team first)
EOF
  exit 1
fi

echo "no secrets found in git history"
