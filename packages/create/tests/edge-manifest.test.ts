import { describe, expect, it, vi } from 'vitest'

import {
  createApp,
  createMemoryEnvironment,
  finalizeAddOns,
  getAllAddOns,
  getFrameworkById,
  populateAddOnOptionsDefaults,
} from '../src/edge.js'
import { getAllAddOns as getAllNodeAddOns } from '../src/add-ons.js'
import { createFrameworkDefinition as createReactFrameworkDefinition } from '../src/frameworks/react/index.js'
import { createFrameworkDefinition as createSolidFrameworkDefinition } from '../src/frameworks/solid/index.js'

import type {
  AddOn,
  Framework,
  FrameworkDefinition,
  Options,
} from '../src/types.js'

function frameworkFromDefinition(definition: FrameworkDefinition): Framework {
  const { addOns, base, ...rest } = definition

  return {
    ...rest,
    getFiles: () => Promise.resolve(Object.keys(base)),
    getFileContents: (path: string) => Promise.resolve(base[path]),
    getDeletedFiles: () => Promise.resolve([]),
    getAddOns: () => addOns,
  }
}

async function materializeFiles(bundle: {
  getFiles: () => Promise<Array<string>>
  getFileContents: (path: string) => Promise<string>
}) {
  const files: Record<string, string> = {}
  for (const file of (await bundle.getFiles()).sort()) {
    files[file] = await bundle.getFileContents(file)
  }
  return files
}

async function materializeAddOn(addOn: AddOn) {
  const {
    getFiles: _getFiles,
    getFileContents: _getFileContents,
    getDeletedFiles: _getDeletedFiles,
    files: _files,
    deletedFiles: _deletedFiles,
    ...metadata
  } = addOn

  return JSON.parse(
    JSON.stringify({
      ...metadata,
      files: await materializeFiles(addOn),
      deletedFiles: (await addOn.getDeletedFiles()).sort(),
    }),
  )
}

async function materializeAddOns(addOns: Array<AddOn>) {
  const materialized = await Promise.all(addOns.map(materializeAddOn))
  return materialized.sort((a, b) => a.id.localeCompare(b.id))
}

describe('@tanstack/create/edge manifest', () => {
  it.each([
    ['react', createReactFrameworkDefinition],
    ['solid', createSolidFrameworkDefinition],
  ])('matches the Node-scanned %s framework catalog', async (frameworkId, scan) => {
    const nodeDefinition = scan()
    const nodeFramework = frameworkFromDefinition(nodeDefinition)
    const edgeFramework = getFrameworkById(frameworkId)

    expect(edgeFramework).toBeDefined()
    expect(edgeFramework?.id).toBe(nodeDefinition.id)
    expect(edgeFramework?.name).toBe(nodeDefinition.name)
    expect(edgeFramework?.description).toBe(nodeDefinition.description)
    expect(edgeFramework?.version).toBe(nodeDefinition.version)
    expect(edgeFramework?.bundlers).toEqual(nodeDefinition.bundlers)
    expect(edgeFramework?.defaultBundler).toBe(nodeDefinition.defaultBundler)
    expect(edgeFramework?.supportedModes).toEqual(nodeDefinition.supportedModes)
    expect(edgeFramework?.basePackageJSON).toEqual(
      nodeDefinition.basePackageJSON,
    )
    expect(edgeFramework?.optionalPackages).toEqual(
      nodeDefinition.optionalPackages,
    )
    expect(await materializeFiles(edgeFramework!)).toEqual(nodeDefinition.base)
    expect(await materializeAddOns(edgeFramework!.getAddOns())).toEqual(
      await materializeAddOns(nodeFramework.getAddOns()),
    )
  })

  it('renders an Rsbuild deployment from the edge manifest', async () => {
    try {
      vi.stubGlobal(
        'fetch',
        vi.fn(
          async () =>
            new Response(JSON.stringify({ version: '1.0.0' }), {
              status: 200,
            }),
        ),
      )

      const framework = getFrameworkById('solid')
      const { environment, output } = createMemoryEnvironment()

      await createApp(environment, {
        projectName: 'rsbuild-app',
        targetDir: '/rsbuild-app',
        framework: framework!,
        mode: 'file-router',
        bundler: 'rsbuild',
        typescript: true,
        tailwind: true,
        packageManager: 'pnpm',
        git: false,
        install: false,
        intent: false,
        chosenAddOns: await finalizeAddOns(framework!, 'file-router', ['netlify'], 'rsbuild'),
        addOnOptions: {},
        includeExamples: false,
      } satisfies Options)

      expect(output.files).toHaveProperty('/rsbuild-app/rsbuild.config.ts')
      expect(output.files).not.toHaveProperty('/rsbuild-app/vite.config.ts')
      expect(output.files['/rsbuild-app/rsbuild.config.ts']).toContain("nitro({ preset: 'netlify' })")
      expect(JSON.parse(output.files['/rsbuild-app/package.json']).dependencies.nitro).toBe('3.0.261211-rc')
      expect(output.files['/rsbuild-app/netlify.toml']).toContain('publish = "dist"')
      expect(JSON.parse(output.files['/rsbuild-app/.cta.json']).bundler).toBe(
        'rsbuild',
      )
    } finally {
      vi.unstubAllGlobals()
    }
  })

  it.each(['react', 'solid'])('keeps Cloudflare out of the %s Rsbuild edge catalog', async (id) => {
    const framework = getFrameworkById(id)!
    expect(getAllAddOns(framework, 'file-router', 'rsbuild').map((addOn) => addOn.id))
      .not.toContain('cloudflare')
    await expect(finalizeAddOns(framework, 'file-router', ['cloudflare'], 'rsbuild'))
      .rejects.toThrow('is not supported')
  })

  it('returns the same React add-ons as the Node filesystem-backed path', () => {
    const nodeFramework = frameworkFromDefinition(createReactFrameworkDefinition())
    const edgeFramework = getFrameworkById('react')

    expect(edgeFramework).toBeDefined()
    expect(getAllAddOns(edgeFramework!, 'file-router').map((addOn) => addOn.id))
      .toEqual(
        getAllNodeAddOns(nodeFramework, 'file-router').map((addOn) => addOn.id),
      )
  })

  it('generates a React app from the manifest-backed catalog', async () => {
    try {
      vi.stubGlobal(
        'fetch',
        vi.fn(async () => {
          return new Response(JSON.stringify({ version: '1.0.0' }), {
            status: 200,
          })
        }),
      )

      const framework = getFrameworkById('react')
      expect(framework).toBeDefined()

      const featureIds = getAllAddOns(framework!, 'file-router').map(
        (addOn) => addOn.id,
      )
      expect(featureIds).toContain('tanstack-query')
      expect(featureIds).toContain('clerk')
      expect(featureIds).toContain('cloudflare')

      const chosenAddOns = await finalizeAddOns(framework!, 'file-router', [
        'tanstack-query',
        'clerk',
        'cloudflare',
        'biome',
      ])
      const addOnOptions = populateAddOnOptionsDefaults(chosenAddOns)
      const { environment, output } = createMemoryEnvironment('/worker-app')

      await createApp(environment, {
        projectName: 'worker-app',
        targetDir: '/worker-app',
        framework: framework!,
        mode: 'file-router',
        typescript: true,
        tailwind: true,
        packageManager: 'pnpm',
        git: false,
        install: false,
        intent: false,
        chosenAddOns,
        addOnOptions,
        includeExamples: false,
      } satisfies Options)

      const packageJSON = JSON.parse(output.files['package.json'])

      expect(packageJSON.scripts.dev).toBe('vite dev --port 3000')
      expect(packageJSON.scripts.deploy).toBe(
        'pnpm run build && cf deploy --prebuilt',
      )
      expect(packageJSON.dependencies).toHaveProperty('@tanstack/react-start')
      expect(packageJSON.dependencies).toHaveProperty('@tanstack/react-query')
      expect(packageJSON.dependencies).toHaveProperty(
        '@clerk/tanstack-react-start',
      )
      expect(packageJSON.devDependencies).toHaveProperty('cf')
      expect(packageJSON.devDependencies).not.toHaveProperty('wrangler')
      expect(output.files['cloudflare.config.ts']).toContain('tanstack-start-app')
      expect(output.files['wrangler.jsonc']).toBeUndefined()
      expect(output.files['.env.example']).toContain(
        'VITE_CLERK_PUBLISHABLE_KEY=',
      )
      expect(output.files['src/routes/index.tsx']).toContain('createFileRoute')
    } finally {
      vi.unstubAllGlobals()
    }
  })
})
