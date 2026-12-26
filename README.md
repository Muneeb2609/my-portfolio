# Muneeb Ur Rehman | Career-Based Personal Portfolio

A responsive, single-page personal portfolio built with **HTML5, CSS3, JavaScript (ES6+), and Bootstrap 5.3** for the **Web Technologies Individual Project** brief.

- **Student:** Muneeb Ur Rehman (BS Computer Science, 7th Semester, UMT Lahore, expected June or July 2027)
- **Primary Career Pathway:** AI & Machine Learning Engineer (targeting entry-level roles in Lahore)
- **Interests:** Machine Learning, Deep Learning, Computer Vision, LLMs, RAG, LoRA
- **GitHub:** https://github.com/Muneeb2609 *(LinkedIn currently restricted; omitted intentionally)*
- **Visual Style:** Soft dark studio (`#0c0d0f` night mode default) with warm-paper light toggle (`#f3efe6` day mode), teal accent (`#6a9ea5` / `#2f7a84`), custom `Headcorps` display font paired with `Fraunces`, `Newsreader`, `IBM Plex Sans`, and `IBM Plex Mono`.

## Project Structure

```text
muneeb-portfolio/
├── index.html                        # All 12 mandatory modules
├── 404.html                          # Custom not-found page
├── README.md                         # Setup, structure & acknowledgements
├── docs/
│   ├── project-proposal.md           # Deliverable: proposal
│   ├── requirements.md               # Deliverable: modules, FR-01..18, NFR-01..13
│   ├── design-plan.md                # Deliverable: sitemap, wireframes, palette, typography
│   └── testing-report.md             # Deliverable: test checklist & limitations
└── assets/
    ├── css/styles.css                # Studio theme + Bootstrap 5 variable overrides
    ├── js/data.js                    # Structured content (skills, 5 projects, roadmap, journal)
    ├── js/app.js                     # Interactivity, filtering, modals, validation, scrollspy
    ├── fonts/Headcorps-*.woff2       # Local brand typography
    ├── img/                          # Portrait, real dataset frame, 6 training plots & SVG diagrams
    ├── docs/
    │   ├── Muneeb_Ur_Rehman_Resume.pdf
    │   └── model_comparison.csv      # Verified Vehicle Detection benchmark results
    └── favicon.svg
```

## How to Run Locally

No build step or Node.js installation is required.

1. **Direct open:** Double-click `index.html` in any modern browser.
2. **Recommended local server** (for smooth PDF preview and hash routing):
   - Python: `python -m http.server 8000` inside `muneeb-portfolio/`, then open `http://localhost:8000`.
   - VS Code: Use the **Live Server** extension on `index.html`.

## Key Features (12 Brief Modules)

1. Home & Professional Identity (portrait, headline, CTA buttons, resume link, selected work preview)
2. About Me (background, strengths with project evidence, values, honest experience statement)
3. Career Pathway (AI/ML Engineer role, comparison table vs. industry expectations, external refs)
4. Skills & Competencies (descriptive levels, project evidence links, learning & gap lists)
5. Education & Learning Achievements (UMT Lahore, FCC Lahore, coursework mapped to AI/ML)
6. Project Gallery (5 real academic projects, category filter, search, reset, empty state)
7. Project Case Studies (all 13 required sections per project + inline architecture stepper)
8. Career Roadmap (12-month, 4-stage plan with status filters, progress bar, completion criteria)
9. Resume & Profiles (consistent summary, downloadable PDF + embedded preview toggle, honest profiles)
10. Learning Journal (4 original entries with code excerpts & full reader modal)
11. Contact (direct email, copy-to-clipboard, validated truthful client-side demo form)
12. Navigation & Site Utilities (Bootstrap 5 mobile menu, scrollspy, theme toggle, back-to-top, 404 page)

## Deploying Online

You can publish this static folder directly on **GitHub Pages**, **Netlify**, or **Vercel**:
- Commit the contents of `muneeb-portfolio/` to your own GitHub repository.
- Enable GitHub Pages (root branch `/`), or drag-and-drop the folder into Netlify Drop.

## Acknowledgements & External Resources

- **Bootstrap 5.3.3** (jsDelivr CDN): responsive grid, navbar collapse, modals, and utilities.
- **Google Fonts**: `Fraunces`, `Newsreader`, `IBM Plex Sans`, and `IBM Plex Mono`.
- **Headcorps** local webfont files reused from the author's own starting template (`my-portfolio`).
- **Academic project assets**: portrait (`muneeb-ur-rehman-passport.jpeg`), resume PDF (`Muneeb_Ur_Rehman_Resume.pdf`), and `vehicle-sample.jpg` extracted from Muneeb's own Vehicle Detection test dataset (`frame_0001.jpg`).
- **AI Assistance Disclosure (per brief §7.3):** Assisted in refactoring the author's React template into semantic HTML5/CSS3/JS + Bootstrap 5, authoring documentation files, and structuring the 12 mandatory brief modules from the author's real resume and project archives. All content, project details, and code should be reviewed and understood personally by the author before viva submission.
