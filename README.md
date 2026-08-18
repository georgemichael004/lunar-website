# Lunar ERP — Marketing Website

The official public marketing website for **Lunar ERP** — a business management platform built for modern African enterprises.

> **Important Note:** This project intentionally uses **JavaScript** (`.js`, `.jsx`), not TypeScript. No TypeScript files or types should be added.

---

## 🛠 Tech Stack

- **Framework:** Next.js (App Router)
- **Library:** React (Functional components, hooks)
- **Language:** JavaScript (ES6+ / JSX)
- **Styling:** Tailwind CSS + PostCSS
- **Icons:** Lucide React
- **Animation:** Motion
- **Path Aliases:** Configured via `jsconfig.json` (`@/*` -> `./src/*`)

---

## 🎨 Lunar Brand Identity & Color Tokens

| Token | Hex Value | Primary Purpose |
| :--- | :--- | :--- |
| **Lunar Navy** | `#212761` | Headings, hero headers, dark accents, footer |
| **Lunar Green** | `#3EBA7C` | Primary CTAs, active highlights, badges, accents |
| **Lunar Light** | `#F7F7F7` | Neutral section backgrounds, contrast cards |
| **White** | `#FFFFFF` | Primary surface background, card backgrounds |
| **Dark Text** | `#171A2B` | Primary body and title typography |
| **Muted Text** | `#667085` | Subheadings, descriptions, secondary copy |
| **Border** | `#E6E8EF` | Card borders, dividers, inputs |

---

## 📁 Project Structure

```text
lunar-website/
├── public/
│   ├── brand/
│   │   └── lunar-logo.png        # Official Lunar ERP brand logo
│   ├── images/                   # Marketing photography & illustrations
│   ├── screenshots/              # Product UI captures & previews
│   └── icons/                    # Custom brand vectors & icons
├── src/
│   ├── app/
│   │   ├── globals.css           # Tailwind base styles & theme tokens
│   │   ├── layout.js             # Root layout with font optimization & SEO metadata
│   │   └── page.js               # Temporary foundation validation screen
│   ├── components/
│   │   ├── layout/               # Footer and layout shells
│   │   ├── navigation/           # Navbar, MobileMenu
│   │   ├── sections/             # Composite page sections
│   │   ├── ui/                   # Reusable Button, Container, SectionHeading primitives
│   │   └── marketing/            # Hero, Features, Industries, Pricing, FAQ, CTA, etc.
│   ├── config/
│   │   ├── brand.js              # Brand palette and styling constants
│   │   └── site.js               # Global site configuration & SEO defaults
│   ├── data/
│   │   ├── features.js           # Feature catalog data
│   │   ├── industries.js         # Supported industry sectors data
│   │   └── navigation.js         # Header and footer navigation links
│   └── lib/
│       └── utils.js              # UI class merging helper (cn)
├── jsconfig.json                 # Path aliases (@/*)
├── next.config.mjs               # Next.js configuration
├── postcss.config.mjs            # PostCSS configuration
├── package.json                  # Dependencies & scripts
└── README.md
```

---

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the foundation status screen.

### 3. Build for Production

```bash
npm run build
```

### 4. Run Production Build

```bash
npm run start
```

---

## 📋 Development Rules & Guidelines

1. **No TypeScript:** Strictly write standard JavaScript (`.js` and `.jsx`).
2. **Mobile First:** Ensure every UI component looks great on mobile, tablet, and desktop.
3. **Accessibility:** Use semantic HTML (`<button>`, `<header>`, `<footer>`, `<nav>`, `<main>`), proper focus indicators, and alt text.
4. **No Fabricated Content:** Keep placeholders clearly marked until real marketing copy, client logos, or metrics are provided.
