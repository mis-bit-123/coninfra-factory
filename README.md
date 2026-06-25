# Coninfra Factory Website

A React website built for **Coninfra Machinery Pvt. Ltd.** to showcase the factory, work
photos, and videos — with SpaceX-style scroll animations where images slide in from
alternating sides with a 3D tilt as you scroll.

Built with: **React + Vite + Tailwind CSS v4 + Framer Motion + React Router**

---

## 1. Install the tools you need (one-time setup)

You said you already have VS Code, so you just need **Node.js**:

1. Go to **https://nodejs.org** and download the **LTS** version for Windows.
2. Run the installer, click Next through the defaults, finish.
3. Confirm it worked — open a terminal (Command Prompt or VS Code's terminal) and run:
   ```
   node -v
   npm -v
   ```
   Both should print a version number. If they don't, restart your computer and try again.

---

## 2. Open the project in VS Code

1. Unzip the project folder you downloaded somewhere convenient, e.g. `C:\Users\admin\Desktop\coninfra-factory`.
2. Open VS Code.
3. `File > Open Folder...` and select the `coninfra-factory` folder.
4. Open a terminal inside VS Code: `Terminal > New Terminal` (or `` Ctrl+` ``).

---

## 3. Install dependencies and run it

In the VS Code terminal, run:

```bash
npm install
```

This downloads all the packages the project needs (React, Tailwind, Framer Motion, etc.).
It only takes a minute and only needs to be done once (or again later if you delete
`node_modules`).

Then start the site:

```bash
npm run dev
```

You'll see something like:

```
  VITE  ready in 700 ms
  ➜  Local:   http://localhost:5173/
```

Hold Ctrl and click that link (or paste it into your browser). The site is now running
locally — and it auto-refreshes every time you save a file. Press `Ctrl+C` in the
terminal to stop the server.

---

## 4. Add your images and videos

**This is the main thing left to do** — the site is fully built, but currently uses
friendly placeholder boxes wherever a photo or video file is missing (you'll see a
dashed box that says exactly which filename it's looking for).

All images and videos live in the `public/` folder, organized like this:

```
public/
  images/
    logo/      → your logo + favicon (a basic placeholder logo is already in here)
    hero/      → hero-poster.jpg (homepage background still image)
    factory/   → factory shop-floor / manufacturing photos
    work/      → on-site / installation / client photos
    products/  → individual product photos
    about/     → founder/MD photo
  videos/       → hero-loop.mp4, factory-walkthrough.mp4, etc.
```

**Every one of those folders has a `README.txt` inside it listing the exact filenames
the site expects.** The easiest workflow:

1. Open the `README.txt` in a folder (e.g. `public/images/factory/README.txt`).
2. Rename your photos to match those exact filenames.
3. Drag them into that folder in VS Code's file explorer (or Windows File Explorer).
4. Refresh the browser — the placeholder box is instantly replaced by your photo.

You are **not** locked into those filenames — if you'd rather use your own names, just
update the matching path in `src/data/siteContent.js` or `src/data/galleryData.js`
(explained below).

**Image tips:**
- Landscape photos work best for the gallery (roughly 4:3, e.g. 1600×1200px).
- Keep each photo under ~500KB–1MB if possible (export at "web quality" in any photo
  editor, or use a free compressor like squoosh.app) so the site stays fast.
- For the hero video (`hero-loop.mp4`), keep it short (10–20 seconds) and under ~15MB —
  it autoplays muted and loops, so it doesn't need to be long or have sound.

---

## 5. Edit the text content

Everything you read on the site (addresses, phone numbers, product list, vision/values,
the founder's bio) comes from one file:

```
src/data/siteContent.js
```

Open it, find the text you want to change, edit it, save — the browser updates
automatically. Gallery captions and video titles live in:

```
src/data/galleryData.js
```

**One thing to check before you publish:** the "Installations Globally / Team Strength /
Happy Clients / Countries Served" numbers in `siteContent.js` are placeholders
(`stats` array, near the top is marked `EDIT ME`) — swap in your real current numbers.

---

## 6. Project structure

```
coninfra-factory/
  public/
    images/                  ← your photos go here (see section 4)
    videos/                  ← your videos go here
  src/
    components/
      layout/                ← Navbar, Footer
      shared/                ← reusable pieces: ScanFrame, RevealImage, SectionHeading,
                                 SmartImage (the placeholder-aware <img>), PageHero, etc.
      home/                   ← Hero, StatsStrip, ProcessTimeline, GalleryPreview, etc.
      about/                  ← PromoterCard, ValuesGoals
      gallery/                ← GalleryGrid, Lightbox
      videos/                 ← VideoCard
      contact/                ← ContactForm, LocationCards
    pages/                    ← Home.jsx, About.jsx, Gallery.jsx, Videos.jsx, Contact.jsx
                                 (one file per page/route — each just assembles components)
    data/
      siteContent.js          ← all company text/facts (edit this for copy changes)
      galleryData.js          ← gallery photo list + video list
    hooks/
      useCountUp.js           ← powers the animated stat counters
    styles/
      index.css               ← color palette, fonts, and the scan-line/grid effects
    App.jsx                   ← routes
    main.jsx                  ← app entry point
```

Every page is its own file, and every section of every page is its own component file —
so if you want to reorder, remove, or duplicate a section, you can do it by editing one
line in `src/pages/Home.jsx` (or whichever page) rather than digging through a giant file.

There are **no login or register pages** — this is a public showcase site only, as requested.

---

## 7. How the 3D scroll effect works

The SpaceX-style effect comes from two small, reusable pieces:

- **`src/components/shared/RevealImage.jsx`** — tracks how far an image has scrolled
  into view and uses that to animate it sliding in from the left or right with a
  perspective tilt, settling flat once centered.
- **`src/components/shared/ScanFrame.jsx`** — the corner-bracket "viewfinder" frame and
  sweeping scan-line that frames every photo (the site's signature visual detail).

You'll see both used together in `src/components/home/ProcessTimeline.jsx` (the "From
Steel to Site" section) — that's the best example to copy if you want to add the same
effect to a new section.

---

## 8. Changing colors / fonts

Open `src/styles/index.css` and look at the `@theme` block near the top:

```css
--color-ci-red: #d81e2c;       /* primary brand red */
--color-ci-charcoal: #14151a;  /* background */
--color-ci-amber: #f2a900;     /* rare hazard-stripe accent */
```

If your exact logo red is a different shade, just update `--color-ci-red` here — it
controls the color everywhere across the whole site (buttons, accents, hover states).

---

## 9. The contact form

The "Send Message" button on the Contact page currently opens the visitor's email app
with the message pre-filled (no backend required, works immediately). If you'd rather
have messages land directly in an inbox or database without the visitor needing an email
client, two free/easy options to wire in later:

- **Formspree** (formspree.io) — point the form's action at a Formspree endpoint.
- **EmailJS** (emailjs.com) — send the message via API call straight from the form.

Both have simple React guides and don't require running your own backend server.

---

## 10. Putting it online (when you're ready)

Two free, beginner-friendly options:

**Netlify** (netlify.com) or **Vercel** (vercel.com) — both let you drag-and-drop deploy:
1. Run `npm run build` — this creates a `dist/` folder with the finished site.
2. Drag the `dist` folder onto Netlify's or Vercel's "Deploy" page.
3. You'll get a live URL in under a minute. Both also support connecting a custom
   domain (like `factory.coninfra.in`) for free.

---

## 11. Quick command reference

```bash
npm install       # install dependencies (run once)
npm run dev       # start the local dev server with live reload
npm run build     # create the production-ready dist/ folder
npm run preview   # preview that production build locally
```
