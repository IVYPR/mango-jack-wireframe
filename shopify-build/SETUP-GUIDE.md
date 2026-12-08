# Mango Jack website: setup guide for Phil

This takes about 20 minutes. You only need to do it once.

## 1. Install the apps

- **Claude desktop app:** https://claude.ai/download. Install it and sign in with your Claude account. A paid plan is needed for longer work sessions.
- **GitHub Desktop:** https://desktop.github.com. This is optional. It gives you a visual view of the site's history and changes.

## 2. GitHub access

1. Create a free account at https://github.com, if you don't have one.
2. Send your GitHub username to Mia. She'll invite you to the **IVYPR/mango-jack-wireframe** repo. Accept the email invite.
3. If you want your own copy of the site, ask about moving the repo to a Mango Jack GitHub account. Mia's team can transfer it.

## 3. Connect GitHub to Claude

1. In Claude, open Settings › Connectors and connect **GitHub**. Sign in to GitHub yourself when asked.
2. Give it access to the **mango-jack-wireframe** repo.

## 4. Built-in browser

The Claude desktop app has its own browser panel. Claude uses it to check the live site and work in Shopify with you.

1. Open the browser panel in the desktop app: the globe icon, or Cmd+Shift+B on Mac / Ctrl+Shift+B on Windows.
2. Go to https://mangojack.com.au/admin and **sign in to Shopify yourself**. Claude will never type your password or codes.
3. If Claude asks to allow a site in that browser, approve mangojack.com.au and github.com.

## 5. Optional: give Claude a folder on your computer

If you want Claude to read or save files on your Mac or PC, such as new product photos, use **Add folder** from the + menu in the chat. Pick one folder, for example "Mango Jack Website".

## 6. Start working

1. Open a new chat in the Claude desktop app.
2. Attach this zip.
3. Copy everything below the line in **HANDOVER-PROMPT.md** and paste it in as your first message.

Claude will clone the site, check it matches the live store, and tell you what it needs.

## Good to know

- Any change Claude pushes to the `shopify-theme` branch goes live straight away. Ask it to describe the change first, and to check the site afterwards.
- To roll back, go to Shopify admin › Online Store › Themes and publish "BACKUP IVY handover 1 Dec 2026".
- Staging site, for trying ideas without touching the store: https://mango-jack-staging-site.netlify.app
