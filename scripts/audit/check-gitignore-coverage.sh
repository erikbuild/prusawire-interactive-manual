#!/usr/bin/env bash
# verifies .gitignore keeps secrets, local state and build output out of git.
# every pattern below must be a line of .gitignore.
set -euo pipefail

if [ ! -f .gitignore ]; then
  echo "FAIL: no .gitignore file"
  exit 1
fi

REQUIRED=(
  # secrets and env
  ".env"
  ".env.*"
  "*.pem"
  "*.key"
  "*.p12"
  "*.pfx"
  "*.jks"
  "*.p8"
  "*.mobileprovision"
  "credentials.json"
  "service-account*.json"
  "*-credentials.json"
  ".npmrc"
  # data dumps
  "*.sql"
  "*.dump"
  "*.pgdump"
  # dependencies and build output
  "node_modules/"
  ".npm/"
  "dist/"
  "build/"
  ".venv/"
  # the CAD export and the manual
  "source/"
  # the agent configuration
  ".claude/"
)

missing=0
for pat in "${REQUIRED[@]}"; do
  # -e so a pattern is never read as a grep option
  if ! grep -qFx -e "$pat" .gitignore; then
    echo "FAIL: .gitignore missing pattern: $pat"
    missing=$((missing + 1))
  fi
done

if [ "$missing" -gt 0 ]; then
  echo ""
  echo "$missing patterns missing. fix: append them to .gitignore"
  exit 1
fi

echo "all required patterns present"
