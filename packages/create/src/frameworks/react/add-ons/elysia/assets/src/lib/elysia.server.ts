import { Elysia, t } from 'elysia'

// Cloudflare Workers reject runtime code generation, so use Elysia's dynamic
// mode instead of AOT compilation. It works on every supported host.
export const app = new Elysia({ prefix: '/api/demo/elysia', aot: false }).post(
  '/greet',
  ({ body }) => ({ message: `Hello ${body.name}` }),
  { body: t.Object({ name: t.String({ minLength: 1, maxLength: 80 }) }) },
)

export type App = typeof app
