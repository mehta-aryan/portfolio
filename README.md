<div align="center">

# Aryan <em>Mehta</em>

**Software Engineer · Backend & Systems**

`> loading aryan_mehta` · `> init software_engineer` · `> ready_`

A terminal-inspired, magazine-style portfolio built with plain HTML, CSS and JavaScript.<br>
No frameworks. No build step.

[![Live site](https://img.shields.io/badge/live-view_site-ffb454?style=for-the-badge&labelColor=0b0b0c)](https://mehta-aryan.github.io/portfolio)
![HTML5](https://img.shields.io/badge/HTML5-0b0b0c?style=for-the-badge&logo=html5&logoColor=ffb454)
![CSS](https://img.shields.io/badge/CSS-0b0b0c?style=for-the-badge&logo=css&logoColor=ffb454)
![JavaScript](https://img.shields.io/badge/JavaScript-0b0b0c?style=for-the-badge&logo=javascript&logoColor=ffb454)
[![MIT License](https://img.shields.io/badge/license-MIT-ffb454?style=for-the-badge&labelColor=0b0b0c)](LICENSE)

<a href="https://mehta-aryan.github.io/portfolio">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset="assets/preview-light.png">
    <img src="assets/preview-dark.png" alt="Home screen of Aryan Mehta's portfolio, with a section rail and a Vim-style status bar" width="100%">
  </picture>
</a>

</div>

---

## ✨ Features

| | Feature | What it does |
|:-:|---|---|
| 🌗 | **Dark and light themes** | Follows your system setting at first, then remembers your choice |
| ⌨️ | **Command palette** | `Ctrl+K`, `⌘K` or `/` to jump to any section or project, open the resume or switch theme |
| 🖥️ | **Terminal-style navigation** | Vim-like status bar, side rail on wide screens, full-screen menu on phones |
| 🚀 | **Boot sequence** | A short, skippable intro that plays once per session |
| 🧩 | **Project showcase** | 3 featured projects with architecture diagrams, plus 17 more you can filter |
| 📈 | **Live ratings** | CodeChef and Codeforces ratings load from APIs, with saved values as backup |
| 📋 | **Copy email** | One click to copy the contact address |
| ♿ | **Accessible** | Skip link, keyboard navigation, visible focus states and reduced-motion support |

## 🗺️ Sections

| # | Section | Inside |
|:-:|---|---|
| `00` | **Home** | Current role, highlights and resume |
| `01` | **Work** | Redis Server Engine, TermiChat, Campus Lost & Found and 17 more |
| `02` | **Open Source** | 5 merged pull requests from [OSDC Winter of Code 2026](https://woc.osdc.dev/) |
| `03` | **Experience** | Technical Lead at RPH and Data Analytics Intern at InAmigos Foundation |
| `04` | **Wins** | Coding contests, OSDHack'25 and Google Cloud Arcade |
| `05` | **Profiles** | LeetCode, CodeChef, Codeforces and HackerRank |
| `06` | **Skills** | Languages, core subjects, frameworks and tools |
| `07` | **Contact** | Email, GitHub and LinkedIn |

## ⚡ Run Locally

```bash
git clone https://github.com/mehta-aryan/portfolio.git
cd portfolio
```

Open `index.html` in your browser, or serve the folder:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## 📁 Project Structure

```
portfolio/
├── index.html              # Content and markup
├── styles.css              # Design system and responsive layout
├── script.js               # Theme, navigation, filters and live ratings
├── assets/
│   ├── resume.pdf
│   ├── og-preview.png      # Social link preview
│   ├── preview-dark.png    # README screenshots
│   └── preview-light.png
├── LICENSE
└── README.md
```

## 🎨 Customise

| To change | Edit |
|---|---|
| Theme colors | `:root` and `[data-theme="light"]` in `styles.css` |
| Typing text | `textToType` in `script.js` |
| Open source entries | `#open-source` and the "5 merged PRs" tile in `index.html` |
| LeetCode and HackerRank numbers | Profile cards in `index.html` |
| Rating handles | `fetchCodechef` and `fetchCodeforces` in `script.js`, profile links in `index.html` |
| Fallback ratings | `index.html` and `FALLBACK` in `script.js` |
| Project counts | Filter tabs and button in `index.html`, button label in `script.js` |
| Sections | Markup, side rail and mobile menu in `index.html`, `commands` in `script.js` |

> **Adding a project?** Give its `<article>` in `#work` a unique `id`, and the command palette picks it up automatically. For a compact card, set `data-category` too, and add `data-default-visible` to show it before "Show all".

## 📄 License

Released under the [MIT License](LICENSE).

---

<div align="center">

Made by [**Aryan Mehta**](https://github.com/mehta-aryan)

[GitHub](https://github.com/mehta-aryan) · [LinkedIn](https://www.linkedin.com/in/aryan-mehta-swe) · [Email](mailto:aryan.mehta.swe@gmail.com)

</div>
