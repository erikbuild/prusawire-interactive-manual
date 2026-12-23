#!/usr/bin/env bash
# ABOUTME: Publishes the built site in dist/ as the only commit of the gh-pages branch on origin, which GitHub
# ABOUTME: Pages serves. Builds the commit with a temporary index, so the working tree and the index are left alone.
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"
site=dist
branch=gh-pages

if [ ! -f "$site/index.html" ]; then
  echo "$site/index.html is missing: run \`npm run build\` first" >&2
  exit 1
fi
# uncommitted and untracked files can change what the build makes, and the published site must come from a commit
if [ -n "$(git status --porcelain)" ]; then
  echo 'the working tree has uncommitted changes: commit them, rebuild, then publish' >&2
  exit 1
fi

built_from=$(git rev-parse --short HEAD)
git_dir=$(git rev-parse --absolute-git-dir)
scratch=$(mktemp -d)
trap 'rm -rf "$scratch"' EXIT
export GIT_INDEX_FILE="$scratch/index"

# dist/ is ignored on main, so its files are added by force
(cd "$site" && git --git-dir="$git_dir" --work-tree=. add --all --force .)
# Pages serves the files as they are, without a Jekyll build
git update-index --add --cacheinfo "100644,$(git hash-object -w --stdin </dev/null),.nojekyll"
tree=$(git write-tree)
commit=$(git commit-tree "$tree" -m "chore: publish the site built from $built_from")

git push --force origin "$commit:refs/heads/$branch"
echo "published the site built from $built_from to $branch on origin"
