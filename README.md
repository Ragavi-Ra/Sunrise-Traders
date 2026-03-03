# Sunrise

Production-ready React application built with Vite, TypeScript, and Tailwind CSS.

## Tech Stack

- **Vite** – Build tool
- **React 18** + **TypeScript** (strict mode)
- **React Router** – Client-side routing with lazy-loaded pages
- **Tailwind CSS** – Utility-first styling (rem/em/%/vh/vw/clamp only, no px)
- **ESLint** + **Prettier** – Code quality and formatting

## Project Structure

```
src/
├── app/           # App shell, routes, providers
├── pages/         # Page components (Home, About, Contact)
├── features/      # Feature modules (e.g. contact)
├── components/    # ui/, layout/, common/
├── hooks/         # Shared hooks
├── services/      # API layer
├── utils/         # Helpers
├── types/         # Global types
├── constants/     # App constants
└── styles/        # globals.css, variables.css
```

## Scripts

- `npm run dev` – Start dev server
- `npm run build` – Production build
- `npm run preview` – Preview production build
- `npm run lint` – Run ESLint
- `npm run lint:fix` – Fix ESLint issues
- `npm run format` – Format with Prettier
- `npm run format:check` – Check formatting

## Path Aliases

Use `@/` for absolute imports, e.g. `@/components/ui/Button`, `@/features/contact`.

## Styling Rules

- No `px`; use `rem`, `em`, `%`, `vh`, `vw`, `clamp()`, `min()`, `max()` only.
- Design tokens in `src/styles/variables.css`.
- Responsive typography via `clamp()` in `globals.css`.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).
