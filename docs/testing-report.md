# Testing Report

## Functional & Interactive Test Matrix
| ID | Test Case | Expected Result | Status |
| --- | --- | --- | --- |
| T-01 | Theme switcher toggles Night ↔ Day & persists reload | Colors update cleanly via `data-theme` and `localStorage` | Ready to verify in browser |
| T-02 | Project category filters (`AI / ML`, `Web / Database`, `C++ / Systems`) | Grid updates count & matching cards accurately | Ready to verify in browser |
| T-03 | Project search returns zero results | Empty-state card renders with working Reset button | Ready to verify in browser |
| T-04 | Open each of the 5 project case studies | Bootstrap modal displays all 13 sections + diagrams | Ready to verify in browser |
| T-05 | Inline architecture stepper inside project cards | Expands/collapses cleanly; updates `aria-expanded` | Ready to verify in browser |
| T-06 | Invalid `#case/does-not-exist` hash | Shows graceful message instead of crashing | Ready to verify in browser |
| T-07 | Contact form empty/invalid submission | Shows field errors, preserves user input, focuses first invalid field | Ready to verify in browser |
| T-08 | Contact form valid submission | Shows explicit demo-mode notice (no fake "sent") + pre-filled `mailto:` | Ready to verify in browser |
| T-09 | Resume PDF download & preview toggle | Downloads `Muneeb_Ur_Rehman_Resume.pdf`; toggles embedded `<object>` | Ready to verify in browser |
| T-10 | Mobile menu collapse (`<1200px`) | Opens/closes via keyboard and pointer; closes after nav click | Ready to verify in browser |

## Browser & Viewport Coverage Notes
- Target modern browsers: **Google Chrome** and **Microsoft Edge / Firefox** (document exact versions checked before final submission).
- Target viewports: **360 px** (mobile), **768 px** (tablet), and **1280 px** (desktop).

## Known Limitations
- Bootstrap 5.3 CSS/JS and Google Fonts load via CDN; an offline machine falls back gracefully to system fonts (`Georgia`, `Helvetica`, `Consolas`) while local `Headcorps` fonts always load.
- Contact form is intentionally client-side only (demonstration mode) until connected to a server or approved form endpoint.
- Embedded PDF preview relies on browser PDF viewer support, which desktop browsers provide and **mobile browsers (Android/iOS Chrome, Safari) do not**. On mobile the toggle swaps the embed for an "Open Resume / Download PDF" action panel instead of a broken inline viewer; direct Download/Open links remain available everywhere as fallback.
