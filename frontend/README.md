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
