# Aryan Mehta: Portfolio

My personal portfolio, built with plain HTML, CSS and JavaScript. It has a terminal-inspired, magazine-style design, with no frameworks and no build step.

**[View it live](https://mehta-aryan.github.io/portfolio)**

## Features

- **Dark and light themes:** follows your system setting at first, then remembers your choice.
- **Command palette:** press `Ctrl+K` or `/` to jump to any section or project.
- **Terminal-style navigation:** a Vim-like status bar, a side rail on wide screens and a full-screen menu on phones.
- **Project showcase:** 3 featured projects and 17 more that you can filter by category.
- **Live ratings:** CodeChef and Codeforces ratings load from their APIs, with saved values if a request fails.
- **Accessible:** skip link, keyboard navigation, visible focus states and reduced-motion support.
- **Responsive:** works on desktop, tablet and mobile.

## Sections

Home, Work, Experience, Wins, Profiles, Skills and Contact.

## Project Structure

```
portfolio/
├── index.html      # Content and markup
├── styles.css      # Design system and responsive layout
├── script.js       # Theme, navigation, filters and live ratings
├── assets/
│   └── resume.pdf
├── LICENSE
└── README.md
```

## Run Locally

```bash
git clone https://github.com/mehta-aryan/portfolio.git
cd portfolio
```

Then open `index.html` in your browser.

## Customise

| To change | Edit |
|-----------|------|
| Theme colors | `:root` and `[data-theme="light"]` in `styles.css` |
| Typing text | `textToType` in `script.js` |
| Rating handles | `fetchCodechef` and `fetchCodeforces` in `script.js` |
| Fallback ratings | `index.html` and `FALLBACK` in `script.js` |
| Project counts | Filter tabs and button in `index.html`, button label in `script.js` |

## License

Released under the [MIT License](LICENSE).

---

Made by [Aryan Mehta](https://github.com/mehta-aryan)
