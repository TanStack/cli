import { describe, expect, it } from 'vitest'

import { createMemoryEnvironment } from '../src/environment.js'
import { createFrameworkDefinition as createReactFrameworkDefinition } from '../src/frameworks/react/index.js'
import { createFrameworkDefinition as createSolidFrameworkDefinition } from '../src/frameworks/solid/index.js'
import { createTemplateFile } from '../src/template-file.js'

import type { FrameworkDefinition, Options } from '../src/types.js'

async function renderRouterEntries(
  framework: FrameworkDefinition,
  {
    routerOnly = true,
    query = false,
  }: { routerOnly?: boolean; query?: boolean } = {},
) {
  const { environment, output } = createMemoryEnvironment()
  const { base, addOns, ...definition } = framework
  const options: Options = {
    projectName: 'test',
    targetDir: '/test',
    framework: {
      ...definition,
      getFiles: async () => Object.keys(base),
      getFileContents: async (path) => base[path],
      getDeletedFiles: async () => [],
      getAddOns: () => addOns,
    },
    chosenAddOns: query
      ? addOns.filter((addOn) => addOn.id === 'tanstack-query')
      : [],
    addOnOptions: {},
    packageManager: 'pnpm',
    typescript: true,
    tailwind: true,
    mode: 'file-router',
    routerOnly,
    git: false,
    install: false,
    intent: false,
  }
  const templateFile = createTemplateFile(environment, options)

  environment.startRun()
  if (routerOnly) {
    await templateFile('src/main.tsx.ejs', framework.base['src/main.tsx.ejs'])
  }
  await templateFile('src/router.tsx.ejs', framework.base['src/router.tsx.ejs'])
  environment.finishRun()

  return {
    main: output.files['/test/src/main.tsx'],
    router: output.files['/test/src/router.tsx'],
  }
}

async function renderRouterOnlyEntries(
  framework: FrameworkDefinition,
  query = false,
) {
  return renderRouterEntries(framework, { routerOnly: true, query })
}

describe('framework templates', () => {
  it.each([
    ['React', createReactFrameworkDefinition],
    ['Solid', createSolidFrameworkDefinition],
  ])(
    '%s gitignore does not exclude the generated route tree',
    (_, createDefinition) => {
      const framework = createDefinition()

      expect(framework.base._dot_gitignore).not.toContain(
        'src/routeTree.gen.ts',
      )
    },
  )

  it.each([
    ['React', createReactFrameworkDefinition],
    ['Solid', createSolidFrameworkDefinition],
  ])('%s defaults to Vite and offers Rsbuild', (_, createDefinition) => {
    const framework = createDefinition()

    expect(framework.defaultBundler).toBe('vite')
    expect(framework.bundlers?.map((bundler) => bundler.id)).toEqual([
      'vite',
      'rsbuild',
    ])
  })

  it.each([
    [
      'React',
      createReactFrameworkDefinition,
      '@tanstack/react-router',
      "import { getRouter } from './router'",
    ],
    [
      'Solid',
      createSolidFrameworkDefinition,
      '@tanstack/solid-router',
      "import { getRouter } from './router'",
    ],
  ])(
    '%s router-only main uses the shared router factory',
    async (_, createDefinition, routerPackage, getRouterImport) => {
      const { main, router } = await renderRouterOnlyEntries(createDefinition())

      expect(main).toContain(getRouterImport)
      expect(main).toContain(
        `import { RouterProvider } from '${routerPackage}'`,
      )
      expect(main).toContain('const router = getRouter()')
      expect(main).toContain(`<RouterProvider router={router} />`)
      expect(main).not.toContain('createRouter')
      expect(main).not.toContain(`declare module '${routerPackage}'`)
      expect(router).toContain('export function getRouter()')
      expect(router).toContain(`declare module '${routerPackage}'`)
      expect(router).toContain('router: ReturnType<typeof getRouter>')
    },
  )
  it.each([
    ['React', createReactFrameworkDefinition],
    ['Solid', createSolidFrameworkDefinition],
  ])(
    '%s router-only Query uses a browser provider without an SSR dependency',
    async (_, createDefinition) => {
      const { router } = await renderRouterOnlyEntries(createDefinition(), true)
      expect(router).toContain('QueryClientProvider')
      expect(router).toContain('client={context.queryClient}')
      expect(router).not.toContain('react-router-ssr-query')
      expect(router).not.toContain('setupRouterSsrQueryIntegration')
    },
  )

  it.each([
    ['Solid Start', false],
    ['Solid Router-only', true],
  ])(
    '%s with tanstack-query wraps the router in QueryClientProvider',
    async (_, routerOnly) => {
      const framework = createSolidFrameworkDefinition()
      const { router } = await renderRouterEntries(framework, {
        routerOnly,
        query: true,
      })

      expect(router).toContain(
        "import { QueryClientProvider } from '@tanstack/solid-query'",
      )
      expect(router).toContain("import type { JSX } from 'solid-js'")
      expect(router).toContain(
        "import { getContext } from './integrations/tanstack-query/provider'",
      )
      expect(router).toMatch(
        /export function getRouter\(\) \{\s*const context = getContext\(\)\s*const router = createTanStackRouter\(\{\s*routeTree,\s*context,\s*Wrap: \(props: \{ children: JSX\.Element \}\) => \(\s*<QueryClientProvider client=\{context\.queryClient\}>\s*\{props\.children\}\s*<\/QueryClientProvider>\s*\),/,
      )

      const queryAddOn = framework.addOns.find(
        (addOn) => addOn.id === 'tanstack-query',
      )
      expect(
        queryAddOn?.integrations?.some(
          (integration) => integration.type === 'provider',
        ),
      ).toBe(false)
    },
  )

  it('Solid Start without tanstack-query omits QueryClientProvider and Wrap', async () => {
    const { router } = await renderRouterEntries(
      createSolidFrameworkDefinition(),
      {
        routerOnly: false,
        query: false,
      },
    )

    expect(router).not.toContain('QueryClientProvider')
    expect(router).not.toContain('Wrap:')
    expect(router).not.toContain('integrations/tanstack-query/provider')
  })
})
