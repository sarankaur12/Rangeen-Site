# Rangeen website

One-page static site (plain HTML/CSS/JS, no build step).

## Files
- `index.html`: all page content. Search for the section comments (HERO, SERVICES, DANCE, ABOUT, CTA + CONTACT FORM) to find what to edit.
- `css/style.css`: base styles. Most design styles are inline in index.html so each block is easy to find and change.
- `js/form.js`: sends the contact form without leaving the page.
- `images/`: `hero.jpg` and `saran.jpg`. Replace a file with the same name to swap a photo.

## Contact form
Already connected via Web3Forms (access key is in `index.html`, field `access_key`). Submissions go to saran@rangeen.events. After deploying, send a test inquiry and check inbox and spam. To change the destination, generate a new key at web3forms.com.

## Deploy: GitHub then Vercel
1. Create a new empty GitHub repo (e.g. `rangeen-site`) and push this folder to it.
2. In Vercel: Add New > Project > import the repo.
3. Framework Preset: **Other**. Leave build command and output directory empty. Deploy.
4. Domain: Vercel project > Settings > Domains > add rangeen.events and follow the DNS instructions.

Every push to `main` redeploys automatically.

## Before launch
- Replace `hero.jpg` with a full-size original (current one is ~687px wide and looks soft full-bleed).
- Confirm the hero photo license (Unsplash credit is optional but nice).
- Test the form and the nav links on your phone.
