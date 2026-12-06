# APOLLLO website

A responsive, single-page React and TypeScript website for APOLLLO. The design uses the original `public/APOLLLO.PNG` artwork and its monochrome visual identity.

## Development

Use Node.js 24 and npm. Run these commands from `frontend/`:

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Run `npm run lint` to check the source with ESLint.

## Booking link

Create `.env.local` in this directory and set `VITE_BOOKING_URL` to your full, public booking URL:

```dotenv
VITE_BOOKING_URL=https://example.com/book
```

Restart the dev server after changing it, or rebuild and redeploy for production. Vite embeds this value in the browser bundle at build time. Until configured, the contact section displays “Booking link coming soon.” No inquiries are submitted or stored.

## Production

```sh
npm run build
npm run preview
```

The build command runs TypeScript checks before generating `dist/`. Preview serves that build locally. Deploy the generated `dist` directory to a static hosting service at the domain root (`/`); artwork and icons use root-relative paths. Headline and body fonts load from Google Fonts, with local system fallbacks.

## GitHub Pages

The repository [deployment workflow](../.github/workflows/deploy-pages.yml) uses Node.js 24, installs dependencies with `npm ci`, builds this folder, and deploys only `frontend/dist`. It can be started manually from the Actions tab.

The push trigger currently targets the placeholder branch `RELEASE/XXXX.XX.XX`. To enable automatic deployment from your production branch, replace that value in the workflow and ensure the `github-pages` environment allows deployments from that branch.

In the repository's **Settings → Pages**, select **GitHub Actions** as the deployment source. For the intended custom domain, set **Custom domain** to `www.apolllo.dev` and configure its DNS to point to GitHub Pages. The custom domain serves the app at `/`, which is Vite's default base; do not set the base to `/APOLLLO/` for this domain. The workflow does not include a `CNAME` file.

For the production booking button, add a repository Actions variable named `VITE_BOOKING_URL` under **Settings → Secrets and variables → Actions → Variables**. Set it to your full booking URL and run the deployment again. Local `.env.local` files are not uploaded to GitHub.

See the [repository README](../README.md) for the project overview and source layout.
