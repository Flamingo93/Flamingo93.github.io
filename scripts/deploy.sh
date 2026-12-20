#!/usr/bin/env bash
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DIST_DIR="$REPO_ROOT/dist"
TMP_DIR="$(mktemp -d)"

cleanup() {
  rm -rf "$TMP_DIR"
}
trap cleanup EXIT

if [ ! -d "$DIST_DIR" ]; then
  echo "dist/ not found. Run 'npm run build' first." >&2
  exit 1
fi

cp -R "$DIST_DIR"/. "$TMP_DIR"/
touch "$TMP_DIR/.nojekyll"

cd "$TMP_DIR"
git init -q -b gh-pages
git add -A
git commit -q -m "Deploy site $(date '+%Y-%m-%d %H:%M:%S')"
git push -f git@github.com:Flamingo93/Flamingo93.github.io.git gh-pages:gh-pages

echo "Deployed dist/ to gh-pages branch."
