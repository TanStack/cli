import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import { format } from 'prettier'
import ts from 'typescript'
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'

import * as edge from '../src/edge.js'
import * as node from '../src/index.js'

import type { Options } from '../src/types.js'

// The CLI renders add-on templates with EJS, while @tanstack/create/edge and
// the worker render them with the compiler in scripts/generate-manifest.mjs.
// Generate each app with both, so whitespace handling can't break the code.
type Renderer = typeof edge | typeof node

const info = JSON.parse(
  readFileSync(
    fileURLToPath(
      new URL(
        '../src/frameworks/react/add-ons/better-auth/info.json',
        import.meta.url,
      ),
    ),
    'utf8',
  ),
)

const orms = [
  { name: 'no ORM', addOns: [] },
  { name: 'Drizzle', addOns: ['drizzle'] },
  { name: 'Prisma', addOns: ['prisma'] },
]

const authFile = 'src/lib/auth.ts'
const demoFile = 'src/routes/demo/better-auth.tsx'

async function generate(
  renderer: Renderer,
  addOns: Array<string>,
  github: string,
) {
  const framework = renderer.getFrameworkById('react')!
  const chosenAddOns = await renderer.finalizeAddOns(framework, 'file-router', [
    'better-auth',
    ...addOns,
  ])
  const addOnOptions = renderer.populateAddOnOptionsDefaults(chosenAddOns)
  addOnOptions['better-auth'] = { ...addOnOptions['better-auth'], github }
  const { environment, output } = renderer.createMemoryEnvironment('/app')

  await renderer.createApp(environment, {
    projectName: 'app',
    targetDir: '/app',
    framework,
    mode: 'file-router',
    typescript: true,
    tailwind: true,
    packageManager: 'npm',
    git: false,
    install: false,
    intent: false,
    chosenAddOns,
    addOnOptions,
    includeExamples: true,
  } satisfies Options)

  return Object.fromEntries(
    Object.entries(output.files).map(([file, contents]) => [
      file.replace(/^\/app\//, ''),
      contents,
    ]),
  )
}

function syntaxErrors(file: string, source: string) {
  const { diagnostics = [] } = ts.transpileModule(source, {
    fileName: file,
    reportDiagnostics: true,
    compilerOptions: { jsx: ts.JsxEmit.Preserve },
  })
  return diagnostics.map((diagnostic) =>
    ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'),
  )
}

const formatLikeTheCli = (source: string) =>
  format(source, {
    semi: false,
    singleQuote: true,
    trailingComma: 'all',
    parser: 'typescript',
  })

describe('Better Auth GitHub sign-in option', () => {
  beforeAll(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn(
        async () =>
          new Response(JSON.stringify({ version: '1.0.0' }), { status: 200 }),
      ),
    )
  })
  afterAll(() => {
    vi.unstubAllGlobals()
  })

  it('defaults to none', () => {
    expect(info.options.github.default).toBe('none')
  })

  for (const orm of orms) {
    for (const github of ['none', 'mockatoo']) {
      // Generating two full apps can exceed the default timeout on a cold start.
      it(`renders github=${github} with ${orm.name} the same through the manifest and EJS`, async () => {
        const manifestApp = await generate(edge, orm.addOns, github)
        const ejsApp = await generate(node, orm.addOns, github)

        for (const file of [authFile, demoFile]) {
          expect(syntaxErrors(file, manifestApp[file])).toEqual([])
          expect(await formatLikeTheCli(manifestApp[file])).toBe(ejsApp[file])
        }
        expect(manifestApp['.env.local']).toBe(ejsApp['.env.local'])
        expect(manifestApp['package.json']).toBe(ejsApp['package.json'])

        const auth = manifestApp[authFile]
        // The demo route is not formatted after rendering, so tags must not
        // leave extra blank lines behind.
        expect(manifestApp[demoFile]).not.toContain('\n\n\n')
        // Every statement keeps its own line.
        expect(auth).toMatch(
          /^import \{ tanstackStartCookies \} from 'better-auth\/tanstack-start'\n/m,
        )
        expect(auth).toMatch(/^export const auth = betterAuth\(\{\n/m)
        expect(auth).toMatch(/\n\}\)\n$/)
        if (orm.addOns.length) {
          expect(auth).toContain(`${orm.addOns[0]}Adapter(`)
        }

        const dependencies = JSON.parse(
          manifestApp['package.json'],
        ).dependencies
        const readme = manifestApp['README.md']

        if (github === 'none') {
          for (const [file, contents] of Object.entries(manifestApp)) {
            if (file === '.cta.json') continue
            expect(contents, file).not.toMatch(/mockatoo|GITHUB_/i)
          }
          expect(auth).toContain('  plugins: [tanstackStartCookies()],\n})')
          expect(manifestApp[demoFile]).not.toContain('GitHub')
          expect(readme).not.toContain('### GitHub sign-in')
          return
        }

        expect(auth).toMatch(
          /^import \{ mockGitHub \} from '@mockatoo\/connect-better-auth'\n/m,
        )
        expect(auth).toMatch(/^const useMockGitHub = import\.meta\.env\.DEV\n/m)
        expect(auth).toContain(
          '  socialProviders: useMockGitHub ? {} : { github },\n',
        )
        expect(auth).toContain(
          '    ...(useMockGitHub ? [mockGitHub(github)] : []),\n',
        )
        expect(auth).toContain('emailAndPassword')
        expect(dependencies['@mockatoo/connect-better-auth']).toBe('^0.3.3')
        expect(manifestApp[demoFile]).toContain("provider: 'github'")
        expect(manifestApp[demoFile]).toContain('Continue with GitHub')
        expect(manifestApp['.env.local']).toMatch(/^GITHUB_CLIENT_ID=$/m)
        expect(manifestApp['.env.local']).toMatch(/^GITHUB_CLIENT_SECRET=$/m)
        expect(readme).toContain('### GitHub sign-in')
      }, 30_000)
    }
  }
})
