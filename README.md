# Y’all Good credit coaching site

Static site (HTML, CSS, a little vanilla JS, no build step) for **Y’all Good** (legal name **Y'all Good LLC**), one-on-one credit coaching. Dark, bold design. Backups: v1 `/workspace/yall-good-coaching-site-v1`, v2 `-v2`, v3 `-v3`. **Not deployed.**

## Files
- `index.html` — one-page site: hero, approach, process, what to expect, pricing, what we cover, about, FAQ, contact, footer disclaimer
- `thank-you.html` — shown after the form is sent (noindex)
- `privacy.html` — short privacy note, linked in the footer and beside the form
- `404.html` — branded "page not found" page (GitHub Pages serves it automatically)
- `styles.css`, `script.js` (mobile menu + booking link), `favicon.svg`, `og-image.png`
- `.nojekyll` — empty file so GitHub Pages serves the files as they are
- `brand/` — camellia mark, wordmark files, lockups

## Booking link (scheduler)
In `script.js`, near the bottom, there is one setting:

```js
var BOOKING_URL = "";
```

- **Empty (now):** every "Book a Free Call / Book a Free Intro Call" button scrolls to the contact form. Nothing else changes.
- **Set:** paste the scheduler link between the quotes, e.g. `var BOOKING_URL = "https://calendly.com/your-name/intro";`. The buttons then open that page in a new tab, and a "Fastest way to book" box appears in the contact section.
- Only full `https://` links are used; anything else is ignored and the form fallback stays.

## Before launch
1. **Form (Web3Forms):** create a free key at web3forms.com and paste it into `access_key` in `index.html`. Set the hidden `redirect` field to the full live URL of `thank-you.html`. On GitHub Pages that is `https://USER.github.io/REPO/thank-you.html` (or `https://YOUR-DOMAIN/thank-you.html` with a custom domain). Then send a test message.
2. **Social preview / domain:** search `DOMAIN_PLACEHOLDER` in `index.html`. Replace the `og-image.png` value in the `og:image` and `twitter:image` tags with the full address, e.g. `https://USER.github.io/REPO/og-image.png`, and uncomment the canonical and `og:url` lines with the same address.
3. **Prices:** edit `#price-roadmap`, `#price-followup`, `#price-package` in the Pricing section (see the comment there).
4. **Legal review:** have a credit-industry attorney review the page, the privacy note, and the written client agreement. Check the owner’s employer outside-work policy before taking clients.
5. **Contact details:** add an email/phone when they exist (also in `privacy.html`).
6. **Privacy note:** update it if analytics, a scheduler, or other services are added.

## Hosting on GitHub Pages
1. Create a repository and upload the **contents** of this folder to its root (include `.nojekyll`, `404.html`, `brand/`). Do not upload `.netlify` (already removed).
2. In the repository: **Settings → Pages → Build and deployment → Deploy from a branch**, choose the branch (e.g. `main`) and folder `/ (root)`, then Save.
3. The site appears at `https://USER.github.io/REPO/`. All links and assets use relative paths, so they work from that subpath. `404.html` also works there: a small script finds the site root for deep missing paths.
4. After it is live, set the form `redirect` and the social-preview URLs as described above, and test the form and a bad URL.

## Copy rules
No client names, testimonials, stats or results. No “I/me/my” (brand-book CTA buttons excepted). Never name the employer. Words to avoid: repair (except “not credit repair”), fix your credit, remove items, erase, guarantee (except “no guarantees”), we dispute, we file.
