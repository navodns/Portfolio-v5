# Navod NS — Portfolio Website

A clean, modern, glassmorphism-style portfolio built with plain **HTML, CSS and JavaScript** — no frameworks, no build tools, no npm install. Just open `index.html` in a browser.

## Folder structure

```
portfolio/
├── index.html          → all page content
├── css/style.css        → all styling
├── js/script.js         → all interactivity + project data
├── images/
│   ├── profile/          → your portrait goes here
│   ├── projects/         → project thumbnails go here
│   └── thumbnails/        → optional extra thumbnails
├── videos/               → optional project preview videos
└── assets/                → favicon, misc files
```

## How to run it locally

Just double-click `index.html` — it opens in your browser and works immediately.
(For the smoothest experience, you can also right-click the folder and "Open with Live Server" in VS Code, but it isn't required.)

## Where to make common changes

**1. Change your name and introduction**
Open `index.html`, search for `<!-- HERO SECTION -->`. Edit the text inside `.hero-statement` for your intro, and the `<h2 class="section-title">` text under `<!-- ABOUT SECTION -->` and the paragraph in `.about-text` for your longer bio.

**2. Add your portrait**
Save your photo as `images/profile/navod.png` (same file name). It will automatically appear in the hero section. If the file is missing, a placeholder box is shown instead — the site still looks fine either way.

**3. Add a new project**
Open `js/script.js` and find the comment:
```javascript
// ========================================
// ADD / EDIT YOUR PROJECTS HERE
// ========================================
```
Copy one of the existing project objects, paste it into the `projects` array, and edit the `title`, `category`, `image`, `description`, `tools`, `link` and `github` fields. The card, filter button and modal popup are generated automatically — you never need to touch the HTML.

**4. Change project images/videos**
Put your image in `images/projects/` and update the `image` field for that project in `js/script.js`. If you want a hover-preview video instead of a static image, add the file to `videos/` and set the `video` field (leave `image` as a fallback).

**5. Add your social media links**
Search `index.html` for `<!-- ADD YOUR LINKEDIN LINK -->` (and similar comments for GitHub, YouTube, Facebook). These appear in three places: the hero section, the contact section, and the footer. Replace the `href="#"` with your real profile URL in each spot.

**6. Change website colors**
Open `css/style.css` and edit the `:root { ... }` block at the very top (under `/* ROOT VARIABLES */`). Changing `--blue`, `--amber`, `--bg-main` etc. updates the whole site automatically.

**7. Modify animations**
- Scroll-reveal animations use the AOS library — adjust `data-aos-delay` values directly in `index.html`, or the global settings in `js/script.js` under `AOS.init({...})`.
- The rotating hero words ("DESIGN / CODE / CREATE / BUILD") are in `js/script.js` under `HERO TEXT ANIMATION` — edit the `heroWords` array to change the words.
- The background particle network is under `HERO PARTICLE / NETWORK BACKGROUND` in `js/script.js`.

**8. Connect the contact form**
The form currently just shows a "thanks" message with no real backend (see `CONTACT FORM` in `js/script.js`). To make it actually send emails, sign up for a free plan on [Formspree](https://formspree.io) or [EmailJS](https://www.emailjs.com) and follow their setup snippet — both integrate in a few lines.

## Notes

- All external libraries (Google Fonts, Font Awesome icons, AOS scroll animations) are loaded from a CDN — no installation needed.
- The site is fully responsive from large desktops down to small phones (tested down to 375px width).
- Reduced-motion is respected for users who prefer fewer animations (accessibility setting).
