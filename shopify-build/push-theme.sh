#!/usr/bin/env bash
# Builds the Shopify theme from the staging site (branch main) and pushes it to the
# shopify-theme branch. That branch is synced to the LIVE theme: pushing goes live.
# Set these paths for your machine, and set SRC / OUT at the top of build.py to match.
set -euo pipefail
REPO="$HOME/mango-jack-wireframe"        # clone of IVYPR/mango-jack-wireframe on main
OUT="$HOME/mj-theme"                     # build output (OUT in build.py)
WT="$HOME/mj-theme-wt"                   # worktree checked out on shopify-theme
MSG="${1:-Theme update}"

cd "$REPO"
git pull -q
python3 shopify-build/build.py

if [ ! -d "$WT" ]; then
  git fetch -q origin shopify-theme
  git worktree add "$WT" origin/shopify-theme
fi
cd "$WT"
git fetch -q origin shopify-theme && git reset -q --hard origin/shopify-theme
find . -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -r "$OUT"/. .
git add -A
if git diff --cached --quiet; then echo "No theme changes."; exit 0; fi
git commit -q -m "$MSG"
git push -q origin HEAD:shopify-theme
echo "Pushed to shopify-theme. Check https://mangojack.com.au in 30 to 90 seconds."
