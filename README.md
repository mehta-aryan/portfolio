<div align="center">

# mehta-aryan — Portfolio

<p>
  <img src="https://img.shields.io/badge/Status-Live-22c55e?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white"/>
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black"/>
  <img src="https://img.shields.io/badge/License-MIT-a855f7?style=for-the-badge"/>
</p>

<p>
  A fast, dependency-free portfolio built with a "terminal-native editorial" design system — magazine-style typography and layout with terminal DNA. Includes dark/light themes, vim-style statusline, command palette, scroll animations, and live competitive programming ratings fetched from CodeChef and Codeforces at page load.
</p>

**[View Live →](https://mehta-aryan.github.io/portfolio)**

</div>

---

## Features

### Design System
- **Terminal-native editorial** — Instrument Serif display headings, JetBrains Mono for labels/data, Instrument Sans for body text, all on a dark ink background with a single amber accent
- **Dark / light theme** — toggle via the statusline or command palette; persisted in `localStorage`, defaults from `prefers-color-scheme`, no flash of wrong theme on load
- **Fluid typography** — `clamp()`-based scale at ~1.25 ratio with tight tracking on display sizes
- **Sharp geometry** — 0–2px corners, 1px solid/dashed borders, no shadows, no gradients, no glassmorphism
- **Subtle noise texture** — SVG-based `feTurbulence` overlay on the background
- **Custom `::selection`** color, slim themed scrollbar, visible `:focus-visible` rings in accent color

### Navigation
- **Skip link** — visually hidden `Skip to content` link revealed on `:focus-visible`
- **Vim-style statusline** — fixed bottom bar showing current section, scroll percentage, and theme toggle
- **Section rail** — slim left nav on desktop (≥1280px) with numbered section index (`00`–`06`) and active marker
- **Mobile menu** — focus-trapped full-screen section list triggered from statusline, with real `<button>`s, `aria-expanded`, and Escape-to-close
- **Command palette** — `Ctrl+K` or `/` opens an ARIA combobox jump menu dynamically populated from `#work article[id]`, sections, resume, and theme toggle

### Content Sections
- **Hero** — Software Engineer positioning, large serif name with italic emphasis, typing effect, stat tiles, and CTA buttons with arrow micro-interactions
- **Work** — 3 featured bento cards (Redis, Campus Lost & Found, TermiChat) with flow strips, plus 15 compact filterable cards (6 shown by default with a `"Show all 15 projects"` toggle) with `<details>` expand
- **Experience** — reverse-chronological vertical timeline with leadership, internship, and education entries
- **Wins** — tiered hierarchy: 1st-place cards accented, 2nd/3rd medium, smaller entries as quiet dashed rows
- **Profiles** — LeetCode, CodeChef, Codeforces, HackerRank with large mono rating numbers and shimmer loading state
- **Skills** — three groups (Languages, Data & ML, Systems & Tools) as mono tags
- **Contact** — serif headline, email with copy-to-clipboard, inline SVG social icons

### Live Data
- **CodeChef rating & stars** — fetched on load via `codechef-api.vercel.app` (prioritizing `highestRating` to match Max Rating); retries through `allorigins.win` CORS proxy; star tier calculated client-side
- **Codeforces rating & rank** — fetched from official API; dark-theme-legible rank color shown as a dot, rank text stays legible in theme color
- **Hardcoded fallbacks** — real values in the HTML (not 0), displayed instantly; live data replaces them silently on success without restarting count-up if unchanged

### Motion & Accessibility
- **Scroll reveals** via `IntersectionObserver` with staggered timing
- **Boot-in sequence** — short skippable overlay (`500ms`, dismissible via click or keydown, once per session)
- **Count-up** with single `requestAnimationFrame` function, easing, and animation cancellation
- **All motion disabled** under `prefers-reduced-motion: reduce`
- **Semantic HTML**, modal focus trapping, ARIA combobox command palette, keyboard navigable, contrast ≥ 4.5:1, responsive from 320px
- **JSON-LD Person schema**, canonical URL, Open Graph / Twitter (`summary_large_image`) meta tags, inline SVG favicon

### Responsive
- **≥ 1280px** — section rail visible, 3-column project grid, full statusline
- **768–1279px** — rail hidden, 2-column grids
- **< 768px** — single column, mobile menu in statusline, stacked hero stats/CTAs

---

## Structure

```
portfolio/
├── index.html      ← all content, semantic markup, JSON-LD, OG tags
├── styles.css      ← full design system from :root variables, responsive
├── script.js       ← interactions, theme toggle, command palette, live API fetching
├── assets/
│   └── resume.pdf  ← downloadable resume
├── LICENSE
└── README.md
```

---

## Getting Started

```bash
git clone https://github.com/mehta-aryan/portfolio.git
cd portfolio
```

Open `index.html` directly in any browser — no build step, no dependencies, no server needed.

```bash
# quick one-liner
open index.html          # macOS
xdg-open index.html      # Linux
start index.html         # Windows
```

---

## Customisation

**Theme colors** — edit the CSS custom properties in `:root` and `[data-theme="light"]`:
```css
:root {
    --bg:       #0b0b0c;
    --accent:   #ffb454;
}
[data-theme="light"] {
    --bg:       #f3efe6;
    --accent:   #a63408;
}
```

**Typing text** — one line in `script.js`:
```js
const textToType = 'Your text here';
```

**Ratings** — update the `FALLBACK` object in `script.js` and the `data-target` attributes in `index.html`:
```js
const FALLBACK = {
    codechef:   { rating: 1616, stars: 3 },
    codeforces: { rating: 1243, rank: 'Pupil', color: '#22c55e' },
};
```

---

## Responsive Breakpoints

| Breakpoint | Layout |
|:---|:---|
| ≥ 1280px | Section rail, 3-column project grid, full statusline |
| 768px – 1279px | 2-column grids, rail hidden |
| < 768px | Single column, mobile menu, stacked CTAs |

---

## Roadmap

- [x] **Dark / light mode toggle** — CSS variable swap with theme persistence
- [x] **Project filter tabs** — click a category to filter the projects grid
- [x] **Command palette** — Ctrl+K / slash to jump to sections or projects
- [ ] **GitHub API integration** — auto-fetch pinned repos and inject project cards without touching HTML
- [ ] **LeetCode live stats** — problem count and contest rating via LeetCode public GraphQL API
- [ ] **Codeforces contest history chart** — mini rating graph rendered on a `<canvas>` inside the profile card
- [ ] **CI/CD auto-deploy** — GitHub Actions workflow to deploy to GitHub Pages on every push to `main`

---

## Browser Support

Chrome · Firefox · Safari · Edge · Opera — all modern browsers. No `backdrop-filter` dependency.

---

## License

MIT — see [LICENSE](LICENSE).

---

<div align="center">
  <sub>Built by <a href="https://github.com/mehta-aryan">mehta-aryan</a></sub>
</div>