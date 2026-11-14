# ── setup ──────────────────────────────────────────────────────
# install-hooks installs the commit-time gates without replacing unknown hooks.

.PHONY: install-hooks preflight test

install-hooks:
	@for h in pre-commit commit-msg; do \
		bash scripts/install-hook.sh "$$h" || exit 1; \
	done

# ── checks ─────────────────────────────────────────────────────
# audit scripts are discovered by glob: a new scripts/audit/check-*.sh
# needs no registration here.

preflight:
	@fail=0; \
	for s in scripts/audit/check-*.sh; do \
		echo "── $$s"; \
		bash "$$s" || fail=1; \
	done; \
	exit $$fail

# ── tests ──────────────────────────────────────────────────────
# discovered by glob: a new tests/test-*.sh needs no registration here.

test:
	@fail=0; \
	for t in tests/test-*.sh; do \
		echo "── $$t"; \
		bash "$$t" || fail=1; \
	done; \
	exit $$fail
