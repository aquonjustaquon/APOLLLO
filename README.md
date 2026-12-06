# APOLLLO

The official APOLLLO website: a responsive, single-page site introducing our work with operations teams to connect business systems, automate manual workflows, and build practical internal tools.

The site presents our services, a focused two-week workflow pilot, and a contact section with an optional external booking link.

## Tech stack

- React 19 and TypeScript
- Vite with React Compiler
- CSS with responsive layouts and reduced-motion support
- ESLint for code quality
- GitHub Actions for deployment to GitHub Pages

The application is a static frontend; it has no backend or inquiry storage. Fonts load from Google Fonts with system font fallbacks.

## Local development

Use Node.js 24, matching the deployment workflow, and npm. From the repository root:

```sh
cd frontend
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Commands

Run these commands from `frontend/`:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run lint` | Check the source with ESLint. |
| `npm run build` | Run TypeScript checks and create a production build in `dist/`. |
| `npm run preview` | Preview the production build locally after building. |

## Booking configuration

Create `frontend/.env.local` and set the full URL of your booking page:

```dotenv
VITE_BOOKING_URL=https://example.com/book
```

Restart the development server after changing this value. Production builds embed the URL at build time, so rebuild and redeploy after changing it. `VITE_` variables are exposed to the browser; use only a public booking URL here.

When the variable is unset or empty, the contact section displays “Booking link coming soon.” The site does not submit or store inquiries.

## Project structure

```text
.
├── .github/workflows/deploy-pages.yml  # GitHub Pages deployment
└── frontend/
    ├── public/                       # Brand artwork and icons
    ├── src/
    │   ├── App.tsx                   # Page sections, service copy, and booking link
    │   ├── App.css                   # Page layout and responsive styles
    │   ├── index.css                 # Global styles and fonts
    │   └── main.tsx                  # React entry point
    ├── index.html                    # Page title and metadata
    └── vite.config.ts                # Vite and React Compiler configuration
```

## Deployment

Build with `npm run build` from `frontend/` and deploy `frontend/dist/` to a static host. Assets use root-relative paths, so the current configuration expects the site to be served at `/`.

For GitHub Pages setup, deployment triggers, and the production booking variable, see the [frontend deployment guide](frontend/README.md#github-pages).
