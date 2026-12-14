# Amey Govalkar — AI/ML Engineer Portfolio

> **Live:** `https://ameygovalkar01.github.io/`  
> **Stack:** Plain HTML, CSS, JavaScript — no build step, no install, no framework. Open `index.html` to preview.

---

## ✨ Features

| Feature | Details |
|---------|---------|
| **Content-driven** | All data lives in `js/content.js` — edit one file to update everything |
| **Smooth scroll** | Lenis (CDN) with native fallback |
| **Reduced motion** | Respects `prefers-reduced-motion` — all animations disable automatically |
| **Dark theme** | `#0a0c12` bg, `#8fb8ff` accent, one colour system |
| **Typography** | Bricolage Grotesque (display) · Hanken Grotesk (body) · JetBrains Mono (data) |
| **Project detail overlay** | 5-slat page transition, hash routing (`#project-id`), focus trap, `Esc` to close |
| **Hero canvas** | Live "embedding space" — k=5 nearest neighbours, click to spawn points |
| **Scroll-lit words** | About section words light up as you scroll |
| **Mumbai clock** | Nav shows IST time (desktop) |
| **Content validation** | Console errors name the exact project/field if something is missing |
| **Offline-first** | Service Worker caches all assets (works after first visit) |
| **PWA ready** | Web Manifest — installable, standalone mode |
| **SEO ready** | JSON-LD (Person, Projects, Education, WebSite), sitemap, robots.txt, OG image |
| **Analytics** | Plausible (1KB, privacy-friendly, GDPR-compliant) |

---

## 📝 Quick Edit Guide

> **Only edit `js/content.js`** for content changes. See [`CONTRIBUTING.md`](CONTRIBUTING.md) for detailed steps.

| Want to… | Do this in `js/content.js` |
|----------|----------------------------|
| **Add a project** | Copy a block in `projects`, paste below, change text, give unique `id` |
| **Add project screenshot** | Put image in `assets/projects/`, set `image: "assets/projects/name.png"` |
| **Add an internship** | Copy the commented template in `internships` into the `[ ]` — section appears automatically |
| **Add a certificate** | Copy a block in `certificates`, put PDF/image in `assets/certificates/`, set `file` |
| **Remove anything** | Delete its block — empty lists hide their section + menu link automatically |
| **Add a skill** | Add a word to the right list in `skills` |
| **Add a hackathon** | Copy a block in `hackathons` |
| **Change greeting words** | Edit `greetings` array |
| **Replace resume** | Overwrite `assets/Amey_Govalkar_Resume.pdf` (keep same filename) |
| **Change accent colour** | In `css/styles.css`, edit `--accent` and `--accent-rgb` (two lines at top) |

---

## 🚀 Deploy

### GitHub Pages
1. Push this folder to a GitHub repository
2. **Settings → Pages** → Source: **Deploy from a branch** → `main` → `/ (root)`
3. Save → site at `https://<username>.github.io/<repo>/`

### Netlify / Cloudflare Pages / Vercel
Drag the folder onto the dashboard, or connect the Git repo. **No build command, no output directory.**

### Custom Domain
Add a `CNAME` file in root with your domain, or configure in provider dashboard.

---

## 📁 File Structure

```
portfolio/
├── index.html           # Page skeleton (rarely touched)
├── css/styles.css       # Look & feel — colours at top (:root tokens)
├── js/content.js        # ★ ALL YOUR CONTENT (edit this)
├── js/main.js           # Renders content + runs animations
├── sw.js                # Service Worker (offline caching)
├── manifest.webmanifest # PWA manifest
├── robots.txt           # Crawler rules
├── sitemap.xml          # SEO sitemap
├── assets/
│   ├── Amey_Govalkar_Resume.pdf
│   ├── og-image.svg     # Social preview (1200×630)
│   ├── projects/        # Project screenshots (WebP/PNG, 1600×900 recommended)
│   └── certificates/    # Certificate PDFs/thumbnails
└── CONTRIBUTING.md      # Detailed editing guide (this file)
```

---

## ⚡ Performance

- Fonts preloaded via `<link rel="preload">` + `font-display: optional`
- Images use `loading="lazy"` + explicit aspect ratios (zero CLS)
- Service Worker caches fonts, Lenis, resume, OG image
- Zero build step — deploy anywhere that serves static files

---

## 🌐 Browser Support

Modern evergreen browsers (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+).  
No polyfills — uses only widely supported APIs (IntersectionObserver, WAAPI, fetch).

---

## 📄 License

MIT — use freely for your own portfolio.# Portfolio
