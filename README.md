# Dana's Cake Shoppe Storefront

A Next.js storefront and admin system adapted for Dana's Cake Shoppe. The app includes configurable branding, SEO, theme controls, cake and dessert management, inventory, pickup orders, media uploads, and CSV import.

## Local Preview

1. Install dependencies with pnpm.
2. Copy `.env.example` to `.env.local`.
3. Set `ADMIN_PASSWORD`.
4. Use `LOCAL_PREVIEW_MODE=1` when you want to preview pages without a production database.
5. Run the development server and open `http://localhost:3000`.

## Production Setup

Before launch, configure:

- `NEXT_PUBLIC_SITE_URL` with the launch domain.
- `ADMIN_PASSWORD` as a Cloudflare Worker secret.
- A production Postgres database connected through Cloudflare Hyperdrive.
- R2 buckets for uploaded media and OpenNext cache.
- Store settings in the admin area: name, tagline, logos, domain, SEO, location, contact details, inquiry copy, checkout terms, theme, and page copy.

## Database Safety

Use `pnpm db:push` for schema pushes. This command first runs `scripts/guard-database-url.mjs`, which refuses to continue when `DATABASE_URL` is missing, points at a legacy JustChillDC database marker, or does not clearly identify a Dana/local database.

`pnpm db:push:unsafe` bypasses that guard and runs Drizzle directly. It should almost never be used; only run it when you have manually verified the target database and intentionally need to bypass the safety guard.

## Cloudflare Deployment

This project is prepared for Cloudflare Workers through OpenNext.

- `wrangler.jsonc` should be updated with the production domain before launch.
- `open-next.config.ts` configures the OpenNext Cloudflare adapter.
- `public/_headers` defines baseline security headers.
- `.github/workflows/deploy-cloudflare.yml` deploys `main` to Cloudflare after the `CLOUDFLARE_API_TOKEN` GitHub repository secret is added.

Update all placeholder names in `wrangler.jsonc` before deploying.

## White-Label Notes

The neutral fallback copy lives in `src/lib/defaults.ts`. Production storefronts should override those defaults from admin settings and deployment environment variables. Avoid hardcoding brand names, cities, domains, or market-specific legal language outside that file or the admin-managed settings.
