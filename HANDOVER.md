# Mango Jack website: handover prompt for Claude

Paste everything below the line into a new Claude chat, with this zip attached.

---

You're picking up the Mango Jack website (mangojack.com.au) from IVY PR. Mia Hamilton (IVY PR / BCM Group) built it with Claude. I'm Phil, the owner of Mango Jack. Read this whole brief before you change anything. The attached zip also contains SETUP-GUIDE.md, a copy of the theme build script (build.py) and push-theme.sh.

## 1. What the site is

- A custom Shopify theme, built from a static staging site. It went live on Tue 8 Dec 2026, replacing the previous agency's theme ("Growthdigial-10-12-26").
- Brand: Mango Jack, a fishing apparel brand. Line: "A life well fished."
- Store: mangojack.com.au. Admin: https://mangojack.com.au/admin
- The live theme is "mango-jack-wireframe/shopify-theme" (theme ID 159261720732). It's connected to GitHub.

## 2. How it's built

There are two parts, both in the GitHub repo **IVYPR/mango-jack-wireframe**.

**Branch `main`: the staging site (static HTML)**
- Files: `index.html`, `shop.html`, `product.html`, `contact.html`, `about.html`, `assets/site.js`, `assets/site.css`, plus images in `assets/`, `assets/products/` and `assets/looks/`.
- Every push to `main` deploys to Netlify: https://mango-jack-staging-site.netlify.app
- This is the source of truth. Make every design or content change here first.

**Branch `shopify-theme`: the Shopify theme**
- It's generated from `main` by `shopify-build/build.py`. Never edit this branch by hand.
- Shopify's GitHub integration syncs this branch into the live theme. **Any push to `shopify-theme` goes straight to the live site.**

**Release steps, in order:**
1. Edit the staging files on `main`. Commit and push.
2. Run `python3 shopify-build/build.py`. It writes the built theme into an output folder.
3. Replace the contents of a `shopify-theme` checkout (a git worktree is easiest) with the build output. Commit and push to `shopify-theme`.
4. Wait 30 to 90 seconds, then check the live site. Shopify sometimes skips a file in a sync. If a change doesn't show, make a trivial edit to that file (a comment) and push again.

`shopify-build/push-theme.sh` does steps 2 and 3. No paths need editing: both scripts work them out from where the repo is cloned. Run `shopify-build/push-theme.sh --check` first: it builds and lists the files that would change on the live theme, without pushing. Then run `shopify-build/push-theme.sh "Message"` to push live. It stops if the build is incomplete or contains an em dash.

**Safer option for big changes:** in Shopify admin, duplicate the live theme, or point a draft theme at another branch. Preview it with `?preview_theme_id=<id>`, then publish. Ask Phil before you publish any theme.

## 3. How the theme works

- **Product data comes from Shopify.** It reads products live (`window.MJ_SHOP`), and each colour is its own tile, with ids in the format `handle--colourslug`.
- **Design overlays** (names, descriptions, image choices, category) come from the `PRODUCTS` array in `assets/site.js` on `main`. `MJ.TRANS` maps old staging ids to theme ids.
- **Extra products** added in Shopify after the build need entries in `EXTRA` in build.py: handle → {colour: image slug}. That gives `p-<slug>-front-v5.jpg` / `-back-v5.jpg`. Put the images in `assets/products/` on `main` as `<slug>-front.jpg` and `<slug>-back.jpg`.
- **Hiding a colour:** add it to `MJ_HIDE` in build.py, written as `'handle|colour'`. Sky Blue Ripstop is hidden now because there's no photo of it.
- **Rollover and lifestyle images:** use the `LOOKS` array in `assets/site.js`, in the form `{ img, items: [[productId, colour]] }`. The first look that matches a product is its hover image. Looks after that only appear in the product page gallery. The `STILL` regex marks product-only shots.
- **Shop grid:** every third product shows its lifestyle image by default (the `show-look` class in shop.html).
- **Image caching.** Shopify's CDN caches by file name. **When you replace an image, give it a new file name** (for example add `-r2` or `-v3`) and update the reference. Otherwise the old image keeps showing.
- **Category banners:** the `BAND` object in shop.html, with an image and a focal point. Shorts uses `assets/shorts-banner.jpg` (navy cord, wading).
- **Home page:**
  - New in picks: `const pick` in index.html.
  - Mix and match: `TOPS`, `CAPS` and `OUTFITS` in index.html, with Casual and Fishing tabs.
  - Film section headline: "Welcome to the Family".
  - The film file is served from the Netlify staging site.
- **Size guide:** a panel on product pages, defined as `SG` in product.html.
  - Shorts chart: waist, hips and length, XS to 5XL.
  - Tops chart: chest, length, sleeve and shoulder, XS to 2XL.
  - Both were copied from the old theme. It's hidden for caps and kids' items.
- **Shipping:** Shopify calculates it at checkout. Theme copy says "Shipping calculated at checkout". At the time of writing:
  - Standard is $12.95, and Express is $17.95.
  - Standard becomes free somewhere between $150 and $170.
  - Express becomes free somewhere above about $400.
  - Confirm the exact amounts in Shopify settings before you advertise them.
- **Afterpay** isn't enabled, and all Afterpay copy has been removed. Add it back only once Afterpay is switched on at checkout.
- **Returns:** 30 days, as the refund policy says.
- **Footer links:**
  - Instagram: https://www.instagram.com/mangojackau/
  - Shopify policy pages: `/policies/privacy-policy`, `/policies/refund-policy` and `/policies/terms-of-service`.

## 4. Open items

- [ ] Remove the previous agency's (Growth Digital) staff access in Shopify admin › Settings › Users.
- [ ] Sky Blue Ripstop: unhide it once there's a product photo.
- [ ] Seaway Pelagic: the rollover image is already saved (`assets/looks/seaway-pelagic-wading.jpg`). Link it in LOOKS once the product is published in Shopify.
- [ ] Size guide: the tops chart stops at 2XL, but some tops are sold up to 5XL. All tops share one chart. There's no kids' chart. Add supplier measurements when available.
- [ ] Move the campaign film from Netlify into Shopify Files and update its URL in build.py (`NETLIFY` / `FILM`).
- [ ] Optional: delete old draft themes, such as "mango-jack-ivy-theme-v4". Keep "BACKUP IVY handover 1 Dec 2026", the old live theme, as a rollback.

## 5. Rules

- **No em dashes** in any copy on the site. Use commas, colons, middle dots or hyphens.
- **Pushes to `shopify-theme` are live.** Say what will change before you push. After pushing, check the live site.
- **After every publish, give Phil links:** the exact live page that changed on mangojack.com.au (product page, shop page or home), the matching staging page, and the GitHub commit. Check the live link shows the change first.
- **Never type passwords or verification codes.** Phil signs in to Shopify and GitHub himself.
- Don't publish themes, change store settings (shipping, payments, users) or delete anything without Phil's clear yes.
- To roll back, publish the backup theme from Online Store › Themes.

## 6. Tools to use

- **GitHub:** connect GitHub to Claude, so you can clone IVYPR/mango-jack-wireframe and push.
- **Claude desktop app:** use the built-in browser to:
  - check the live site
  - work in Shopify admin, while Phil is signed in
  - check carts and shipping
- **Shopify admin:** Phil should be signed in to mangojack.com.au/admin in the built-in browser.

Start by:
1. cloning the repo
2. reading `README.md` and `shopify-build/README.md`
3. checking that the live theme name in Shopify admin matches section 1

Then tell me what you found and what you need from me.
