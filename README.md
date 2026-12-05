# Our Year, Our Little Universe

A private, mobile-first anniversary Wrapped celebrating one year together and looking forward to **10 December 2026**.

## Prerequisites

- **Node.js** 22+ (tested locally on Node 26)
- **npm** 10+
- **Formspree account** (for Chapter 9 note delivery)
- **GitHub account** (`gdinesh1616`) with GitHub Pages enabled

## Local Setup

```bash
npm install
cp .env.example .env
# Add your Formspree endpoint to VITE_MESSAGE_API_URL in .env
npm run dev
```

To build for production (`/wrapped-26/` subpath), test locally, and run unit tests:

```bash
npm run build
npm run preview
node --test src/services/messageService.test.js
```

## Deploying to GitHub Pages (`gdinesh1616/wrapped-26`)

1. Ensure the repository on GitHub (`https://github.com/gdinesh1616/wrapped-26`) is **Public** (required for GitHub Pages on GitHub Free).
2. In your repository on GitHub, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
3. Open **Settings → Secrets and variables → Actions → Variables** (or **Secrets**) and create:
   - `VITE_MESSAGE_API_URL` = your Formspree form endpoint (`https://formspree.io/f/...`)
4. Commit and push to `main`:
   ```bash
   git add .
   git commit -m "Deploy Our Year, Our Little Universe"
   git push -u origin main
   ```
5. Check the **Actions** tab until `Deploy Wrapped Website` finishes, then visit:
   `https://gdinesh1616.github.io/wrapped-26/`

## Configuring Personal Content (`src/data/` & Assets)

- **Chapter 4 Voice Note:** Place audio in `public/assets/audio/` and set `audioSrc` in [src/data/messages.js](src/data/messages.js).
- **Chapter 7 Polaroids:** Place images in `public/assets/images/` and set `src` in [src/data/gallery.js](src/data/gallery.js).
- **Replacing the locked `?` photo after 10 Dec 2026:** Put your real photo in `public/assets/images/` (e.g. `first-real-photo.jpg`) and manually update Frame 3 in [src/data/gallery.js](src/data/gallery.js) (`src: 'assets/images/first-real-photo.jpg'`, `locked: false`).

## Privacy & Security Notes

- Never commit `.env` or private Instagram chat exports.
- *(Optional backup)* An unused Cloudflare Worker + Resend setup remains in `worker/` if you ever want a self-hosted endpoint later.
