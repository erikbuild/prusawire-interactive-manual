#!/usr/bin/env bash
# checks that package.json pins exact versions, that package-lock.json matches
# it and carries integrity hashes, and that .npmrc holds the install policy of
# npmrc.template.
set -euo pipefail

ROOT=$(cd "$(dirname "$0")/../.." && pwd)
python3 "$ROOT/scripts/lib/check_npm_pins.py" "$ROOT"
