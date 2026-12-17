import { afterEach, describe, expect, it, vi } from 'vitest'
import { finalizeAddOns, populateAddOnOptionsDefaults } from '../src/add-ons.js'
import { computeAttribution } from '../src/attribution.js'
import { createApp } from '../src/create-app.js'
import { createApp as createEdgeApp, getFrameworkById } from '../src/edge.js'
import { createMemoryEnvironment } from '../src/environment.js'
import { createFrameworkDefinition as react } from '../src/frameworks/react/index.js'
import type { DependencyAttribution, Framework } from '../src/types.js'

afterEach(() => vi.unstubAllGlobals())

function nodeFramework(): Framework {
  const { addOns, base, ...definition } = react()
  return {
    ...definition,
    getFiles: async () => Object.keys(base),
    getFileContents: async (path: string) => base[path],
    getDeletedFiles: async () => [],
    getAddOns: () => addOns,
  }
}

async function generate(
  runtime: 'node' | 'edge',
  addOnIds: Array<string>,
  overrides: Record<string, Record<string, unknown>>,
) {
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => new Response(JSON.stringify({ version: '1.0.0' }))),
  )

  const framework =
    runtime === 'edge' ? getFrameworkById('react')! : nodeFramework()
  const run = runtime === 'edge' ? createEdgeApp : createApp
  const chosenAddOns = await finalizeAddOns(framework, 'file-router', addOnIds)
  const defaults = populateAddOnOptionsDefaults(chosenAddOns)
  const targetDir = '/attribution-app'
  const { environment, output } = createMemoryEnvironment(targetDir)
  let addOnDependencies: Array<DependencyAttribution> | undefined

  await run(
    environment,
    {
      projectName: 'attribution-app',
      targetDir,
      framework,
      mode: 'file-router',
      bundler: 'vite',
      typescript: true,
      tailwind: true,
      packageManager: 'npm',
      git: false,
      install: false,
      intent: false,
      chosenAddOns,
      addOnOptions: Object.fromEntries(
        Object.entries(defaults).map(([id, value]) => [
          id,
          { ...value, ...overrides[id] },
        ]),
      ),
    },
    {
      onAddOnDependencies(dependencies) {
        addOnDependencies = dependencies
      },
    },
  )

  return computeAttribution({
    framework,
    chosenAddOns,
    files: output.files,
    addOnDependencies,
  })
}

describe.each(['node', 'edge'] as const)(
  'dependency attribution on %s',
  (runtime) => {
    it('keeps the dependency section contributed by each rendered add-on', async () => {
      const { attributedFiles, dependencies } = await generate(
        runtime,
        ['sentry', 'prisma'],
        {
          prisma: { database: 'sqlite' },
        },
      )
      expect(dependencies.filter(({ name }) => name === 'dotenv-cli')).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ sourceId: 'sentry', type: 'dependency' }),
          expect.objectContaining({
            sourceId: 'prisma',
            type: 'devDependency',
          }),
        ]),
      )

      const manifest = attributedFiles['package.json']
      const dotenvLines = manifest.content
        .split('\n')
        .flatMap((line, index) =>
          line.startsWith('    "dotenv-cli":')
            ? [manifest.lineAttributions[index].sourceId]
            : [],
        )
      expect(dotenvLines).toEqual(['sentry', 'prisma'])
    })

    it('attributes packages from templates with EJS control flow', async () => {
      const { dependencies } = await generate(runtime, ['biome', 'drizzle'], {
        biome: { preset: 'ultracite' },
        drizzle: { database: 'postgresql' },
      })
      const bySource = (id: string) =>
        dependencies
          .filter((dep) => dep.sourceId === id)
          .map(({ name, version, type }) => ({ name, version, type }))

      expect(bySource('biome')).toEqual(
        expect.arrayContaining([
          { name: 'ultracite', version: '8.3.1', type: 'devDependency' },
          { name: '@biomejs/biome', version: '2.6.7', type: 'devDependency' },
        ]),
      )
      expect(bySource('drizzle')).toEqual(
        expect.arrayContaining([
          { name: 'drizzle-orm', version: '^0.45.1', type: 'dependency' },
          { name: 'pg', version: '^8.16.3', type: 'dependency' },
        ]),
      )
      expect(bySource('drizzle').map((dep) => dep.name)).not.toContain('mysql2')
    })

    it('does not credit an add-on for a dependency line another source overrode', async () => {
      const { attributedFiles, dependencies } = await generate(
        runtime,
        ['drizzle'],
        { drizzle: { database: 'postgresql' } },
      )
      const manifest = attributedFiles['package.json']
      const pgIndex = manifest.content
        .split('\n')
        .findIndex((line) => line.startsWith('    "pg":'))
      expect(manifest.lineAttributions[pgIndex].sourceId).toBe('drizzle')

      // Simulate a starter merged last that pins a different pg version.
      const overridden = manifest.content.replace(
        '"pg": "^8.16.3"',
        '"pg": "^8.0.0"',
      )
      expect(overridden).not.toBe(manifest.content)
      const { attributedFiles: after } = await computeAttribution({
        framework:
          runtime === 'edge' ? getFrameworkById('react')! : nodeFramework(),
        chosenAddOns: await finalizeAddOns(
          runtime === 'edge' ? getFrameworkById('react')! : nodeFramework(),
          'file-router',
          ['drizzle'],
        ),
        files: { 'package.json': overridden },
        addOnDependencies: dependencies,
      })
      expect(after['package.json'].lineAttributions[pgIndex].sourceId).not.toBe(
        'drizzle',
      )
    })
  },
)
