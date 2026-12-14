# Content Editing Guide

**Only edit `js/content.js`** — everything else is generated from it.  
After saving, open `index.html` in a browser to preview. No build step needed.

---

## 1. Add a New Project

Open `js/content.js`, find the `projects: [` array (around line 108). Copy an existing block, paste it at the end (before the closing `]`), and edit.

```js
{
  id: "my-new-project",           // ✓ REQUIRED — unique slug, no spaces, used in URL (#my-new-project)
  title: "Project Name",          // ✓ REQUIRED — display title
  tagline: "One-line description shown in the project list.", // ✓ REQUIRED
  event: "Personal project",      // ✓ REQUIRED — label shown in row (e.g. "Smart India Hackathon 2026 · Team NEXORA")
  art: "graph",                   // ✓ REQUIRED — generated art style: "graph" | "bars" | "chat" | "orbit"
  image: "",                      // optional — path to screenshot: "assets/projects/my-project.png"
                                 //           leave "" to use generated art
  stack: ["Python", "FastAPI"],   // ✓ REQUIRED — array of tech strings shown in detail overlay
  summary: "Paragraph shown in the detail overlay.", // ✓ REQUIRED
  bullets: [                      // ✓ REQUIRED — array of "What I built" bullets
    "Built X using Y, achieved Z.",
    "Wrote tests / deployed / etc."
  ],
  metrics: [                      // optional — stats shown ONLY in detail overlay (not in hero)
    { value: "0.874", label: "ROC-AUC" },
    { value: "7,468", label: "launches" }
  ],
  links: {                        // ✓ REQUIRED — both keys required, use "" to hide a button
    live: "https://your-demo.com",
    github: "https://github.com/you/repo"
  },
},
```

### Project `art` Options

| Value | Use For |
|-------|---------|
| `"graph"` | Network/graph-style projects (RAG, scheme matching, relationships) |
| `"bars"` | Dashboards, analytics, sentiment, classification results |
| `"chat"` | Chatbots, LLMs, conversational AI |
| `"orbit"` | Space, telemetry, tracking, time-series, maps |

### Project Screenshots

1. Save as **WebP or PNG**, recommended **1600×900** (16:9)
2. Place in `assets/projects/` (e.g. `assets/projects/my-project.webp`)
3. Set `image: "assets/projects/my-project.webp"` in the project block

---

## 2. Add an Internship

Find `internships: []` (around line 273). It's empty by default — the section hides automatically when empty.

Copy the **commented template** (lines 259–271) into the array:

```js
internships: [
  {
    role: "AI/ML Intern",
    company: "Company Name",
    period: "Jun 2027 – Aug 2027",
    location: "Mumbai · Remote",
    summary: "One sentence on what the team does or what you worked on.",
    bullets: [
      "Built X using Y, which improved Z by N%.",
      "Wrote tests / shipped feature / presented to the team.",
    ],
    stack: ["Python", "PyTorch", "Docker"],
    link: "https://company.com",   // optional — leave "" to hide
  },
],
```

**The section appears automatically** as soon as the array has at least one entry.  
Newest first (top of array = top of list).

---

## 3. Add a Certificate

Find `certificates: [` (around line 282). Copy an existing block, paste at the top (newest first), and edit.

```js
{
  title: "Certificate Name",
  issuer: "Issuing Organization",
  date: "Sep 21, 2026",
  file: "assets/certificates/my-cert.pdf",   // PDF or image — becomes the link target
  image: "",                                  // optional — separate thumbnail image
},
```

### Certificate Files

| File Type | Where to Put It | `file` Value | `image` Value |
|-----------|-----------------|--------------|---------------|
| **PDF** | `assets/certificates/cert.pdf` | `"assets/certificates/cert.pdf"` | `""` (auto-generates thumbnail) |
| **Image (PNG/JPG/WebP)** | `assets/certificates/cert.png` | `"assets/certificates/cert.png"` | `""` (uses same as thumbnail) |
| **PDF + custom thumbnail** | `assets/certificates/cert.pdf` + `assets/certificates/cert-thumb.png` | `"assets/certificates/cert.pdf"` | `"assets/certificates/cert-thumb.png"` |

- If `file` is empty (`""`), the certificate shows but isn't clickable
- Thumbnails auto-generated from PDF first page if `image` is empty and `file` is a PDF

---

## 4. Add a Hackathon

Find `hackathons: [` (around line 230). Copy a block, paste at the top (newest first):

```js
{
  date: "Sep 21, 2026",
  title: "Hackathon Name",
  org: "Organizer",
  team: "Team Name",          // optional — leave "" if solo
  note: "Certificate of Participation / Rank / Prize",
},
```

---

## 5. Add a Skill

Find `skills: [` (around line 200). Each group has a `group` name and `items` array:

```js
{
  group: "Languages",
  items: ["Python · intermediate", "JavaScript", "HTML/CSS · basic"],
},
{
  group: "AI / ML",
  items: ["LLM integration", "RAG", "Fine-tuning", "New skill here"],
},
```

Just add a string to the relevant `items` array. New group? Copy a group block.

---

## 6. Edit About Section

Find `about: {` (around line 74):

```js
about: {
  paragraphs: [
    "First paragraph — each word lights up as you scroll.",
    "Second paragraph — same effect.",
    "Third paragraph — keep it to 2-3 total.",
  ],
  note: "",  // optional footer note — leave "" to hide
},
```

---

## 7. Edit Hero Stats

Find `stats: [` (around line 60). These are **your overall stats** (not per-project):

```js
stats: [
  { value: "4", label: "projects built" },
  { value: "3", label: "live demos" },
  { value: "3", label: "hackathons in 2026" },
  { value: "7.85", label: "CGPA (first year)" },
],
```

---

## 8. Edit Marquee (Scrolling Strip Under Hero)

Find `marquee: [` (around line 68):

```js
marquee: [
  "Python", "LLM integration", "NLP", "RAG + embeddings", "RoBERTa",
  "FastAPI", "scikit-learn", "PyTorch", "Streamlit", "Docker",
  "GitHub Actions", "Sentiment analysis",
],
```

---

## 9. Replace Resume

Overwrite the file:  
`assets/Amey_Govalkar_Resume.pdf`  
**Keep the exact same filename** — it's referenced in multiple places.

---

## 10. Change Accent Colour

Edit `css/styles.css`, lines 11–12:

```css
:root {
  --accent: #8fb8ff;        /* hex colour */
  --accent-rgb: 143, 184, 255;  /* same colour as RGB (for rgba() uses) */
  ...
}
```

Use a tool like [rgb.to](https://rgb.to) to get both formats.

---

## Validation & Debugging

After editing `content.js`:

1. Open `index.html` in browser
2. Open DevTools Console (F12)
3. **Red errors** = missing/invalid fields — they name the exact project index and field

Example error:
```
⚠️ Content validation errors (js/content.js)
projects[3] (sahayak-udyami): missing field "links"
```

Fix the field, reload.

---

## Rules Checklist

- [ ] Every block ends with a comma (except the last in an array)
- [ ] All strings in double quotes `"..."`
- [ ] No trailing commas after the last array element
- [ ] Project `id` is unique, lowercase, no spaces
- [ ] Project `links` has both `live` and `github` keys (use `""` to hide)
- [ ] Project `art` is one of: `graph`, `bars`, `chat`, `orbit`
- [ ] Certificate `file` path matches actual file in `assets/certificates/`

---

## Deploy After Changes

Just push to GitHub — GitHub Pages rebuilds automatically.  
Or drag the folder to Netlify/Cloudflare Pages/Vercel — no build config needed.