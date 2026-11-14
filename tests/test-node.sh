#!/usr/bin/env bash
# ABOUTME: Runs the node test suite (catalog, built model, browser walk) for `make test`.
# ABOUTME: Needs a finished `npm run build`, because two of the suites check the built site.
set -euo pipefail

cd "$(dirname "$0")/.."
npm test
