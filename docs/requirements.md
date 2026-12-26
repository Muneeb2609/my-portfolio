# Requirements Document

## Mandatory Modules Implemented (12 / 12)
1. Home and Professional Identity (`#top`)
2. About Me (`#about`)
3. Career Pathway (`#pathway`)
4. Skills and Competencies (`#skills`)
5. Education and Learning Achievements (`#education`)
6. Project Gallery (`#projects`)
7. Project Case Studies (Bootstrap modal + `#case/<id>` deep links)
8. Career Roadmap (`#roadmap`)
9. Resume and Professional Profiles (`#resume`)
10. Learning Journal (`#journal` + reader modal)
11. Contact (`#contact`)
12. Navigation and Site Utilities (sticky navbar, scrollspy, theme toggle, back-to-top, `404.html`)

## Functional Requirements (FR-01 to FR-18)
- **FR-01 to FR-03:** Identity, About Me, and AI/ML Career Pathway are immediately reachable from the top navigation.
- **FR-04 to FR-05:** Skills are grouped into 4 categories with descriptive proficiency tags, evidence links to project case studies, and separate learning/gap lists.
- **FR-06:** Education lists UMT Lahore (BS CS, 2023 to Present, 7th semester, expected June or July 2027) and Forman Christian College (ICS, 2021 to 2022) with transparent certification status and no CGPA shown.
- **FR-07 to FR-09:** 5 individual projects with category filters, keyword search, Reset button, empty state, and 13-part case studies.
- **FR-10:** 12-month roadmap split into 4 stages with status filter and completion bar.
- **FR-11 to FR-12:** Working PDF download + preview toggle (`Muneeb_Ur_Rehman_Resume.pdf`); verified GitHub profile (`https://github.com/Muneeb2609`) and direct email without fake/restricted LinkedIn URLs.
- **FR-13:** 4 original learning journal entries grounded in real source-code challenges.
- **FR-14 to FR-15:** Client-side contact validation preserving user input on failure, explicitly disclosing demo mode (no fake "Message sent").
- **FR-16 to FR-17:** Keyboard-accessible Bootstrap 5 collapse menu, focus states, empty/error/success feedback states, and invalid-hash handling.
- **FR-18:** Static site ready for GitHub Pages / Netlify / Vercel deployment.

## Non-Functional Requirements (NFR-01 to NFR-13)
- **Responsiveness:** Bootstrap 5 grid tested across mobile (`360px`), tablet (`768px`), and desktop (`1280px`).
- **Accessibility:** Skip link, semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`), `aria-current`, `aria-live`, labeled inputs, visible focus outlines, `prefers-reduced-motion`.
- **Privacy & Security:** Phone number kept in downloadable PDF instead of public HTML; no secrets or API keys; HTML escaping on all dynamic renders; `rel="noopener noreferrer"` on external links.
- **Content Integrity:** No fabricated jobs, clients, testimonials, certifications, or accuracy percentages.
