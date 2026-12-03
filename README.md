# Bilaal Haq: personal portfolio

Plain HTML, CSS and JavaScript. No build step, no packages to install.

## Architecture

    index.html          page structure, SEO and social metadata
    404.html            custom "page not found" (self-contained)
    css/styles.css      themes, layout, animation, responsive rules
    js/data.js          EDIT HERE: contacts, form key, projects, skills, services
    js/main.js          rendering, theme, menu, dialog, form, cursor, 3D background
    assets/             favicon and images (project images are placeholders)
    site.webmanifest, robots.txt, sitemap.xml, .nojekyll

## Run locally
Double-click `index.html`, or run `python3 -m http.server 8000` and open http://localhost:8000

## Turn on the contact form (about 3 minutes)
1. Go to https://web3forms.com and create an access key using bilaalahemeth24@gmail.com.
2. Open `js/data.js` and paste it: `web3formsKey: "your-key-here"`.
3. Publish, send a test message and check your inbox and spam folder.

The access key is designed to be used in browser code. The form validates input and has a hidden
spam trap. Until a key is added, or if sending fails, visitors get buttons that open WhatsApp
or their email app with the message filled in (they still have to press send there).

## Replace images
- **Your photo:** replace `assets/images/profile.webp` (square, about 1000x1000) and
  `assets/images/avatar.webp` (square face crop, about 240x240) using the same file names.
- **Project screenshots:** 16:10 (about 1200x750). Put them in `assets/images/` and change
  the `image:` line in `js/data.js`.
- **Social preview:** replace `assets/images/og-image.png` (1200x630).

## Edit projects, skills and services
All in `js/data.js`. Copy a `{ ... }` block to add an item. Set `url:` on a project to show a
"Visit website" button. Skills show no percentages; add `level: 70` to a skill only if you want
its bar partly filled. Journey and "Why work with me" text is in `index.html`.

## Deploy free on GitHub Pages
1. Sign in to GitHub and create a **public** repository named `portfolio`.
2. "Add file" > "Upload files", drag in the **contents** of this folder, then commit.
3. Repository **Settings > Pages** > Source: "Deploy from a branch" > `main`, `/ (root)` > Save.
4. After a minute or two the site is at `https://YOUR-USERNAME.github.io/portfolio/`.

`.nojekyll` is a hidden file; it is optional for this site.

### If your address is different
The files assume `https://bhgraphicslk.github.io/portfolio/`. For another username, repository
name or domain, find and replace that address in `index.html`, `robots.txt` and `sitemap.xml`,
and set `BASE` and the link `href` in `404.html` (use `/` for a custom domain).
`robots.txt` is only read by search engines at a domain root; on a project site, submit
`sitemap.xml` in Google Search Console instead.

Netlify and Cloudflare Pages also work: upload the folder, no build command.

## Before you share it
- [ ] Test the Instagram link
- [ ] Test the WhatsApp and TikTok links
- [ ] Add the form key and send a test
- [ ] Replace the placeholder project images
- [ ] Test the MATHS MASTER and BH POS links; add links for BH GRAPHICS / NEO.LK / FF MASTER if they have them
- [ ] Read the About and Journey text and make sure it sounds like you

## Notes
- Fonts (Unbounded, Manrope) load from Google Fonts, with system fallbacks.
- Icons are inline SVG in the Lucide style; animation uses CSS and small vanilla scripts, so no
  React, Tailwind, GSAP or other libraries are needed.
- Motion is reduced for visitors who ask their device for reduced motion.
