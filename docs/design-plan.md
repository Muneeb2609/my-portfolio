# Design Plan

## Sitemap (Single-Page + 404)
- `index.html`
  - `#top`: Home & Professional Identity
  - `#about`: About Me
  - `#pathway`: Career Pathway & Industry Comparison Table
  - `#skills`: Skills, Evidence Links, Currently Learning & Priority Gaps
  - `#education`: Academic Timeline
  - `#projects`: Project Gallery (Filter + Search + Inline Architecture) → `#case/<id>` Modal
  - `#roadmap`: 12-Month Career Roadmap
  - `#resume`: Resume Summary, Download & Embedded Preview
  - `#journal`: Learning Journal → Entry Reader Modal
  - `#contact`: Direct Email, Validated Demo Form & Footer
- `404.html`: Styled fallback route

## Color Palette
| Token | Night Mode (Default) | Day Mode |
| --- | --- | --- |
| `--bg` | `#0c0d0f` | `#f3efe6` |
| `--bg-elevated` | `#14171c` | `#e8e2d6` |
| `--text` | `#e8e4dc` | `#1c1e22` |
| `--text-muted` | `#a6a197` | `#524f49` |
| `--accent` | `#6a9ea5` | `#2f7a84` |
| `--hover` | `#8bb8be` | `#24636b` |

## Typography
- **Brand Wordmark:** `Headcorps` (local WOFF2, Regular + Stencil)
- **Headings:** `Fraunces` (display serif)
- **Intro / Editorial Summary:** `Newsreader`
- **Body Copy:** `IBM Plex Sans`
- **Eyebrows, Tags, Nav & Code:** `IBM Plex Mono`

## Wireframe Layout Approach
- **Desktop (`≥1200px`):** Sticky single-row navbar; 2-column hero (intro left, framed portrait right); 2-column card grids for About, Skills, Projects, Roadmap, and Journal.
- **Tablet (`768px`):** Collapsed navbar toggle; balanced 2-column sections where readable, full-width tables with horizontal scroll wrapper.
- **Mobile (`360px`):** Stacked portrait-above-copy hero, single-column cards, touch-friendly buttons (`min-height: 2.65rem`), zero horizontal overflow.
