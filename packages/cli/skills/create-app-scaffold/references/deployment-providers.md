# Deployment Provider Options

## Common providers

- `cloudflare`
- `netlify`
- `railway`
- `render`
- `vercel`
- `nitro`

## Usage

```bash
npx @tanstack/cli create app --deployment cloudflare -y
npx @tanstack/cli create app --deployment netlify -y
npx @tanstack/cli create app --deployment vercel -y
```

Deployment providers are exclusive; choose one per scaffold.

## Rsbuild

The `nitro`, `railway`, `render`, `vercel`, and `netlify` deployment ids are
available for full TanStack Start projects with `--build-tool rsbuild`.
These adapters use Nitro's experimental integration and require Node.js
>=22.22 and Rsbuild >=2.3. Cloudflare requires Vite. Router-only projects
do not support deployment adapters.
