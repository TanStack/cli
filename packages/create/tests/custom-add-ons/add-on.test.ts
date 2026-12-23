import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fs, vol } from 'memfs'

import { camelCase, initAddOn } from '../../src/custom-add-ons/add-on.js'
import {
  createAppOptionsFromPersisted,
  runCreateApp,
} from '../../src/custom-add-ons/shared.js'
import { createMemoryEnvironment } from '../../src/environment.js'
import {
  __testClearFrameworks,
  __testRegisterFramework,
} from '../../src/frameworks.js'

import type { PersistedOptions } from '../../src/config-file.js'
import type { Options } from '../../src/types.js'

vi.mock('node:fs', () => fs)
vi.mock('node:fs/promises', () => fs.promises)

beforeEach(() => {
  vol.reset()
})

describe('camelCase', () => {
  it('should convert a string to camel case', () => {
    expect(camelCase('test-case')).toBe('TestCase')
    expect(camelCase('demo.test-case')).toBe('DemoTestCase')
    expect(camelCase('demo/test-case')).toBe('DemoTestCase')
    expect(camelCase('demo/test/case')).toBe('DemoTestCase')
  })
})

describe('initAddOn', () => {
  it('should extract only what changed since the project was generated', async () => {
    const routeFile = (path: string) =>
      `import { createFileRoute } from '@tanstack/react-router'\n\nexport const Route = createFileRoute('${path}')({ component: () => null })\n`
    const frameworkFiles: Record<string, string> = {
      'src/routes/index.tsx': routeFile('/'),
      'src/styles.css': 'body {}\n',
      'src/utils.ts': 'export const value = 1\n',
    }
    __testClearFrameworks()
    __testRegisterFramework({
      id: 'test',
      name: 'Test',
      description: 'Test',
      version: '1.0.0',
      getFiles: () => Promise.resolve(Object.keys(frameworkFiles)),
      getFileContents: (path) => Promise.resolve(frameworkFiles[path]),
      getDeletedFiles: () => Promise.resolve([]),
      getAddOns: () => [],
      basePackageJSON: { scripts: {}, dependencies: {}, devDependencies: {} },
      optionalPackages: {},
      supportedModes: {
        'file-router': {
          displayName: 'File Router',
          description: 'File Router',
          forceTypescript: true,
        },
      },
    })

    const persistedOptions: PersistedOptions = {
      projectName: 'test-project',
      framework: 'test',
      mode: 'file-router',
      typescript: true,
      tailwind: true,
      git: false,
      install: false,
      packageManager: 'npm',
      chosenAddOns: [],
      version: 1,
    }
    const generated = await runCreateApp(
      (await createAppOptionsFromPersisted(
        persistedOptions,
      )) as Required<Options>,
    )
    vol.fromJSON(generated.files, process.cwd())

    const packageJson = JSON.parse(generated.files['package.json'])
    packageJson.dependencies['my-feature'] = '^1.0.0'
    vol.fromJSON(
      {
        'package.json': JSON.stringify(packageJson),
        'src/utils.ts': 'export const value = 2\n',
        'src/routes/demo/my-feature.tsx': routeFile('/demo/my-feature'),
      },
      process.cwd(),
    )

    const { environment } = createMemoryEnvironment()
    environment.readFile = async (path) =>
      fs.readFileSync(path, 'utf-8').toString()
    await initAddOn(environment)

    const addOn = JSON.parse(fs.readFileSync('add-on.json', 'utf-8').toString())
    expect(addOn.packageAdditions).toEqual({
      dependencies: { 'my-feature': '^1.0.0' },
    })
    expect(Object.keys(addOn.files).sort()).toEqual([
      'src/routes/demo/my-feature.tsx.ejs',
      'src/utils.ts',
    ])
    expect(addOn.routes.map((route: { url: string }) => route.url)).toEqual([
      '/demo/my-feature',
    ])
  })
})
