import { Elysia, ParseError, t } from 'elysia'

// Cloudflare Workers reject runtime code generation, so use Elysia's dynamic
// mode instead of AOT compilation. It works on every supported host.
export const app = new Elysia({ prefix: '/api/demo/elysia', aot: false }).post(
  '/greet',
  ({ body }) => ({ message: `Hello ${body.name}` }),
  {
    body: t.Object({ name: t.String({ minLength: 1, maxLength: 80 }) }),
    // The dynamic JSON parser does not wrap malformed JSON in a ParseError.
    async parse({ contentType, request }) {
      if (contentType !== 'application/json') return
      try {
        return await request.json()
      } catch (error) {
        if (error instanceof SyntaxError) throw new ParseError()
        throw error
      }
    },
  },
)

export type App = typeof app
