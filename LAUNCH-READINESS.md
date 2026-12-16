# Hectic Multiverse: launch-readiness review (16 Dec 2026)

**Verdict: ready to publish once you approve. One condition: publish only the `hectic-website` folder.**

Nothing has been pushed or published.

## What changed in this pass
- **Unreleased files removed from the public folder.** On a static host, any file in the folder can be opened by its URL. These files were moved, not deleted, to `D:\CLAUDE EDITS AFFECTS\hectic-unpublished\`, which has a `NOTES.md` explaining how to bring each one back:
  - Chapter 7 pages
  - the Swollen Sunday trailer
  - `shop.html`
  - the unused hero-loop video
  - the Taste skill test output
- **Chapter 7 removed from the site data.** It is out of `comics-data.js` and `content.js`, and `tools/build_assets.py` now skips any chapter listed in `UNRELEASED` (currently {7}), so a rebuild can't put it back.
- **Draft Patreon prices removed from the public script.** The draft tiers and prices were readable by anyone opening `content.js`. They now live in `hectic-unpublished/NOTES.md`.
- **Social sharing:**
  - Each page now has an absolute `og:image` pointing to a new 1200x630 `share.jpg`, cropped from your own key art with nothing added.
  - Each page also has `og:url`, `og:type`, `og:site_name`, `twitter:card` and a `canonical` link.
  - Three `og:title`s still used the old page names. They now match the page titles.
- **Favicon.** There is a new 32px favicon and a 180px Apple touch icon, both cropped from your existing InkShade cut-out. Before, the favicon was the wide logo, which is unreadable at tab size.
- **Search files.** Added `robots.txt` and `sitemap.xml`.
- **Homepage hero:**
  - The logo and the h1 both said "Hectic Multiverse", and the hero never mentioned Roblox.
  - The h1 now reads "Comics, animation and Roblox stories".
  - The lead now says Hectic Adventures is a free comic built in Roblox Studio.
  - The logo now has alt text.
- **Homepage social links.** They were 21px tall on phones. They are now 45px tap targets.
- **Intro video title.** It now uses the real YouTube title, "Welcome to Hectic Multiverse!".

## Your 12 questions
1. **Does the homepage say what Hectic Multiverse is right away?** Yes, after this pass. The logo, the headline "Comics, animation and Roblox stories", the Vol 1 cover, InkShade and "Start Reading" are all on the first screen.
2. **Is the brand distinctive and recognisable?** Mostly. Flat purple, gold, Bangers type, hard comic shadows and your cast together make a look no template ships. The weak spot is the dark sections lower down, which are plainer than the hero.
3. **Does it look art-directed rather than AI-generated?** Yes. There are no glowing gradients, glass cards or stock icons, and every image is your own art or a Roblox render. The detector found no generic patterns on any of the 10 pages.
4. **Is your character art the main attraction?** Yes on the homepage, Characters and About. It is weaker on Games, News and Contact, where text leads because there is little art for those topics yet.
5. **Are type and colour consistent?** Yes. Two fonts, purple, gold and black on every page, with one button style.
6. **Is the motion purposeful?** Yes, and it is deliberately restrained:
   - The hero animates in once per page load.
   - Hover effects run at 300ms or less and only on mouse and trackpad devices.
   - Reduced-motion settings are respected.
   - It is less cinematic than Death Battle's moving key-art hero, because there is no suitable looping footage yet (see recommendations).
7. **Is the comic reader enjoyable?** Yes. It has a chapter menu, a page menu, swipe, arrow keys and tap zones, full screen, saved progress ("Continue Chapter 3" on the homepage) and Patreon at the end of each chapter.
8. **Do the YouTube, Patreon and Roblox links work?** Yes. All 10 external links returned 200, and the titles of the main ones were checked:
   - YouTube channel: "Hectic"
   - Intro video: "Welcome to Hectic Multiverse!"
   - Patreon: "Hectic, OC Roblox content…"
   - Roblox: "Hectic ROBLOX"
   - Discord: "Join the HECTIC Discord Server!"
   - TikTok, Instagram, GlobalComix, Linktree and link.me: all returned 200
9. **Are unfinished content, unconfirmed memberships and merch hidden?** Yes:
   - Tiers are unpublished, and their prices are now off the site.
   - Fourthwall and the shop are removed.
   - The Roblox game shows "No Hectic game is public yet".
   - Release dates read "to be confirmed", with no countdowns.
10. **Are unpublished comic pages protected?** Yes, now. Before this pass they were reachable by URL. Chapter 7 is no longer in the publish folder at all.
11. **Is it accessible and mobile-ready?** Yes. All 10 pages at 390px and 1440px have:
   - no horizontal scroll, broken images or console errors
   - alt text on every image and a name on every link and button
   - one h1 per page
   - a skip link and visible focus
12. **Are SEO, favicon and social previews correct?** Yes, after this pass, assuming the address is `https://icyanimate-cmyk.github.io/hecticmultiverse/`. If you use a custom domain, that address must be changed in the 10 HTML files, `robots.txt` and `sitemap.xml`.

## Compared with Death Battle (structure only, nothing copied)
| | Death Battle | Hectic |
|---|---|---|
| Hero | Full-bleed moving key art and one main button | Static cover and InkShade, two buttons |
| Navigation | Short: archive, memberships, about | 7 items plus Start Reading. Fine on desktop; a menu sheet on mobile |
| Announcement bar | Episode countdown | New-video bar, no countdown (no confirmed date) |
| Content | Video-first archive | Comic-first, then animations, cast, Roblox, releases and news |
| Brand | One red, bold wordmark | One purple, gold accent, logo plus comic type |

Hectic loses on hero motion and wins on how much of the world it shows on one page.

## Still to do before or after launch
**Missing from you:**
- YouTube link for the origin video "How I Created InkShade" (released 14 Dec). The video plays from the site's own MP4 until the link is added.
- The Roblox game link, once the game is public.
- Art for Princess Avi and Taze (they show "?" cards), and any new Kobe art.
- Confirmed release dates for Vol 2, What If (Teal vs Taze) and the character reveals.
- Patreon tier prices and benefits.
- The Fourthwall store link.
- The contact form opens the visitor's own email app. A form service such as Formspree would let people send without one; it needs an account, which is your call.

**Recommendations:**
- **Moving hero.** Give the hero real motion: 6–10 seconds of looping footage (a comic-reel or animation clip with no text), muted, with the current art as its poster. This is the single biggest gap against Death Battle.
- **Page weight.** The site is 68 MB, mostly comic pages (lazy-loaded) and `comic-edit.mp4` (17 MB, played only on click). This is acceptable for GitHub Pages; once the YouTube link exists, replace that MP4 with the YouTube embed.
- **Sparse pages.** Games, News and Contact are text-led. Add a Roblox render or comic panel to each as new art arrives.
- **Before publishing,** check that `hectic-unpublished` sits outside the repo folder. It does today.

## Screenshots
- `final/`: all 10 pages at 1440px and 390px, full length.
- `compare/<page>-<width>.jpg`: original, previous pass and final side by side for every page.
- `final-overview-1440.jpg`: all 10 final pages on one sheet.
- `before/` and `after/`: the two earlier rounds.
