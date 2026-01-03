Deployment guide — MicroLife 2D demo

Build locally

1. Install deps: `npm install`
2. Build: `npm run build`
3. Preview locally: `npm run preview` (serves `dist`)

Netlify

- Create site from Git and set build command `npm run build` and publish dir `dist`.
- Optionally add environment variables and domain.
- Use `netlify.toml` to configure build and redirects (provided).

Vercel

- Import project in Vercel (or connect GitHub) and let it detect `npm run build`.
- Use `vercel.json` for SPA routing (provided).

Hosting tips
- Ensure `public/_redirects` exists with `/* /index.html 200` for SPA routing on Netlify.
- Use Brotli/Gzip compression provided by hosting provider.
- Use lazy-loading for large assets; keep initial bundle < 150KB if possible.
