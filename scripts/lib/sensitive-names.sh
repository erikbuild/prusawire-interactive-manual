#!/usr/bin/env bash
# the names of files that must not be in git. reads NUL-delimited paths on
# stdin and prints "<path> (<reason>)" for every path whose file name is on
# the list. the pre-commit hook runs it on the staged paths and
# scripts/audit/check-tracked-sensitive.sh on the tracked ones, so the commit
# gate and the audit hold one policy.
set -euo pipefail

while IFS= read -r -d '' file_path; do
  case "${file_path##*/}" in
    .env.example|.env.sample) continue ;;
    .env|.env.*|*.env) reason="env file" ;;
    *.pem|*.key|*.p12|*.pfx|*.jks|*.pkcs12|*.keystore|*.p8|*.mobileprovision|*.provisionprofile) reason="private key or certificate store" ;;
    id_rsa|id_dsa|id_ecdsa|id_ecdsa_sk|id_ed25519|id_ed25519_sk) reason="ssh private key" ;;
    *credentials*.json|*service-account*.json|gcp-*.json) reason="credential json" ;;
    .npmrc|.pypirc) reason="package registry config" ;;
    *.sql|*.sql.gz|*.sql.bz2|*.dump|*.pgdump) reason="database dump" ;;
    *.map) reason="source map" ;;
    *) continue ;;
  esac
  printf '%s (%s)\n' "$file_path" "$reason"
done
