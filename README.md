# FITBEGIN — Functional Fitness Studio Homepage

## Project Overview
FITBEGIN is a responsive, interactive fitness studio homepage built with **Next.js (App Router)**, **React**, **TypeScript**, and **CSS Modules**. It combines a bold, high-contrast athletic hero banner with clean modular sections covering studio facilities, company mission, functional movement science, training programs, club gallery, trainers, member testimonials, fitness blog bento grid, an interactive FAQ accordion, and a studio footer.

### Key Features
- **Top Announcement Banner & Sticky Navbar:** Dismissible studio trial bar and sticky navigation with active link state and a mobile hamburger drawer.
- **Full-Width Hero Banner:** Left-aligned athlete spotlight with smooth edge blending, bold uppercase display typography, subtle zoom/ambient animations, and working **JOIN NOW** and **EXPLORE PROGRAMS** actions.
- **Interactive Modals & Forms:** Validated consultation/trial booking modal (`BespokeModal`) triggered from CTAs, service cards, and trainer cards, plus a validated newsletter subscription form in the footer.
- **Blog Bento Grid & FAQ Accordion:** Clickable blog article previews, category tag filter pills, and expandable/collapsible FAQ items.
- **Scroll Animations & Accessibility:** IntersectionObserver-powered reveal animations (`RevealOnScroll`), semantic HTML, keyboard `Escape` support, and `prefers-reduced-motion` support.
- **Responsive Design:** Tested across `1440px`, `1024px`, `768px`, `425px`, and `320px` viewports with zero horizontal overflow.

---

## Technology Used
- **Framework:** Next.js 16 (App Router, Turbopack)
- **UI Library:** React
- **Language:** TypeScript
- **Styling:** CSS Modules & CSS Custom Properties (`app/globals.css`)
- **Fonts:** `Plus Jakarta Sans` and `Inter` via `next/font/google`
- **Icons:** `lucide-react`
- **Image Optimization:** `next/image`
- **Linting:** ESLint (`eslint-config-next`)

---

## Dependencies
Core packages (see `package.json` for exact installed versions):
- **Runtime Dependencies:**
  - `next` — React full-stack framework (App Router, image/font optimization, static generation)
  - `react` & `react-dom` — Component rendering and hooks
  - `lucide-react` — Crisp UI icons
- **Development Dependencies:**
  - `typescript` — Static type checking
  - `@types/node`, `@types/react`, `@types/react-dom` — TypeScript type definitions
  - `eslint`, `eslint-config-next` — Code quality and React Hooks linting

---

## Installation Instructions
1. **Prerequisites:** Install **Node.js** (LTS v18+ recommended) and **Git**.
2. **Clone the repository:**
   ```bash
   git clone <YOUR_GITHUB_REPOSITORY_URL>
   cd fitbegin-home