# Dana Cake Cloudflare Migration

This copy is prepared for Cloudflare Workers using the OpenNext Cloudflare adapter. Cloudflare currently recommends Workers/OpenNext for full-stack Next.js apps; Pages is only the right fit for static exports.

## What changed

- Added `@opennextjs/cloudflare`, `wrangler`, OpenNext scripts, `wrangler.jsonc`, and `open-next.config.ts`.
- Added static asset cache headers in `public/_headers`.
- Removed the Replit-specific object storage sidecar path and migrated media uploads to an R2 binding named `MEDIA_BUCKET`.
- Kept existing stored media URL shapes, so `/api/storage/objects/...` and `/api/storage/public/...` still work.
- Added Hyperdrive support: local development can use `DATABASE_URL`; deployed Workers can use the `HYPERDRIVE` binding.

## Cloudflare resources to create

1. Worker: `dana-cake-storefront`
2. Production custom domain: `danascakeshoppe.com` and `www.danascakeshoppe.com`
3. Temporary preview domain: `dana-cake.prodgt.com`
4. R2 bucket for media: `dana-cake-media`
5. R2 bucket for Next incremental cache: `dana-cake-next-cache`
6. New Neon project/database for Dana Cake Shoppe
7. Hyperdrive config connected to the Dana Cake Neon database
8. Resend sender domain or approved sender address for Dana Cake Shoppe
9. Worker secrets:
   - `ADMIN_PASSWORD`
   - Optional direct `DATABASE_URL` only if you are not using Hyperdrive

After you create the Dana Cake Hyperdrive config, replace the existing `HYPERDRIVE` id in `wrangler.jsonc` with the new Dana Cake id.
The canonical production URL is configured as `https://www.danascakeshoppe.com`.

## Commands

```bash
npm install
npm run db:push
npm run preview
npm run deploy
```

Use `npm run preview` before production deploy because it runs the app in the Workers runtime, which catches issues that plain `next dev` can miss.

## Still not launch-complete

- Contact form still logs submissions until an email/Slack/Twilio integration is wired.
- Newsletter still logs signups until Mailchimp or another provider is wired.
- Order confirmation emails are still TODO.
- The single `ADMIN_PASSWORD` model is okay for one owner/admin, but not ideal for multi-staff.
- Create separate Dana Cake Cloudflare, Neon, R2, Hyperdrive, and Resend resources before production launch. Do not reuse legacy production databases or media buckets.
