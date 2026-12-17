import { afterEach, describe, expect, it, vi } from 'vitest'
import { finalizeAddOns, populateAddOnOptionsDefaults } from '../src/add-ons.js'
import { computeAttribution } from '../src/attribution.js'
import { createApp } from '../src/create-app.js'
import { createMemoryEnvironment } from '../src/environment.js'
import { createFrameworkDefinition as react } from '../src/frameworks/react/index.js'
import type { Framework, Options } from '../src/types.js'

afterEach(() => vi.unstubAllGlobals())

async function generate(addOnIds: Array<string>, addOnOptions: Record<string, Record<string, unknown>>) {
  vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ version: '1.0.0' }))))
  const { addOns, base, ...definition } = react()
  const framework = {
    ...definition,
    getFiles: async () => Object.keys(base),
    getFileContents: async (path: string) => base[path],
    getDeletedFiles: async () => [],
    getAddOns: () => addOns,
  } as Framework
  const chosenAddOns = await finalizeAddOns(framework, 'file-router', addOnIds)
  const defaults = populateAddOnOptionsDefaults(chosenAddOns)
  const { environment, output } = createMemoryEnvironment()
  await createApp(environment, {
    projectName: 'attribution-app', targetDir: '/attribution-app', framework, mode: 'file-router',
    bundler: 'vite', typescript: true, tailwind: true, packageManager: 'npm',
    git: false, install: false, intent: false, chosenAddOns,
    addOnOptions: Object.fromEntries(Object.entries(defaults).map(([id, value]) => [id, { ...value, ...addOnOptions[id] }])),
  } as Options)
  const files = Object.fromEntries(
    Object.entries(output.files).map(([path, content]) => [path.replace('/attribution-app/', ''), content]),
  )
  return computeAttribution({ framework, chosenAddOns, files })
}

describe('dependency attribution', () => {
  it('attributes packages from templates with EJS control flow', async () => {
    const { dependencies } = await generate(['biome', 'drizzle'], {
      biome: { preset: 'ultracite' },
      drizzle: { database: 'postgresql' },
    })
    const bySource = (id: string) =>
      dependencies.filter((dep) => dep.sourceId === id).map(({ name, version, type }) => ({ name, version, type }))

    expect(bySource('biome')).toEqual(expect.arrayContaining([
      { name: 'ultracite', version: '8.3.1', type: 'devDependency' },
      { name: '@biomejs/biome', version: '2.6.7', type: 'devDependency' },
    ]))
    expect(bySource('drizzle')).toEqual(expect.arrayContaining([
      { name: 'drizzle-orm', version: '^0.45.1', type: 'dependency' },
      { name: 'pg', version: '^8.16.3', type: 'dependency' },
    ]))
    expect(bySource('drizzle').map((dep) => dep.name)).not.toContain('mysql2')
  })
})
