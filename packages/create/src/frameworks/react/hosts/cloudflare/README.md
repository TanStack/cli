## Deploy to Cloudflare Workers

1. Sign in with `npx cf auth login`.
2. Run your package manager's `deploy` script to build and deploy the app.

To upload secrets on the first deploy, build the app and run `npx cf deploy --prebuilt --secrets-file .env`. Keep the secrets file out of version control. To update a secret on an existing Worker, run `npx cf workers secrets update MY_VAR --type secret_text --worker tanstack-start-app`. Use your Worker name if you changed it.

Set public values under `worker.env` in `cloudflare.config.ts`. For KV, D1, R2, and Durable Object bindings, see the [Cloudflare config reference](https://developers.cloudflare.com/cf/projects/cloudflare-config/).
