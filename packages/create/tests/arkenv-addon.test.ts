import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  finalizeAddOns,
  populateAddOnOptionsDefaults,
} from '../src/add-ons.js'
import { createApp } from '../src/create-app.js'
import { createMemoryEnvironment } from '../src/environment.js'
import {
  createApp as createEdgeApp,
  createMemoryEnvironment as createEdgeMemoryEnvironment,
  finalizeAddOns as finalizeEdgeAddOns,
  getFrameworkById as getEdgeFrameworkById,
  populateAddOnOptionsDefaults as populateEdgeAddOnOptionsDefaults,
} from '../src/edge.js'
import { createFrameworkDefinition } from '../src/frameworks/react/index.js'
import { createBundledWorkerManifestLoader } from '../src/generated/worker/bundled-loader.js'
import {
  createMemoryEnvironment as createWorkerMemoryEnvironment,
  createWorkerCreate,
} from '../src/worker.js'

import type { Framework, FrameworkDefinition, Options } from '../src/types.js'

function frameworkFromDefinition(definition: FrameworkDefinition): Framework {
  const { addOns, base, ...framework } = definition

  return {
    ...framework,
    getFiles: () => Promise.resolve(Object.keys(base)),
    getFileContents: (path: string) => Promise.resolve(base[path]),
    getDeletedFiles: () => Promise.resolve([]),
    getAddOns: () => addOns,
  }
}

async function generateArkEnvApp(
  validator?: string,
  routerOnly = false,
  addOnIds = ['arkenv'],
  memory = createMemoryEnvironment('/arkenv-app'),
) {
  const definition = createFrameworkDefinition()
  const framework = frameworkFromDefinition(definition)
  const chosenAddOns = await finalizeAddOns(
    framework,
    'file-router',
    addOnIds,
    'vite',
    routerOnly,
  )
  const targetDir = '/arkenv-app'
  const { environment, output } = memory

  await createApp(environment, {
    projectName: 'arkenv-app',
    targetDir,
    framework,
    mode: 'file-router',
    typescript: true,
    tailwind: true,
    packageManager: 'pnpm',
    git: false,
    install: false,
    intent: false,
    chosenAddOns,
    addOnOptions: {
      ...populateAddOnOptionsDefaults(chosenAddOns),
      ...(validator ? { arkenv: { validator } } : {}),
    },
    includeExamples: true,
    routerOnly,
  } satisfies Options)

  return output
}

beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn(
      async () =>
        new Response(JSON.stringify({ version: '1.0.0' }), { status: 200 }),
    ),
  )
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('ArkEnv add-on', () => {
  it('uses the ArkType Vite plugin by default and keeps the database endpoint off the demo page', async () => {
    const output = await generateArkEnvApp()
    const demo = output.files['src/routes/demo/arkenv.tsx']

    expect(output.files['vite.config.ts']).toContain('arkenv-vite-plugin.ts')
    expect(output.files['arkenv-vite-plugin.ts']).toContain(
      "from '@arkenv/vite-plugin'",
    )
    expect(output.files['src/env.ts']).toContain("from '@arkenv/core'")
    expect(output.files['src/components/Header.tsx']).toContain('/demo/arkenv')
    expect(demo).toContain("host: 'localhost:5432'")
    expect(demo).toContain("protocol: 'postgresql:'")
    expect(demo).not.toContain('new URL')
    expect(demo).not.toContain('url.host')
  })

  it.each(['zod', 'valibot'])(
    'uses the standard Vite plugin for %s',
    async (validator) => {
      const output = await generateArkEnvApp(validator)

      expect(output.files['vite.config.ts']).toContain('arkenv-vite-plugin.ts')
      expect(output.files['arkenv-vite-plugin.ts']).toContain(
        "from '@arkenv/vite-plugin/standard'",
      )
      expect(output.files['src/env.ts']).toContain(
        validator === 'valibot'
          ? "from '@arkenv/standard/valibot'"
          : "from '@arkenv/standard'",
      )
    },
  )

  it('rejects ArkEnv and T3Env before either can write src/env.ts', async () => {
    const memory = createMemoryEnvironment('/arkenv-app')

    await expect(
      generateArkEnvApp(undefined, false, ['arkenv', 't3env'], memory),
    ).rejects.toThrow('Add-ons in the "env" group are mutually exclusive.')
    // `output` is only filled when a run finishes, so check the files themselves.
    expect(memory.environment.exists('/arkenv-app/src/env.ts')).toBe(false)
    expect(memory.environment.exists('/arkenv-app/package.json')).toBe(false)
  })

  it('supports Router-only apps and omits the Start demo', async () => {
    const output = await generateArkEnvApp('arktype', true)

    expect(output.files['src/env.ts']).toContain("from '@arkenv/core'")
    expect(output.files['vite.config.ts']).toContain('arkenv-vite-plugin.ts')
    expect(output.files['arkenv-vite-plugin.ts']).toContain(
      "from '@arkenv/vite-plugin'",
    )
    expect(output.files['src/routes/demo/arkenv.tsx']).toBeUndefined()
    expect(output.files['src/components/Header.tsx']).not.toContain(
      '/demo/arkenv',
    )
  })

  it('rejects out-of-range ports in the Valibot schema', async () => {
    const output = await generateArkEnvApp('valibot')
    const env = output.files['src/env.ts']

    expect(env).toContain('v.minValue(1)')
    expect(env).toContain('v.maxValue(65535)')
  })

  it('renders the validator-specific Vite import on the edge and worker paths', async () => {
    const edgeFramework = getEdgeFrameworkById('react')
    expect(edgeFramework).toBeDefined()
    const edgeAddOns = await finalizeEdgeAddOns(edgeFramework!, 'file-router', [
      'arkenv',
    ])
    const { environment: edgeEnvironment, output: edgeOutput } =
      createEdgeMemoryEnvironment('/arkenv-edge')

    await createEdgeApp(edgeEnvironment, {
      projectName: 'arkenv-edge',
      targetDir: '/arkenv-edge',
      framework: edgeFramework!,
      mode: 'file-router',
      typescript: true,
      tailwind: true,
      packageManager: 'pnpm',
      git: false,
      install: false,
      intent: false,
      chosenAddOns: edgeAddOns,
      addOnOptions: {
        ...populateEdgeAddOnOptionsDefaults(edgeAddOns),
        arkenv: { validator: 'zod' },
      },
      includeExamples: false,
    } satisfies Options)

    expect(edgeOutput.files['vite.config.ts']).toContain('arkenv-vite-plugin.ts')
    expect(edgeOutput.files['arkenv-vite-plugin.ts']).toContain(
      "from '@arkenv/vite-plugin/standard'",
    )

    const workerCreate = createWorkerCreate(createBundledWorkerManifestLoader())
    const workerFramework = await workerCreate.getFrameworkById('react')
    const workerAddOns = await workerCreate.finalizeAddOns(
      workerFramework!,
      'file-router',
      ['arkenv'],
    )
    const { environment: workerEnvironment, output: workerOutput } =
      createWorkerMemoryEnvironment('/arkenv-worker')

    await workerCreate.createApp(workerEnvironment, {
      projectName: 'arkenv-worker',
      targetDir: '/arkenv-worker',
      framework: workerFramework!,
      mode: 'file-router',
      typescript: true,
      tailwind: true,
      packageManager: 'pnpm',
      git: false,
      install: false,
      intent: false,
      chosenAddOns: workerAddOns,
      addOnOptions: {
        ...workerCreate.populateAddOnOptionsDefaults(workerAddOns),
        arkenv: { validator: 'valibot' },
      },
      includeExamples: false,
    } satisfies Options)

    expect(workerOutput.files['vite.config.ts']).toContain('arkenv-vite-plugin.ts')
    expect(workerOutput.files['arkenv-vite-plugin.ts']).toContain(
      "from '@arkenv/vite-plugin/standard'",
    )
  })
})
