#!/usr/bin/env bash
# Builds the Shopify theme from the staging site (branch main) and pushes it to the
# shopify-theme branch. That branch is synced to the LIVE theme: pushing goes live.
#
#   shopify-build/push-theme.sh --check          build and list what would change, push nothing
#   shopify-build/push-theme.sh "Commit message" build and push live
#
# No paths to edit: everything is worked out from this script's location.
set -euo pipefail
REPO="$(cd "$(dirname "$0")/.." && pwd)"     # clone of IVYPR/mango-jack-wireframe on main
OUT="$(dirname "$REPO")/mj-theme"             # build output (matches build.py)
WT="$(dirname "$REPO")/mj-theme-wt"           # worktree checked out on shopify-theme
CHECK=0; MSG="Theme update"
if [ "${1:-}" = "--check" ]; then CHECK=1; else MSG="${1:-$MSG}"; fi

cd "$REPO"
MJ_OUT="$OUT" python3 shopify-build/build.py | tee /tmp/mj-build.log

# Stop if the build looks incomplete or broke a house rule
for f in layout/theme.liquid layout/password.liquid templates/index.liquid templates/product.liquid \
         templates/collection.liquid templates/cart.liquid templates/page.liquid assets/site.js assets/site.css \
         config/settings_schema.json locales/en.default.json; do
  [ -s "$OUT/$f" ] || { echo "STOP: build is missing $f. Nothing pushed."; exit 1; }
done
if grep -q "EM DASH" /tmp/mj-build.log; then echo "STOP: em dash found (see above). Nothing pushed."; exit 1; fi

if [ ! -d "$WT" ]; then
  git fetch -q origin shopify-theme:refs/remotes/origin/shopify-theme
  git worktree add -q "$WT" origin/shopify-theme
fi
cd "$WT"
git fetch -q origin shopify-theme:refs/remotes/origin/shopify-theme && git reset -q --hard origin/shopify-theme
find . -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -r "$OUT"/. .
git add -A
if git diff --cached --quiet; then echo "No theme changes."; exit 0; fi
echo "Files that will change on the live theme:"; git diff --cached --stat | tail -40
if [ "$CHECK" = 1 ]; then git reset -q --hard origin/shopify-theme; echo "Check only: nothing pushed."; exit 0; fi
git commit -q -m "$MSG"
git -c push.negotiate=true push -q origin HEAD:shopify-theme
echo "Pushed to shopify-theme. Check https://mangojack.com.au in 30 to 90 seconds."
