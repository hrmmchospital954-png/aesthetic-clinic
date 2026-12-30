# GENOME Aesthetic Clinic

Seven-page website for GENOME Center for Aesthetics & Hair Restoration. Visitors can explore treatments, view clinical photos and prepare a WhatsApp consultation request for review before sending.

Built with Astro, TypeScript, Tailwind CSS, GSAP and Lucide.

## Development

Use Node.js 24. Run `npm ci` to install dependencies and `npm run dev` to start Astro.

Run `npm run check && npm run build` before deployment. For layout tests, install Chrome, run `npm run preview -- --host 127.0.0.1 --port 4387` and run `node tests/browser.mjs` in another terminal.

## Launch checklist

- Set `PUBLIC_SITE` (HTTPS origin), `PUBLIC_ADDRESS`, `PUBLIC_EMAIL` and `PUBLIC_WHATSAPP` (international number with country code) in the build environment. The example domain enables `noindex`. WhatsApp defaults to +92 312 5242695.
- Review services and clinical copy in `src/content.ts`. Verify profiles, stories and cases. Confirm patient consent for Home, Hair Restoration and Before & After. The photos document graft placement before healing.
- Check commercial and likeness rights for [Unsplash](https://unsplash.com/license) and [Pexels](https://www.pexels.com/license/) photos. WebP assets live in `src/assets/` and `public/genome.webp`. Only the optional `scripts/optimize-images.mjs` requires local `GENOME Images/` originals.
- Rebuild, verify canonical URLs and the sitemap, then deploy `dist/` to a static host that supports `_redirects`.
