# FITBEGIN — Functional Fitness Studio Homepage

## Project Overview
FITBEGIN is a responsive, interactive fitness studio homepage built with **Next.js (App Router)**, **React**, **TypeScript**, and **CSS Modules**. It features a full-width dark athletic hero banner, top trial announcement bar, sticky navigation with mobile drawer, facilities grid, company overview, functional movement pillars, training services, studio gallery, trainer profiles, member testimonials, fitness blog bento grid, interactive FAQ accordion, validated booking/newsletter forms, and a studio footer.

### Key Features
- **Top Announcement Banner & Sticky Navbar:** Dismissible studio trial bar and sticky navigation with active indicator and accessible mobile hamburger menu.
- **Full-Width Hero Banner:** Left-aligned athlete spotlight with smooth edge blending, bold uppercase display typography, subtle zoom/ambient animations, and working **JOIN NOW** and **EXPLORE PROGRAMS** actions.
- **Interactive Modals & Forms:** Client-side validated consultation/trial booking modal (`BespokeModal`) and footer newsletter subscription form.
- **Blog Bento Grid & FAQ Accordion:** Clickable blog article previews, category tag filters, and expandable/collapsible FAQ items.
- **Scroll Animations & Accessibility:** IntersectionObserver-powered reveal animations (`RevealOnScroll`), semantic HTML, keyboard `Escape` handling, and `prefers-reduced-motion` support.
- **Responsive Layout:** Tested across `1440px`, `1024px`, `768px`, `425px`, and `320px` viewports with no horizontal scrolling.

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
Core packages defined in `package.json`:
- **Runtime Dependencies:**
  - `next` — Next.js App Router framework, static generation, font/image optimization
  - `react` & `react-dom` — UI rendering and client state hooks
  - `lucide-react` — UI icon library
- **Development Dependencies:**
  - `typescript` — Static type safety
  - `@types/node`, `@types/react`, `@types/react-dom` — TypeScript definitions
  - `eslint`, `eslint-config-next` — Linting and React Hooks validation

---

## Environment Configuration Details
No private API keys, database credentials, or mandatory `.env` secrets are required to run or build this project.

| Variable | Required | Default | Description |
| :--- | :--- | :--- | :--- |
| `NODE_ENV` | No | `development` / `production` | Managed automatically by `next dev` and `next build` |
| `PORT` | No | `3000` | Optional local server port override (e.g., `npx next start -p 3001`) |

If future backend API integration is added, create a `.env.local` file in the project root (ignored by `.gitignore`) for server-side secrets.

---

## Installation Instructions
1. **Prerequisites:** Install **Node.js** (LTS v18+) and **Git**.
2. **Clone the repository:**
   ```bash
   git clone https://github.com/shalinigunasekar/fitbegin-home.git
   cd fitbegin-home