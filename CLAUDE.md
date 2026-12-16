# Hectic Multiverse website

Static site (HTML, one CSS file, vanilla JS). No build step except `tools/build_assets.py`, which regenerates `assets/js/comics-data.js` from the comic pages.

Read `PRODUCT.md` (what the site is for, content rules) and `DESIGN.md` (look, tokens, components, motion) before changing anything.

## Where things live
- All content: `assets/js/content.js` (`window.HECTIC`). Edit content there, not in the HTML.
- Rendering: `assets/js/site.js`, one function per `<body data-page>`.
- Styles: `assets/css/site.css`.
- Preview: `.claude/launch.json` serves the folder on http://127.0.0.1:8765/.

## Adding content
- **Chapter**: put its pages in place, run `python tools/build_assets.py`, then set `released: true` on the chapter in content.js only once it is public. Set `access: "free"` or `"premium"`.
- **Commit guard**: `.githooks/pre-commit` refuses premium and unreleased pages (turn on once per clone: `git config core.hooksPath .githooks`). When a chapter's access changes, update `PREVIEW`/`UNRELEASED` in `tools/build_assets.py`, `FALLBACK` in `.githooks/check_premium.py` and the patterns in `.gitignore`. Never upload files through the GitHub website: that skips the guard.
- **Premium chapter**: add it to `PREVIEW` in `tools/build_assets.py` (number of free pages), so only the preview is written into `assets/`. The full chapter lives in `../hectic-unpublished/comics/` and is delivered by the store or Patreon, never from this site. Sell it through `shop.products` (see Shop product); a Patreon post with the full chapters goes in `comics[0].premium.patreon`.
- **Video**: add an entry to `videos` (first entry is the homepage feature). Leave `url` empty until the real link exists.
- **Character**: add to `characters` with `image` and an `accent` picked from the art. No accent or no image = left out of the homepage select.
- **Release**: add to `releases`. `date` only when officially confirmed; otherwise `status` text.
- **News**: add to the top of `news`.
- **Shop product**: create it on Fourthwall (Hidden), then add or update its entry in `shop.products` (`chapters`, `format`; `featured: true` for the one set shown large). Fill `url` and `price` only after the owner approves; the buy buttons in the shop, the library and the reader's end-of-preview all follow. Merch goes in `shop.items` with `name`, `image`, `price`, `url`. Full guide: `../hectic-website-review/FOURTHWALL-INTEGRATION.md`.
- **Patreon tiers**: the drafts are in `../hectic-unpublished/NOTES.md`. Copy them into `membership.tiers` and set `published: true` only after the owner confirms prices and benefits.

## Hard rules (from the owner)
- Never push, deploy or publish without the owner's explicit approval.
- No invented lore, powers, relationships, stats, dates or URLs. Missing = blank or "to be confirmed".
- No countdowns until an exact date, time and time zone are confirmed.
- Unreleased chapter pages and premium pages past the preview never go in this folder: a static host cannot hide files. They live in `../hectic-unpublished/` (see its NOTES.md); `tools/build_assets.py` skips chapters in `UNRELEASED`.
- Never overwrite or delete original artwork; never regenerate or redesign characters.
- No third-party IP images (One Piece, SMG4, Royale High, etc.) from the asset folders.
- Death Battle is a structural reference only: no copied branding, text or assets.
- Shop (Fourthwall): a product shows on the site, and the Shop link in the nav and footer appears, only once it has a live https:// `url` AND a `price` in `shop.products`. Never fill either in until the owner has approved the product and made it Public on Fourthwall. Check drafts locally with `shop.html?draft` (works only on localhost). `shop.html` keeps `noindex` until the shop opens.
