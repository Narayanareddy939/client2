# Royal Stone Polishing Services — Website

Static React brochure and WhatsApp enquiry website for **Royal Stone Polishing Services** in Hyderabad, Telangana, India. No backend or database is required.

## Business Details (Centralized in `src/data/site.js`)
- **Name:** Royal Stone Polishing Services
- **Category:** Marble and stone polishing services
- **Phone / WhatsApp:** `7730851757` / `https://wa.me/917730851757`
- **Email:** `royalstonepolishingservices@gmail.com`
- **Address:** H.No. 8-3-229/D/39/1, Venkatgiri, Yousufguda, Hyderabad, Telangana 500045, India
- **Google Business Profile:** `https://share.google/lEuGlCsgPg1Ru4lvb`
- **Google Review Link:** `https://g.page/r/CZlhiiCQu61tEBM/review`
- **Instagram:** `@srinath.nenavath` (`https://www.instagram.com/srinath.nenavath/`)

## Development & Build Scripts
```bash
npm install
npm start         # Local dev server
npm run build     # Production build into ./build (source maps disabled)
npx playwright test
```

## Environment Variables
See `.env.example`:
- `REACT_APP_SITE_URL`: Public HTTPS origin used for canonical URLs (default `https://royal.marblepolishingservices.online`).
- `GENERATE_SOURCEMAP`: Production source maps are disabled by default in `src/craco.config.js`.

## Deployment (Static Hosting — Zero Backend)
Deploy the `build/` output to any HTTPS static host (Cloudflare Pages, Netlify, or Vercel — free tiers supported):
- **Vercel:** Uses `vercel.json` for SPA routing, security headers, and static asset caching.
- **Netlify / Cloudflare Pages:** Uses `netlify.toml`, `public/_redirects`, and `public/_headers`.
- Ensure HTTPS and `www` -> apex (or apex -> `www`) redirect is enabled at the domain DNS/host settings, and submit `/sitemap.xml` in Google Search Console once the live domain is active.
