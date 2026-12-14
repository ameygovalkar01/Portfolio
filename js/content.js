/* =====================================================================
   CONTENT FILE  -  this is the ONLY file you need to edit for updates.
   Save it, push to GitHub, and the site updates itself.

   How to update:
   - New project?      Copy one block inside `projects`, paste it, edit it.
   - New hackathon?    Add one block inside `hackathons`.
   - New skill?        Add a word to the right list inside `skills`.
   - Internship?       Fill in the template inside `internships` (see the
                       commented example). The section appears by itself
                       as soon as the list has one entry.
   - Certificate?      Add one block inside `certificates`; delete the
                       block to remove it. Drop the file (PDF or image) in
                       assets/certificates/ and set file: "assets/certificates/x.pdf".
   - Remove anything?  Delete its block. An empty list hides its section
                       and its menu link automatically.
   - Greeting words?   Edit `greetings` (loader + hero).
   - New resume?       Replace assets/Amey_Govalkar_Resume.pdf (same name).
   - Project image?    Put a PNG/JPG/WebP in assets/projects/ and set
                       image: "assets/projects/yourfile.png".
                       Leave image: "" to show the generated artwork.
   ===================================================================== */

window.SITE = {
  name: "Amey Govalkar",
  role: "AI/ML engineer in the making",
  status: "Open to AI/ML internships",
  location: "Mumbai, India",
  timezone: "Asia/Kolkata",
  tagline:
    "Second-year CSE (AI & ML) student building end-to-end AI apps in Python, from the model to the deployed product.",

  email: "ameygovalkar01@gmail.com",
  github: "https://github.com/ameygovalkar01",
  linkedin: "https://www.linkedin.com/in/amey-govalkar-607952387",
  resume: "assets/Amey_Govalkar_Resume.pdf",

  /* Menu and nav links (id of each section in index.html) */
  nav: [
    { label: "Work", target: "work" },
    { label: "Internships", target: "internships" },
    { label: "About", target: "about" },
    { label: "Skills", target: "skills" },
    { label: "Hackathons", target: "hackathons" },
    { label: "Certificates", target: "certificates" },
    { label: "Contact", target: "contact" },
  ],

  /* Words that cycle in the loader and in the hero ("Hello, I'm ...").
     First one is the default. Add or remove freely. */
  greetings: [
    "Hello", "नमस्कार", "Hola", "Bonjour", "こんにちは", "Ciao", "Hallo", "Hello",
  ],

  /* Numbers under the hero. Keep them true.
     These four stats describe Amey overall. NEVER put numbers that belong to
     a single project (model scores, dataset sizes, test counts) here.
     Those live only inside that project's `metrics` in content.js and show
     only on its detail page. */
  stats: [
    { value: "4", label: "projects built" },
    { value: "3", label: "live demos" },
    { value: "3", label: "hackathons in 2026" },
    { value: "7.85", label: "CGPA (first year)" },
  ],

  /* Scrolling strip under the hero */
  marquee: [
    "Python", "LLM integration", "NLP", "RAG + embeddings", "RoBERTa",
    "FastAPI", "scikit-learn", "PyTorch", "Streamlit", "Docker",
    "GitHub Actions", "Sentiment analysis",
  ],

  about: {
    /* 2-3 short paragraphs for the About section.
       The scroll-lit effect lights up each word as you scroll.
       Replace the placeholder text below with your own words. */
    paragraphs: [
      "I fell for AI when I saw a model turn messy feedback into clear signals — sentiment, topics, urgency — without a single hand-written rule. That moment made me want to build systems that understand language at scale, not just demo it.",
      "Since then I have shipped four end-to-end apps: a scheme-matching platform for small businesses, a review-intelligence dashboard, an education-only chatbot, and a 7,000-launch rocket analytics suite with live telemetry. Each one taught me that the model is the easy part; data pipelines, eval, caching, deploy and observability are where products live or die.",
      "I am looking for an AI/ML internship where I can work on real production problems — RAG, eval, latency, data quality — alongside engineers who care about shipping. I write Python daily, I know my way around FastAPI, Streamlit, Docker and CI, and I learn fast when the feedback loop is tight.",
    ],
    note: "", // optional footer note, leave empty to hide
  },

  education: [
    {
      period: "Aug 2025 – May 2029 (expected)",
      school: "VIVA Institute of Technology",
      place: "Virar, Maharashtra",
      degree: "B.E. in CSE (AI & ML), Mumbai University",
      grade: "CGPA 7.85 (first year)",
    },
    {
      period: "2022 – 2024",
      school: "Pace Junior Science College",
      place: "Andheri West, Mumbai",
      degree: "Higher Secondary Certificate (HSC), Maharashtra State Board",
      grade: "73.50% (441/600)",
    },
  ],

  /* ---------------------------------------------------------------
     PROJECTS  -  order here is the order on the site.
     art: "graph" | "bars" | "chat" | "orbit"  (generated artwork)
     links: leave a link out (or "") to hide its button.
     --------------------------------------------------------------- */
  projects: [
    {
      id: "sahayak-udyami",
      title: "Sahayak-Udyami",
      tagline: "Describe your business, get government schemes you qualify for.",
      event: "Smart India Hackathon 2026 · Team NEXORA",
      art: "graph",
      image: "",
      stack: ["React.js", "Flutter", "FastAPI", "PostgreSQL", "LLM/NLP", "RAG + Embeddings"],
      summary:
        "An AI-driven scheme matching platform. It turns a plain-language business description into a structured profile and recommends the schemes that fit, with reasons.",
      bullets: [
        "Converts natural-language business descriptions into structured user profiles with an AI and rule-engine system.",
        "Checks eligibility against verified government scheme data.",
        "Delivers ranked, explainable recommendations with financial comparisons and application guidance.",
      ],
      metrics: [],
      links: { live: "", github: "" },
    },
    {
      id: "reviewiq-ai",
      title: "ReviewIQ AI",
      tagline: "Feedback intelligence dashboard for customer reviews.",
      event: "Personal project",
      art: "bars",
      image: "",
      stack: ["Python", "Streamlit", "RoBERTa", "VADER"],
      summary:
        "A dashboard that reads customer feedback files and tells a team what people feel, what they talk about and what needs attention first.",
      bullets: [
        "Ingests customer feedback from CSV, Excel and TXT files and classifies it by sentiment, topic and urgency.",
        "Combines VADER and a RoBERTa model for sentiment classification and visualises the results for stakeholders.",
        "Deployed live on Streamlit Community Cloud with pinned dependencies and secrets handling.",
      ],
      metrics: [
        { value: "2", label: "sentiment models combined" },
        { value: "3", label: "input file formats" },
      ],
      links: {
        live: "https://reviewiq-ai-5krj36nn4gksfbukeqcuux.streamlit.app/",
        github: "https://github.com/ameygovalkar01/ReviewIQ-Ai",
      },
    },
    {
      id: "classroom-assistant",
      title: "Classroom Assistant",
      tagline: "An education-only AI chatbot that stays on topic.",
      event: "Personal project",
      art: "chat",
      image: "",
      stack: ["Python", "Gemini API", "Streamlit"],
      summary:
        "A chatbot built on the Gemini API that answers education questions and politely declines everything else.",
      bullets: [
        "Integrated the Gemini API into a Python application and configured the model to give limited, appropriate answers on education topics only.",
        "Restricted the assistant to decline off-topic questions (for example, celebrities) and added a test script to check its responses.",
      ],
      metrics: [],
      links: {
        live: "https://rural-classroom-assistant-lgx5g9frwxw62zq5qpmhzj.streamlit.app/",
        github: "https://github.com/ameygovalkar01/rural-classroom-assistant",
      },
    },
    {
      id: "rocket-launch-analysis",
      title: "Global Rocket Launch Analysis",
      tagline: "Success prediction and live telemetry for 7,468 orbital launches.",
      event: "Personal project",
      art: "orbit",
      image: "",
      stack: ["Python", "FastAPI", "scikit-learn", "Docker", "Tailwind CSS", "Plotly", "Leaflet"],
      summary:
        "A full-stack app that analyses every orbital launch since 1957, predicts failure risk, and tracks the ISS and upcoming launches live.",
      bullets: [
        "Built a leak-free Random Forest failure-risk classifier (ROC-AUC 0.874, PR-AUC 0.354) on 7,468 orbital launches from 1957 to 2026, with an ML predictor page that supports what-if scenarios.",
        "Developed a full-stack FastAPI app with no database (CSV data loaded in memory) and 9 vanilla JS pages, including a KPI dashboard, global explorer, agency comparison, launch countdown and a live ISS tracker.",
        "Built a live telemetry proxy that aggregates 7 external space APIs (Launch Library 2, NASA, ISS, SpaceX) with a TTL cache, sliding-window rate limiter and circuit breaker, backed by disk snapshots for offline resilience.",
        "Deployed on Render with GitHub Actions CI running 19 isolated tests and automated snapshot refreshes.",
      ],
      metrics: [
        { value: "0.874", label: "ROC-AUC" },
        { value: "7,468", label: "launches, 1957–2026" },
        { value: "7", label: "external space APIs" },
        { value: "19", label: "CI tests" },
      ],
      links: {
        live: "https://global-rocket-launch-data-analysis-and.onrender.com/",
        github: "https://github.com/ameygovalkar01/global-rocket-launch-data-analysis-and-success-prediction",
      },
    },
  ],

  skills: [
    {
      group: "Languages",
      items: ["Python · intermediate", "JavaScript", "HTML/CSS · basic"],
    },
    {
      group: "AI / ML",
      items: [
        "LLM integration (Gemini API)", "NLP", "RoBERTa", "Sentiment analysis",
        "Semantic similarity", "Random Forest and XGBoost classification",
        "Model evaluation (ROC-AUC, PR-AUC, TimeSeriesSplit CV)",
      ],
    },
    {
      group: "Libraries",
      items: [
        "NumPy", "Matplotlib", "pandas", "scikit-learn", "XGBoost", "PyTorch",
        "Hugging Face Transformers", "sentence-transformers", "VADER", "Altair",
      ],
    },
    {
      group: "Frameworks & tools",
      items: [
        "Streamlit", "FastAPI", "REST APIs", "Docker", "GitHub Actions (CI/CD)",
        "pytest", "Tailwind CSS", "Plotly", "Leaflet", "Render", "Git", "GitHub",
        "Colab", "VS Code",
      ],
    },
  ],

  hackathons: [
    {
      date: "Sep 21, 2026",
      title: "Vighnospark 2.0 Hackathon",
      org: "VighnoTech",
      team: "Team Boolean Bandits",
      note: "Certificate of Participation",
    },
    {
      date: "Sep 7, 2026",
      title: "Datathon with Google Developer Groups",
      org: "GDG On Campus, St. John College of Engineering and Management, Palghar",
      team: "",
      note: "6-hour inter-college hackathon",
    },
    {
      date: "Sep 4, 2026",
      title: "Campus Internal Hackathon for Smart India Hackathon 2026",
      org: "VIVA Institute of Technology",
      team: "Team NEXORA",
      note: "Certificate of Participation",
    },
  ],

  /* ---------------------------------------------------------------
     INTERNSHIPS  -  empty for now, so the section stays hidden.
     When you get one, copy the block below INTO the [ ] and edit it.
     Newest first.

       {
         role: "AI/ML Intern",
         company: "Company name",
         period: "Jun 2027 – Aug 2027",
         location: "Mumbai · Remote",
         summary: "One sentence on what the team does or what you worked on.",
         bullets: [
           "Built X using Y, which improved Z by N%.",
           "Wrote tests / shipped feature / presented to the team.",
         ],
         stack: ["Python", "PyTorch"],
         link: "https://company.com",     // optional, leave "" to skip
       },
     --------------------------------------------------------------- */
  internships: [],

  /* ---------------------------------------------------------------
     CERTIFICATES  -  one block per certificate, newest first.
     file:  optional PDF or image in assets/certificates/. If it is an
            image it becomes the thumbnail. Leave "" for no link.
     image: optional separate thumbnail. Leave "" to auto-generate.
     Delete a block to remove the certificate.
     --------------------------------------------------------------- */
  certificates: [
    {
      title: "Certificate of Participation · Vighnospark 2.0 Hackathon",
      issuer: "VighnoTech",
      date: "Sep 21, 2026",
      file: "",
      image: "",
    },
    {
      title: "Certificate of Participation · Campus Internal Hackathon for SIH 2026",
      issuer: "VIVA Institute of Technology",
      date: "Sep 4, 2026",
      file: "",
      image: "",
    },
  ],
};
