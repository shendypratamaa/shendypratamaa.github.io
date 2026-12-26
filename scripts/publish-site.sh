#!/bin/sh
# Builds the site and publishes out/ as a single commit on the gh-pages branch.
set -eu
cd "$(dirname "$0")/.."

pnpm build
touch out/.nojekyll # Without this file, GitHub Pages hides the _next folder.

index="$(mktemp -d)/index"
GIT_INDEX_FILE="$index" git --work-tree=out add --all --force
tree="$(GIT_INDEX_FILE="$index" git write-tree)"
commit="$(git commit-tree "$tree" -m "Publish site from $(git rev-parse --short HEAD)")"
git push --force origin "$commit:refs/heads/gh-pages"
