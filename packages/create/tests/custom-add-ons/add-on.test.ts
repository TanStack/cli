import { resolve } from 'node:path'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fs, vol } from 'memfs'

import { createApp } from '../../src/create-app.js'
import {
  camelCase,
  initAddOn,
  updateAddOnInfo,
} from '../../src/custom-add-ons/add-on.js'
import {
  createAppOptionsFromPersisted,
  runCreateApp,
} from '../../src/custom-add-ons/shared.js'
import {
  createDefaultEnvironment,
  createMemoryEnvironment,
} from '../../src/environment.js'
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
  const routeFile = (path: string) =>
    `import { createFileRoute } from '@tanstack/react-router'\n\nexport const Route = createFileRoute('${path}')({ component: () => null })\n`

  async function generateProject(
    extraFrameworkFiles: Record<string, string> = {},
  ) {
    const frameworkFiles: Record<string, string> = {
      'src/routes/index.tsx': routeFile('/'),
      'src/styles.css': 'body {}\n',
      'src/utils.ts': 'export const value = 1\n',
      ...extraFrameworkFiles,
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

    const { environment } = createMemoryEnvironment()
    environment.readFile = async (path) =>
      fs.readFileSync(path, 'utf-8').toString()
    return environment
  }

  function addDependency() {
    const packageJson = JSON.parse(
      fs.readFileSync('package.json', 'utf-8').toString(),
    )
    packageJson.dependencies['my-feature'] = '^1.0.0'
    fs.writeFileSync('package.json', JSON.stringify(packageJson))
  }

  const readAddOn = () =>
    JSON.parse(fs.readFileSync('add-on.json', 'utf-8').toString())

  it('should extract only what changed since the project was generated', async () => {
    const environment = await generateProject()
    addDependency()
    vol.fromJSON(
      {
        'src/utils.ts': 'export const value = 2\n',
        'src/routes/demo/my-feature.tsx': routeFile('/demo/my-feature'),
      },
      process.cwd(),
    )

    await initAddOn(environment)

    const addOn = readAddOn()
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

  it('should copy binary files unchanged', async () => {
    const environment = await generateProject()
    const image = Buffer.from('89504e47fffe0001', 'hex')
    fs.mkdirSync('public', { recursive: true })
    fs.writeFileSync('public/hero.png', image)

    await initAddOn(environment)

    const asset = fs.readFileSync('.add-on/assets/public/hero.png') as Buffer
    expect(asset.toString('hex')).toBe(image.toString('hex'))
    expect(readAddOn().files).toEqual({
      'public/hero.png': `base64::${image.toString('base64')}`,
    })
  })

  it('should pick up files added after a run without changed files', async () => {
    const environment = await generateProject()
    addDependency()

    await initAddOn(environment)

    expect(readAddOn().files).toEqual({})
    expect(readAddOn().packageAdditions).toEqual({
      dependencies: { 'my-feature': '^1.0.0' },
    })

    fs.writeFileSync('src/utils.ts', 'export const value = 2\n')
    await initAddOn(environment)

    expect(readAddOn().files).toEqual({
      'src/utils.ts': 'export const value = 2\n',
    })
  })

  it('should refresh extracted assets on later runs while preserving hand edits', async () => {
    const environment = await generateProject()
    vol.fromJSON(
      {
        'src/utils.ts': 'export const value = 2\n',
        'src/styles.css': 'body { color: red; }\n',
      },
      process.cwd(),
    )

    await initAddOn(environment)
    expect(readAddOn().files).toEqual({
      'src/utils.ts': 'export const value = 2\n',
      'src/styles.css': 'body { color: red; }\n',
    })

    // Hand-edit one extracted asset, and edit both source files
    fs.writeFileSync(
      '.add-on/assets/src/styles.css',
      'body { color: <%= color %>; }\n',
    )
    fs.writeFileSync('src/utils.ts', 'export const value = 3\n')
    fs.writeFileSync('src/styles.css', 'body { color: blue; }\n')

    await initAddOn(environment)

    expect(readAddOn().files).toEqual({
      'src/utils.ts': 'export const value = 3\n',
      'src/styles.css': 'body { color: <%= color %>; }\n',
    })
  })

  it('should copy binary files under routes without templatizing them', async () => {
    const environment = await generateProject()
    const image = Buffer.from('89504e47fffe0001', 'hex')
    fs.mkdirSync('src/routes/demo', { recursive: true })
    fs.writeFileSync('src/routes/demo/icon.png', image)

    await initAddOn(environment)

    const asset = fs.readFileSync(
      '.add-on/assets/src/routes/demo/icon.png',
    ) as Buffer
    expect(asset.toString('hex')).toBe(image.toString('hex'))
    expect(fs.existsSync('.add-on/assets/src/routes/demo/icon.png.ejs')).toBe(
      false,
    )
    const addOn = readAddOn()
    expect(addOn.routes).toEqual([])
    expect(addOn.files).toEqual({
      'src/routes/demo/icon.png': `base64::${image.toString('base64')}`,
    })
  })

  it('should preserve text files whose contents start with base64::', async () => {
    const environment = await generateProject()
    const image = Buffer.from('89504e47fffe0001', 'hex')
    fs.mkdirSync('public', { recursive: true })
    fs.writeFileSync('public/payload.txt', 'base64::aGVsbG8=')
    fs.writeFileSync('public/hero.png', image)

    await initAddOn(environment)

    expect(fs.readFileSync('.add-on/assets/public/payload.txt', 'utf-8')).toBe(
      'base64::aGVsbG8=',
    )
    const compiled = readAddOn()
    expect(compiled.files).toEqual({
      'public/payload.txt': `base64::${Buffer.from('base64::aGVsbG8=').toString('base64')}`,
      'public/hero.png': `base64::${image.toString('base64')}`,
    })

    // Apply the compiled add-on to a fresh app and verify bytes end-to-end
    const persistedOptions: PersistedOptions = {
      projectName: 'target-project',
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
    const baseOptions = (await createAppOptionsFromPersisted(
      persistedOptions,
    )) as Required<Options>
    const targetDir = resolve(process.cwd(), 'generated-app')
    await createApp(createDefaultEnvironment(), {
      ...baseOptions,
      targetDir,
      chosenAddOns: [
        {
          ...compiled,
          getFiles: () => Promise.resolve(Object.keys(compiled.files)),
          getFileContents: (path: string) =>
            Promise.resolve(compiled.files[path]),
          getDeletedFiles: () => Promise.resolve(compiled.deletedFiles),
        },
      ],
    })

    expect(
      fs.readFileSync(resolve(targetDir, 'public/payload.txt'), 'utf-8'),
    ).toBe('base64::aGVsbG8=')
    expect(
      (
        fs.readFileSync(resolve(targetDir, 'public/hero.png')) as Buffer
      ).toString('hex'),
    ).toBe(image.toString('hex'))
  })

  it('should remove untouched extracted assets when source is deleted or reverted, keeping hand edits and syncing routes', async () => {
    const environment = await generateProject()
    vol.fromJSON(
      {
        'public/refresh.txt': 'hello\n',
        'src/utils.ts': 'export const value = 2\n',
        'src/styles.css': 'body { color: red; }\n',
        'src/routes/demo/my-feature.tsx': routeFile('/demo/my-feature'),
      },
      process.cwd(),
    )

    await initAddOn(environment)
    expect(Object.keys(readAddOn().files).sort()).toEqual([
      'public/refresh.txt',
      'src/routes/demo/my-feature.tsx.ejs',
      'src/styles.css',
      'src/utils.ts',
    ])
    expect(readAddOn().routes.map((r: { url: string }) => r.url)).toEqual([
      '/demo/my-feature',
    ])

    // Hand-edit styles.css in .add-on/assets
    fs.writeFileSync(
      '.add-on/assets/src/styles.css',
      'body { color: <%= color %>; }\n',
    )

    // Delete public/refresh.txt and the route, and revert src/utils.ts & src/styles.css to scaffold
    fs.unlinkSync('public/refresh.txt')
    fs.unlinkSync('src/routes/demo/my-feature.tsx')
    fs.writeFileSync('src/utils.ts', 'export const value = 1\n')
    fs.writeFileSync('src/styles.css', 'body {}\n')

    await initAddOn(environment)

    const addOn = readAddOn()
    expect(addOn.files).toEqual({
      'src/styles.css': 'body { color: <%= color %>; }\n',
    })
    expect(addOn.routes).toEqual([])
    expect(fs.existsSync('.add-on/assets/public/refresh.txt')).toBe(false)
    expect(fs.existsSync('.add-on/assets/src/utils.ts')).toBe(false)
    expect(
      fs.existsSync('.add-on/assets/src/routes/demo/my-feature.tsx.ejs'),
    ).toBe(false)
  })

  it('should keep route metadata when a route file is renamed with the same URL', async () => {
    const environment = await generateProject()
    vol.fromJSON(
      {
        'src/routes/demo/foo.tsx': routeFile('/demo/foo'),
      },
      process.cwd(),
    )

    await initAddOn(environment)
    expect(readAddOn().routes.map((r: { url: string }) => r.url)).toEqual([
      '/demo/foo',
    ])

    fs.unlinkSync('src/routes/demo/foo.tsx')
    fs.writeFileSync('src/routes/demo.foo.tsx', routeFile('/demo/foo'))

    await initAddOn(environment)

    const addOn = readAddOn()
    expect(
      addOn.routes.map((r: { url: string; path: string }) => ({
        url: r.url,
        path: r.path,
      })),
    ).toEqual([{ url: '/demo/foo', path: './src/routes/demo.foo.tsx' }])
    expect(Object.keys(addOn.files)).toEqual(['src/routes/demo.foo.tsx.ejs'])
  })

  it('should update route metadata when the route URL changes in the same file', async () => {
    const environment = await generateProject()
    vol.fromJSON(
      {
        'src/routes/demo/foo.tsx': routeFile('/demo/old'),
      },
      process.cwd(),
    )

    await initAddOn(environment)
    expect(readAddOn().routes.map((r: { url: string }) => r.url)).toEqual([
      '/demo/old',
    ])

    fs.writeFileSync('src/routes/demo/foo.tsx', routeFile('/demo/new'))

    await initAddOn(environment)

    expect(readAddOn().routes.map((r: { url: string }) => r.url)).toEqual([
      '/demo/new',
    ])
  })

  it('should not update route metadata when the extracted route template was hand-edited', async () => {
    const environment = await generateProject()
    vol.fromJSON(
      {
        'src/routes/demo/foo.tsx': routeFile('/demo/old'),
      },
      process.cwd(),
    )

    await initAddOn(environment)

    const handEdited = '// hand-edited\n' + routeFile('/demo/old')
    fs.writeFileSync('.add-on/assets/src/routes/demo/foo.tsx.ejs', handEdited)
    fs.writeFileSync('src/routes/demo/foo.tsx', routeFile('/demo/new'))

    await initAddOn(environment)

    const addOn = readAddOn()
    expect(addOn.routes.map((r: { url: string }) => r.url)).toEqual([
      '/demo/old',
    ])
    expect(addOn.files['src/routes/demo/foo.tsx.ejs']).toBe(handEdited)
  })

  it('should re-track untouched extracted assets if .extracted.json is deleted', async () => {
    const environment = await generateProject()
    fs.writeFileSync('src/utils.ts', 'export const value = 2\n')

    await initAddOn(environment)
    expect(readAddOn().files['src/utils.ts']).toBe('export const value = 2\n')

    fs.unlinkSync('.add-on/.extracted.json')
    await initAddOn(environment)

    fs.writeFileSync('src/utils.ts', 'export const value = 3\n')
    await initAddOn(environment)

    expect(readAddOn().files['src/utils.ts']).toBe('export const value = 3\n')
  })

  it('should keep route names and icons edited in info.json on later runs', async () => {
    const environment = await generateProject()
    vol.fromJSON(
      { 'src/routes/demo/foo.tsx': routeFile('/demo/foo') },
      process.cwd(),
    )
    await initAddOn(environment)
    const info = JSON.parse(
      fs.readFileSync('.add-on/info.json', 'utf-8').toString(),
    )
    info.routes[0].name = 'My Nice Name'
    info.routes[0].icon = 'Star'
    fs.writeFileSync('.add-on/info.json', JSON.stringify(info))
    await initAddOn(environment)
    expect(readAddOn().routes).toEqual([{ ...info.routes[0] }])
  })
  it('should not duplicate a route whose path has no leading ./', async () => {
    const environment = await generateProject()
    vol.fromJSON(
      { 'src/routes/demo/foo.tsx': routeFile('/demo/foo') },
      process.cwd(),
    )
    await initAddOn(environment)
    const info = JSON.parse(
      fs.readFileSync('.add-on/info.json', 'utf-8').toString(),
    )
    info.routes[0].path = 'src/routes/demo/foo.tsx'
    fs.writeFileSync('.add-on/info.json', JSON.stringify(info))
    await initAddOn(environment)
    expect(readAddOn().routes.map((r: { url: string }) => r.url)).toEqual([
      '/demo/foo',
    ])
  })

  it('should keep an edited route name when its file is renamed', async () => {
    const environment = await generateProject()
    vol.fromJSON(
      { 'src/routes/demo/foo.tsx': routeFile('/demo/foo') },
      process.cwd(),
    )
    await initAddOn(environment)
    const info = JSON.parse(
      fs.readFileSync('.add-on/info.json', 'utf-8').toString(),
    )
    info.routes[0].name = 'Nice'
    fs.writeFileSync('.add-on/info.json', JSON.stringify(info))
    fs.unlinkSync('src/routes/demo/foo.tsx')
    fs.writeFileSync('src/routes/demo.foo.tsx', routeFile('/demo/foo'))
    await initAddOn(environment)
    expect(readAddOn().routes).toEqual([
      { ...info.routes[0], path: './src/routes/demo.foo.tsx' },
    ])
  })

  it('should keep custom route names and refresh generated ones when the URL changes', async () => {
    const environment = await generateProject()
    vol.fromJSON(
      {
        'src/routes/demo/a.tsx': routeFile('/demo/old-a'),
        'src/routes/demo/b.tsx': routeFile('/demo/old-b'),
      },
      process.cwd(),
    )
    await initAddOn(environment)

    const info = JSON.parse(
      fs.readFileSync('.add-on/info.json', 'utf-8').toString(),
    )
    const custom = { name: 'My Nice Name', jsName: 'MyNiceRoute', icon: 'Star' }
    Object.assign(
      info.routes.find((r: { url: string }) => r.url === '/demo/old-a'),
      custom,
    )
    fs.writeFileSync('.add-on/info.json', JSON.stringify(info))
    fs.writeFileSync('src/routes/demo/a.tsx', routeFile('/demo/new-a'))
    fs.writeFileSync('src/routes/demo/b.tsx', routeFile('/demo/new-b'))
    await initAddOn(environment)

    expect(readAddOn().routes).toEqual([
      { ...custom, url: '/demo/new-a', path: './src/routes/demo/a.tsx' },
      {
        name: 'new-b',
        jsName: 'NewB',
        url: '/demo/new-b',
        path: './src/routes/demo/b.tsx',
      },
    ])
  })

  it('should not reassign an existing route entry by URL while its source file still exists', async () => {
    const environment = await generateProject()
    vol.fromJSON(
      { 'src/routes/demo/z.tsx': routeFile('/demo/x') },
      process.cwd(),
    )
    await initAddOn(environment)

    const info = JSON.parse(
      fs.readFileSync('.add-on/info.json', 'utf-8').toString(),
    )
    const custom = { name: 'Custom X', jsName: 'CustomX', icon: 'Star' }
    Object.assign(info.routes[0], custom)
    fs.writeFileSync('.add-on/info.json', JSON.stringify(info))

    fs.writeFileSync('src/routes/demo/a.tsx', routeFile('/demo/x'))
    fs.writeFileSync('src/routes/demo/z.tsx', routeFile('/demo/y'))
    await initAddOn(environment)

    expect(readAddOn().routes).toEqual([
      { ...custom, url: '/demo/y', path: './src/routes/demo/z.tsx' },
      {
        name: 'x',
        jsName: 'X',
        url: '/demo/x',
        path: './src/routes/demo/a.tsx',
      },
    ])
  })

  it.each([
    [
      'literal text',
      { 'public/a.txt.ejs': '<%- "base64::aGVsbG8=" %>' },
      'base64::aGVsbG8=',
      'hello',
      'hello',
    ],
    [
      'encoded text',
      { 'public/a.txt': 'base64::aGVsbG8=' },
      'hello',
      'base64::aGVsbG8=',
      `base64::${Buffer.from('base64::aGVsbG8=').toString('base64')}`,
    ],
    ['an empty file', { 'public/a.txt': '' }, '', 'edited', 'edited'],
  ])(
    'should skip an unchanged file generated from %s',
    async (_, files, onDisk, edited, expected) => {
      const environment = await generateProject(files)
      fs.writeFileSync('public/a.txt', onDisk)
      await initAddOn(environment)
      expect(readAddOn().files).toEqual({})

      fs.writeFileSync('public/a.txt', edited)
      await initAddOn(environment)
      expect(readAddOn().files).toEqual({ 'public/a.txt': expected })
    },
  )

  describe('stale asset cleanup', () => {
    const stale = 'export const value = 2\n'

    // Extracts src/utils.ts, then reverts it so its copy becomes stale.
    async function extractThenRevert(beforeCleanup: () => void) {
      const environment = await generateProject()
      fs.writeFileSync('src/utils.ts', stale)
      await initAddOn(environment)
      beforeCleanup()
      fs.writeFileSync('src/utils.ts', 'export const value = 1\n')
      await updateAddOnInfo(environment)
    }

    it('should not delete files outside the assets directory', async () => {
      await extractThenRevert(() => {
        const hashes = JSON.parse(
          fs.readFileSync('.add-on/.extracted.json', 'utf-8').toString(),
        )
        hashes['../../outside.ts'] = hashes['./src/utils.ts']
        fs.writeFileSync('.add-on/.extracted.json', JSON.stringify(hashes))
        fs.writeFileSync('outside.ts', stale)
      })

      expect(fs.existsSync('outside.ts')).toBe(true)
      expect(fs.existsSync('.add-on/assets/src/utils.ts')).toBe(false)
    })

    it.each([
      '.add-on/assets/src/utils.ts',
      '.add-on/assets/src',
      '.add-on/assets',
    ])('should not delete through a symlink at %s', async (link) => {
      const target = resolve('shared')
      await extractThenRevert(() => {
        fs.renameSync(link, target)
        fs.symlinkSync(target, link)
      })

      expect(fs.readFileSync('.add-on/assets/src/utils.ts', 'utf-8')).toBe(
        stale,
      )
      expect(fs.lstatSync(link).isSymbolicLink()).toBe(true)
    })

    it('should ignore a directory that replaced an extracted file', async () => {
      await extractThenRevert(() => {
        fs.unlinkSync('.add-on/assets/src/utils.ts')
        fs.mkdirSync('.add-on/assets/src/utils.ts')
      })

      expect(fs.existsSync('.add-on/assets/src/utils.ts')).toBe(true)
    })
  })
})
