#!/usr/bin/env bash
# ABOUTME: Publishes the built site in dist/ into one folder of the site repository's gh-pages branch, which GitHub
# ABOUTME: Pages serves, as that branch's only commit. Other folders stay, and the root is site/ of its main.
set -euo pipefail

usage() {
  echo 'usage: scripts/publish-pages.sh <site repository> <folder>' >&2
  exit 2
}
[ $# -eq 2 ] || usage
site_repo=$1
folder=$2
# a plain name: everything under it is replaced
[[ "$folder" =~ ^[a-z0-9][a-z0-9-]*$ ]] || usage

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
site_dir=$(pwd)/$site
author_name=$(git config user.name || true)
author_email=$(git config user.email || true)

# the commit is made in a scratch repository, so this repository is left alone: its working tree, its index,
# its references and its objects. the commit carries this repository's identity
scratch=$(mktemp -d)
trap 'rm -rf "$scratch"' EXIT
git init --quiet "$scratch/repo"
export GIT_DIR="$scratch/repo/.git"
[ -z "$author_name" ] || git config user.name "$author_name"
[ -z "$author_email" ] || git config user.email "$author_email"

# what the site repository holds now. without the branch this is the first publish.
# each answer of git is kept before it is used, so that a command that fails stops the publish:
# a list that could not be read must not pass for an empty one
git fetch --quiet --no-tags "$site_repo" "refs/heads/main:refs/site/main"
listed=$(git ls-remote "$site_repo" "refs/heads/$branch")
old=''
if [ -n "$listed" ]; then
  git fetch --quiet --no-tags "$site_repo" "refs/heads/$branch:refs/site/pages"
  old=$(git rev-parse refs/site/pages)
fi
if [ "$(git cat-file -t "refs/site/main:site" 2>/dev/null || true)" != tree ]; then
  echo 'the site repository has no site/ folder on main: the root of the site comes from there' >&2
  exit 1
fi
# every folder at the root of the site is a manual's, so the root itself holds files only
folders_in_root=$(git ls-tree -d --name-only "refs/site/main:site")
if [ -n "$folders_in_root" ]; then
  echo 'site/ holds a folder on main of the site repository: the root of the site takes files only' >&2
  exit 1
fi

# this manual's folder. dist/ is ignored where it comes from, so its files are added by force
site_tree=$(cd "$site_dir" && GIT_INDEX_FILE="$scratch/site-index" git --work-tree=. add --all --force . && GIT_INDEX_FILE="$scratch/site-index" git write-tree)

# the root of the new site, one entry of git's tree listing after the other, each ended by a zero byte,
# so that a name can hold any character
git ls-tree -z "refs/site/main:site" > "$scratch/root-files"
: > "$scratch/kept"
if [ -n "$old" ]; then
  git ls-tree -z "$old" > "$scratch/before"
  # everything that is not a file stays as it is: the other manuals' folders. the files of the root are
  # the ones of site/, and this manual's folder is the one built here
  while IFS= read -r -d '' entry; do
    case "${entry%%$'\t'*}" in *' blob '*) continue ;; esac
    [ "${entry#*$'\t'}" = "$folder" ] || printf '%s\0' "$entry" >> "$scratch/kept"
  done < "$scratch/before"
fi
printf '040000 tree %s\t%s\0' "$site_tree" "$folder" >> "$scratch/kept"
# a file of site/ with the name of a folder would take its place
while IFS= read -r -d '' file; do
  while IFS= read -r -d '' entry; do
    if [ "${file#*$'\t'}" = "${entry#*$'\t'}" ]; then
      echo "${file#*$'\t'} is a file in site/ and a folder of the site: rename the file in the site repository" >&2
      exit 1
    fi
  done < "$scratch/kept"
done < "$scratch/root-files"
# Pages serves the files as they are, without a Jekyll build. site/ may hold the marker for that itself
: > "$scratch/marker"
if ! git cat-file -e "refs/site/main:site/.nojekyll" 2>/dev/null; then
  printf '100644 blob %s\t.nojekyll\0' "$(git hash-object -w --stdin </dev/null)" > "$scratch/marker"
fi
tree=$(cat "$scratch/root-files" "$scratch/marker" "$scratch/kept" | git mktree -z)
commit=$(git commit-tree "$tree" -m "chore: publish $folder built from $built_from")

# the push is refused when the branch is no longer what was read above: another publish came first
if ! git push --quiet --force-with-lease="refs/heads/$branch:$old" "$site_repo" "$commit:refs/heads/$branch"; then
  echo "the push was refused, so nothing was published. if $branch of the site repository changed meanwhile, run the publish again" >&2
  exit 1
fi
echo "published $folder built from $built_from to $branch of $site_repo"
