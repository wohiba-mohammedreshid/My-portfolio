# Wohiba Portfolio

A React portfolio built with Vite and Tailwind CSS. The cinematic home experience uses TypeScript, GSAP, Three.js, and React Three Fiber; existing content pages remain in JSX while the app is migrated incrementally.

## Development

```sh
npm install
npm run dev
```

## Contact form

The contact form sends submissions through Formspree. Copy `.env.example` to
`.env.local`, replace `your-form-id` with the ID from your Formspree endpoint,
and restart the Vite server. Until configured, the form reports that it is
unavailable and offers email as a fallback; it does not display a false success.

## Production deployment

Run `npm run build` and deploy the generated `dist` directory to a static host.
For Vercel, the included `vercel.json` routes direct visits to the app entry so
the client-side routes work. Configure `VITE_FORMSPREE_ENDPOINT` in the host
before building. Add a canonical URL and social-sharing image only after
choosing a domain you control and preparing an image.

## Checks

```sh
npm run typecheck
npm run lint
npm run build
npm run test:a11y
```

The accessibility tests start the production preview automatically and check
the home and contact pages with axe. Install the Playwright browser once with
`npx playwright install chromium`.

The 3D hero loads after the initial render, lowers its particle count and pixel ratio on smaller screens, and respects the operating system's reduced-motion preference.
