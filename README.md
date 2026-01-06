# SaaS Dashboard Starter

A minimal Vite + React (JavaScript) starter for a SaaS admin dashboard. This scaffold focuses on clean, component-driven UI using CSS Modules and design tokens so you can quickly build and showcase a polished front-end project.

What you'll find here
- Vite + React (JS) app entry and routing
- Example pages: Login and Dashboard (charts + layout)
- Small component set with CSS Modules: Header, Sidebar, Button
- Design tokens in `src/styles/tokens.css` (theme ready)
- React Query integrated (client setup) and Recharts for charts

Quick start (PowerShell)

```powershell
cd d:/CP/Portfolio-projects/saas-dashboard-starter
npm install
npm run dev
```

Available scripts
- `npm run dev` — start dev server (Vite)
- `npm run build` — build production bundle
- `npm run preview` — preview production build locally
- `npm run lint` — run ESLint (if configured)
- `npm run format` — run Prettier (if configured)

Project structure (important files)
- `src/main.jsx` — app entry, React Query provider, Router
- `src/App.jsx` — layout and routes
- `src/pages/Dashboard.jsx` — sample charts (Recharts)
- `src/pages/Login.jsx` — basic login form UI
- `src/components/*` — component folder with CSS Modules
- `src/styles/tokens.css` — CSS variables (light/dark)

Recommended next steps (to make this portfolio-ready)
- Add MSW (Mock Service Worker) so components/pages work without a backend.
- Add Storybook and create stories for each component.
- Add unit tests (Jest + React Testing Library) and 1 E2E test (Playwright/Cypress).
- Add CI (GitHub Actions) to run lint/tests and deploy previews.
- Improve accessibility (a11y): keyboard nav, ARIA, color contrast checks.
- Add a deploy (Vercel/Netlify) and include the live demo link in your portfolio.

Notes
- This starter intentionally uses plain JavaScript (no TypeScript) and custom CSS to highlight raw front-end skills.
- Auth is stubbed; replace with your auth solution (Auth0, Clerk, or a backend JWT flow) if needed.



