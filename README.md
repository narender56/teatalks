# TeaTalks Site

Promotional website for TeaTalks, a street-level cup advertising network.

## Commands

```bash
npm install
npm run dev
npm run build
npm run lint
npm test
```

## Environment

`NEXT_PUBLIC_SITE_URL` controls canonical URLs for metadata, robots, and sitemap.
It defaults to `http://localhost:3000`.

For production:

```bash
NEXT_PUBLIC_SITE_URL=https://teatalks.co
```

## Structure

- `app/page.tsx` contains the one-page marketing site.
- `app/site-config.ts` keeps founder and contact details configurable.
- `app/robots.ts` and `app/sitemap.ts` provide SEO discovery routes.
- `public/` contains brand assets, QR codes, and `favicon.ico`.
