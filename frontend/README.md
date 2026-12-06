# APOLLLO website

A responsive, single-page React and TypeScript website for APOLLLO. The design uses the original `public/APOLLLO.PNG` artwork and its monochrome visual identity.

## Development

```sh
npm install
npm run dev
```

## Booking link

Copy `.env.example` to `.env.local`, set `VITE_BOOKING_URL` to your full booking URL, and restart the dev server (or rebuild for production). Until configured, the contact section clearly displays “Booking link coming soon.” No inquiries are submitted or stored.

## Production

```sh
npm run build
npm run preview
```

Deploy the generated `dist` directory to a static hosting service. Headline and body fonts load from Google Fonts, with local system fallbacks. No new dependencies are required.

## GitHub Pages

The repository workflow at `.github/workflows/deploy-pages.yml` installs dependencies and builds this folder, then deploys only `frontend/dist`. It runs on pushes to the current production branch, `RELEASE/2026.12.00`, and can also be started manually from the Actions tab. When moving to a new release branch, update the workflow trigger and the `github-pages` environment's allowed deployment branches.

In the repository's **Settings → Pages**, select **GitHub Actions** as the deployment source and keep **Custom domain** set to `www.apolllo.dev`. The custom domain serves the app at `/`, which is Vite's default base; do not set the base to `/APOLLLO/` for this domain. A `CNAME` file is not required for the Actions deployment.

For the production booking button, add a repository Actions variable named `VITE_BOOKING_URL` under **Settings → Secrets and variables → Actions → Variables**. Set it to your full booking URL and run the deployment again. Local `.env.local` files are not uploaded to GitHub.
