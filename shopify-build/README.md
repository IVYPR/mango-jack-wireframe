Builds the Shopify theme on the shopify-theme branch from this staging site.

- `build.py`: builds the theme into `mj-theme/` next to the repo clone (set `MJ_OUT` to change). Templates, layout and settings come from this folder; no paths to edit.
- `push-theme.sh --check`: builds and lists what would change on the live theme. Pushes nothing.
- `push-theme.sh "Message"`: builds and pushes to shopify-theme, which is the LIVE theme.
