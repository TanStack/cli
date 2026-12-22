import { Elysia, ParseError, ValidationError, t } from 'elysia'

const greetingBody = t.Object({ name: t.String({ minLength: 1, maxLength: 80 }) })

// Cloudflare Workers reject runtime code generation, so use Elysia's dynamic
// mode instead of AOT compilation. It works on every supported host.
export const app = new Elysia({ prefix: '/api/demo/elysia', aot: false }).post(
  '/greet',
  ({ body }) => ({ message: `Hello ${body.name}` }),
  {
    body: greetingBody,
    // The dynamic JSON parser does not wrap malformed JSON in a ParseError.
    async parse({ contentType, request }) {
      if (contentType !== 'application/json') return
      try {
        const value: unknown = await request.json()
        // A falsy parser result makes Elysia try to read the body again.
        if (!value) throw new ValidationError('body', greetingBody, value)
        return value
      } catch (error) {
        if (error instanceof SyntaxError) throw new ParseError()
        throw error
      }
    },
  },
)

export type App = typeof app
