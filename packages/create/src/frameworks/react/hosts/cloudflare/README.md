## Deploy to Cloudflare Workers

This project uses the Cloudflare Vite plugin (configured in `vite.config.ts`) and `cloudflare.config.ts`:

1. Authenticate: `npx cf auth login`
2. Build and deploy: run the `deploy` script (it builds, then runs `cf deploy --prebuilt`)

For production secrets, list them in a `.env` style file that is not committed and deploy with `cf deploy --prebuilt --secrets-file <path>`. Public (non-secret) values go in `cloudflare.config.ts` under `worker.env`.

KV, D1, R2, and Durable Object bindings are configured in `cloudflare.config.ts`. See https://developers.cloudflare.com/cf/projects/cloudflare-config/.
