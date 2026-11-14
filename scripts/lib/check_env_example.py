#!/usr/bin/env python3
import re
import sys
from pathlib import Path

ROOT = Path(sys.argv[1] if len(sys.argv) > 1 else ".").resolve()
SKIP_DIRS = {".git", ".venv", "node_modules", "dist", "build", ".claude", "scripts", "tests"}
SOURCE_SUFFIXES = {".py", ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".svelte", ".go"}
MANIFESTS = {"pyproject.toml", "package.json", "go.mod", "Cargo.toml"}
PATTERNS = (
    re.compile(r"os\.(?:getenv|environ\.get)\(\s*['\"]([A-Z][A-Z0-9_]*)['\"]"),
    re.compile(r"os\.environ\[\s*['\"]([A-Z][A-Z0-9_]*)['\"]\s*\]"),
    re.compile(r"(?:process\.env|import\.meta\.env)\??\.([A-Z][A-Z0-9_]*)"),
    re.compile(r"(?:process\.env|import\.meta\.env)(?:\?\.)?\[\s*['\"]([A-Z][A-Z0-9_]*)['\"]\s*\]"),
    re.compile(r"os\.(?:Getenv|LookupEnv)\(\s*\"([A-Z][A-Z0-9_]*)\""),
)
COMPOSE_PATTERN = re.compile(r"\$\{([A-Z][A-Z0-9_]*)(?::?[-+?][^}]*)?\}")
SVELTE_STATIC_IMPORT = re.compile(
    r"import\s*\{([^}]+)\}\s*from\s*['\"]\$env/static/(?:private|public)['\"]"
)
SVELTE_DYNAMIC_IMPORT = re.compile(
    r"import\s*\{\s*env\s*\}\s*from\s*['\"]\$env/dynamic/(?:private|public)['\"]"
)
BUILT_INS = {"BASE_URL", "DEV", "MODE", "PROD", "SSR"}
SECRET_PATTERN = re.compile(
    r"AKIA[0-9A-Z]{16}|ASIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{35}|"
    r"ya29\.[0-9A-Za-z_-]+|gh[opusr]_[0-9a-zA-Z]{36}|glpat-[0-9a-zA-Z_-]{20}|"
    r"npm_[A-Za-z0-9]{36}|xox[baprs]-|xapp-1-|sk-ant-api03-[A-Za-z0-9_-]{90,}|"
    r"sk-proj-[A-Za-z0-9_-]{40,}|sk-[A-Za-z0-9]{48}|sk_live_[0-9a-zA-Z]{24}|"
    r"rk_live_[0-9a-zA-Z]{24}|hf_[A-Za-z0-9]{34}|hvs\.[A-Za-z0-9_-]{24,}|"
    r"SG\.[A-Za-z0-9_-]{22}\.[A-Za-z0-9_-]{43}|xkeysib-[a-z0-9]{64}|"
    r"-----BEGIN.*PRIVATE KEY-----"
)


def app_root(path: Path) -> Path:
    current = path.parent
    while current != ROOT:
        if any((current / manifest).is_file() for manifest in MANIFESTS):
            return current
        current = current.parent
    return ROOT


def source_files():
    for path in ROOT.rglob("*"):
        if not path.is_file():
            continue
        relative = path.relative_to(ROOT)
        if any(part in SKIP_DIRS for part in relative.parts[:-1]):
            continue
        if path.suffix in SOURCE_SUFFIXES:
            yield path, PATTERNS
        elif (
            path.name.startswith(("compose", "docker-compose"))
            or path.name.endswith((".compose.yml", ".compose.yaml"))
            or (relative.parts and relative.parts[0] == "docker" and path.suffix in {".yml", ".yaml"})
        ):
            yield path, (COMPOSE_PATTERN,)


def without_comments(path: Path, text: str) -> str:
    if path.suffix == ".py":
        return "\n".join(line.split("#", 1)[0] for line in text.splitlines())
    if path.suffix in {".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".svelte"}:
        text = re.sub(r"/\*.*?\*/", "", text, flags=re.DOTALL)
        return "\n".join(line.split("//", 1)[0] for line in text.splitlines())
    return text


required: dict[Path, dict[str, set[str]]] = {}
for path, patterns in source_files():
    try:
        text = without_comments(path, path.read_text())
    except (OSError, UnicodeDecodeError) as error:
        print(f"FAIL: cannot read {path}: {error}")
        raise SystemExit(1)
    root = app_root(path)
    for pattern in patterns:
        for name in pattern.findall(text):
            if name not in BUILT_INS:
                required.setdefault(root, {}).setdefault(name, set()).add(str(path.relative_to(ROOT)))
    if path.suffix in {".svelte", ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"}:
        for imports in SVELTE_STATIC_IMPORT.findall(text):
            for imported in imports.split(","):
                name = imported.strip().split(" as ", 1)[0].strip()
                if re.fullmatch(r"[A-Z][A-Z0-9_]*", name):
                    required.setdefault(root, {}).setdefault(name, set()).add(str(path.relative_to(ROOT)))
        if SVELTE_DYNAMIC_IMPORT.search(text):
            for name in re.findall(r"\benv\.([A-Z][A-Z0-9_]*)", text):
                required.setdefault(root, {}).setdefault(name, set()).add(str(path.relative_to(ROOT)))

templates = sorted(
    path for path in {*ROOT.rglob(".env.example"), *ROOT.rglob(".env.sample")}
    if not any(part in SKIP_DIRS for part in path.relative_to(ROOT).parts[:-1])
)
for template in templates:
    for line_number, raw_line in enumerate(template.read_text().splitlines(), 1):
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        value = line.split("=", 1)[1]
        if SECRET_PATTERN.search(value):
            print(f"FAIL: real-looking secret in {template.relative_to(ROOT)}:{line_number}")
            raise SystemExit(1)

if not required and not templates:
    print("no runtime environment variables found (ok)")
    raise SystemExit(0)

failures = 0
for root, variables in sorted(required.items(), key=lambda item: str(item[0])):
    local_templates = [path for path in (root / ".env.example", root / ".env.sample") if path.is_file()]
    if not local_templates:
        print(f"FAIL: {root.relative_to(ROOT) or Path('.')} reads environment variables but has no .env.example")
        for name, paths in sorted(variables.items()):
            print(f"  {name}: {', '.join(sorted(paths))}")
        failures += 1
        continue
    documented: set[str] = set()
    for template in local_templates:
        for raw_line in template.read_text().splitlines():
            line = raw_line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key = line.split("=", 1)[0].strip()
            if key.startswith("export "):
                key = key[7:].strip()
            documented.add(key)
    for name in sorted(set(variables) - documented):
        print(f"FAIL: {root.relative_to(ROOT) or Path('.')}/.env.example is missing {name}")
        print(f"  read by: {', '.join(sorted(variables[name]))}")
        failures += 1

if failures:
    raise SystemExit(1)
print("environment variable coverage clean")
