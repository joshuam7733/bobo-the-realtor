#!/usr/bin/env bash
# Builds the static portfolio copy and publishes it to the gh-pages branch.
# https://joshuam7733.github.io/bobo-the-realtor/
# (Alternative: grant the GitHub CLI the `workflow` scope and move
#  deploy/github-pages-workflow.yml to .github/workflows/deploy.yml for automatic deploys.)
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
TMP="$(mktemp -d)"
# Static hosting cannot run the API route: move it aside for the build, always restore it.
mv src/app/api "$TMP/api"
trap 'mv "$TMP/api" "$ROOT/src/app/api"' EXIT
GITHUB_PAGES=1 \
NEXT_PUBLIC_SITE_URL=https://joshuam7733.github.io/bobo-the-realtor \
NEXT_PUBLIC_NOINDEX=1 \
  npx next build
touch out/.nojekyll   # serve the _next/ folder (Jekyll would skip it)
(
  cd "$ROOT/out"
  git init -q -b gh-pages
  git add -A
  git commit -q -m "Publish static site $(date -u +%Y-%m-%dT%H:%MZ)"
  git push -q -f "$(git -C "$ROOT" remote get-url origin)" gh-pages
  rm -rf .git
)
echo "Published to gh-pages."
