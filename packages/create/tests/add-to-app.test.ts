import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fs, vol } from 'memfs'

import { createMemoryEnvironment } from '../src/environment.js'
import {
  addToApp,
  getCurrentConfiguration,
  hasPendingGitChanges,
  runNewCommands,
  writeFiles,
} from '../src/add-to-app.js'
import {
  getFrameworkById,
  __testClearFrameworks,
  __testRegisterFramework,
} from '../src/frameworks.js'
import { getFrameworkById as getManifestFrameworkById } from '../src/edge-frameworks.js'

import type { PersistedOptions } from '../src/config-file.js'

vi.mock('node:fs', () => fs)
vi.mock('node:fs/promises', () => fs.promises)

const fakeCTAJSON: PersistedOptions = {
  projectName: 'test',
  targetDir: '/foo',
  framework: 'test',
  mode: 'code-router',
  chosenAddOns: [],
  version: 1,
  typescript: true,
  tailwind: true,
  packageManager: 'npm',
  git: true,
}

beforeEach(() => {
  const fakeFiles = {
    'package.json': JSON.stringify({
      name: 'test',
      version: '1.0.0',
      dependencies: {},
    }),
  }

  vol.reset()
  __testClearFrameworks()
  __testRegisterFramework({
    id: 'test',
    name: 'Test',
    description: 'Test',
    version: '1.0.0',
    baseDirectory: '/foo',
    addOnsDirectories: [],
    basePackageJSON: {},
    optionalPackages: {},
    bundlers: [
      { id: 'vite', name: 'Vite', description: 'Build with Vite' },
      { id: 'rsbuild', name: 'Rsbuild', description: 'Build with Rsbuild' },
    ],
    defaultBundler: 'vite',
    getAddOns: () => [
      {
        id: 'test',
        name: 'Test',
        description: 'Test',
        version: '1.0.0',
        type: 'add-on',
        phase: 'add-on',
        modes: ['code-router', 'file-router'],
        tailwind: true,
        command: {
          command: 'echo',
          args: ['baz'],
        },
        packageAdditions: {
          dependencies: {
            'test-package': '1.0.0',
          },
        },
        dependsOn: [],
        getFiles: () => Promise.resolve(['jack.txt']),
        getFileContents: () => Promise.resolve('foo'),
        getDeletedFiles: () => Promise.resolve([]),
      },
      {
        id: 'eslint',
        name: 'ESLint',
        description: 'ESLint',
        version: '1.0.0',
        type: 'toolchain',
        phase: 'setup',
        modes: ['file-router'],
        exclusive: ['linter'],
        packageAdditions: {},
        dependsOn: [],
        getFiles: () => Promise.resolve([]),
        getFileContents: () => Promise.resolve(''),
        getDeletedFiles: () => Promise.resolve([]),
      },
      {
        id: 'biome',
        name: 'Biome',
        description: 'Biome',
        version: '1.0.0',
        type: 'toolchain',
        phase: 'setup',
        modes: ['file-router'],
        exclusive: ['linter'],
        packageAdditions: {},
        dependsOn: [],
        getFiles: () => Promise.resolve([]),
        getFileContents: () => Promise.resolve(''),
        getDeletedFiles: () => Promise.resolve([]),
      },
    ],
    getFiles: () => Promise.resolve(Object.keys(fakeFiles)),
    getFileContents: (path) => Promise.resolve(fakeFiles[path]),
    getDeletedFiles: () => Promise.resolve([]),
  })
})

const configFile: PersistedOptions = {
  projectName: 'test',
  targetDir: '/foo',
  framework: 'test',
  mode: 'code-router',
  chosenAddOns: [],
  version: 1,
  typescript: true,
  tailwind: true,
  packageManager: 'npm',
  git: true,
}

describe('getCurrentConfiguration', () => {
  it('should check for the config file', async () => {
    const { environment } = createMemoryEnvironment()
    const out = await getCurrentConfiguration(environment, '/foo')
    expect(out).toBeUndefined()
  })

  it('should read the config file', async () => {
    const { environment } = createMemoryEnvironment()

    environment.writeFile('/foo/.cta.json', JSON.stringify(configFile, null, 2))

    const out = await getCurrentConfiguration(environment, '/foo')
    expect(out).toEqual({ ...configFile, bundler: 'vite' })
  })
})

describe('hasPendingGitChanges', () => {
  it('should check for pending git changes', async () => {
    const { environment } = createMemoryEnvironment()
    environment.execute = () => Promise.resolve({ stdout: '' })
    const out = await hasPendingGitChanges(environment, '/foo')
    expect(out).toBe(false)
  })

  it('should check for pending git changes', async () => {
    const { environment } = createMemoryEnvironment()
    environment.execute = () => Promise.resolve({ stdout: 'M foo' })
    const out = await hasPendingGitChanges(environment, '/foo')
    expect(out).toBe(true)
  })
})

describe('writeFiles', () => {
  it('should prompt for confirmation when not forced', async () => {
    const { environment } = createMemoryEnvironment('/foo')
    environment.writeFile('/foo/bloop.txt', 'bloop')
    environment.writeFile(
      '/foo/package.json',
      JSON.stringify(
        {
          name: 'test',
          version: '1.0.0',
          dependencies: {},
        },
        null,
        2,
      ),
    )
    environment.writeFile('/foo/bar.txt', 'bar')
    environment.confirm = () => Promise.resolve(false)
    let thrown = false
    writeFiles(
      environment,
      '/foo',
      {
        files: {
          'bar.txt': 'baz',
          'blarg.txt': 'blarg',
        },
        deletedFiles: [],
      },
      false,
    )
      .catch((e) => {
        thrown = true
      })
      .finally(() => {
        expect(thrown).toBe(true)
      })
  })

  it('should not prompt for confirmation when forced', async () => {
    const { environment, output } = createMemoryEnvironment('/foo')
    environment.startRun()
    environment.writeFile('/foo/.cta.json', JSON.stringify(configFile, null, 2))
    environment.writeFile('/foo/blooop.txt', 'blooop')
    await writeFiles(
      environment,
      '/foo',
      {
        files: {
          'bar.txt': 'baz',
          'blarg.txt': 'blarg',
        },
        deletedFiles: [],
      },
      true,
    )
    environment.finishRun()
    expect(output.files).toEqual({
      'blooop.txt': 'blooop',
      'bar.txt': 'baz',
      'blarg.txt': 'blarg',
    })
  })

  it('should handle binary files', async () => {
    const { environment, output } = createMemoryEnvironment('/foo')
    environment.startRun()
    environment.writeFile('/foo/.cta.json', JSON.stringify(configFile, null, 2))
    environment.writeFile('/foo/unchanged.jpg', 'base64::foobaz')
    environment.writeFile('/foo/changing.jpg', 'base64::foobaz')
    await writeFiles(
      environment,
      '/foo',
      {
        files: {
          'unchanged.jpg': 'base64::foobaz',
          'changing.jpg': 'base64::aGVsbG8=',
          'new.jpg': 'base64::aGVsbG8=',
        },
        deletedFiles: [],
      },
      true,
    )
    environment.finishRun()
    // It's ok for unchanged.jpg not to be written, because it matches the existing file
    expect(output.files).toEqual({
      'unchanged.jpg': 'base64::foobaz',
      'changing.jpg': 'base64::aGVsbG8=',
      'new.jpg': 'base64::aGVsbG8=',
    })
  })

  it('should handle package.json', async () => {
    const { environment, output } = createMemoryEnvironment('/foo')
    environment.startRun()
    environment.writeFile(
      '/foo/package.json',
      JSON.stringify(
        {
          name: 'test',
          version: '1.0.0',
          scripts: {
            dev: 'echo "test"',
          },
          dependencies: {
            'test-package-2': '1.0.0',
          },
        },
        null,
        2,
      ),
    )
    await writeFiles(
      environment,
      '/foo',
      {
        files: {
          'package.json': JSON.stringify(
            {
              scripts: {
                test: 'echo "test"',
              },
              dependencies: {
                'test-package': '1.0.0',
              },
            },
            null,
            2,
          ),
        },
        deletedFiles: [],
      },
      true,
    )
    environment.finishRun()
    expect(output.files).toEqual({
      'package.json': JSON.stringify(
        {
          name: 'test',
          version: '1.0.0',
          scripts: {
            dev: 'echo "test"',
            test: 'echo "test"',
          },
          dependencies: {
            'test-package-2': '1.0.0',
            'test-package': '1.0.0',
          },
          devDependencies: {},
        },
        null,
        2,
      ),
    })
  })

  it.each(['.env', '.env.local', '.env.example'])(
    'should preserve existing values when updating %s',
    async (fileName) => {
      const { environment, output } = createMemoryEnvironment('/foo')
      environment.startRun()
      await environment.writeFile(
        `/foo/${fileName}`,
        '# Existing configuration\nAPI_SECRET=keep-me\n',
      )

      await writeFiles(
        environment,
        '/foo',
        {
          files: {
            [fileName]:
              '# Generated configuration\nAPI_SECRET=\nNEW_VALUE=generated\n\n# Another integration\nANOTHER_VALUE=\n',
          },
          deletedFiles: [],
        },
        true,
      )

      environment.finishRun()
      expect(output.files[fileName]).toBe(
        '# Existing configuration\nAPI_SECRET=keep-me\n\n# Generated configuration\nNEW_VALUE=generated\n\n# Another integration\nANOTHER_VALUE=\n',
      )
    },
  )

  it('should delete files', async () => {
    const { environment, output } = createMemoryEnvironment('/foo')
    environment.startRun()
    environment.writeFile('/foo/bloop.txt', 'bloop')
    await writeFiles(
      environment,
      '/foo',
      { files: {}, deletedFiles: ['bloop.txt'] },
      true,
    )
    environment.finishRun()
    expect(output.deletedFiles).toEqual(['bloop.txt'])
  })

  it('should prompt before deleting existing files', async () => {
    const { environment } = createMemoryEnvironment('/foo')
    await environment.writeFile('/foo/nixpacks.toml', '[start]')
    const confirm = vi.fn(() => Promise.resolve(false))
    environment.confirm = confirm

    await expect(
      writeFiles(
        environment,
        '/foo',
        { files: {}, deletedFiles: ['nixpacks.toml'] },
        false,
      ),
    ).rejects.toThrow('User cancelled')

    expect(confirm).toHaveBeenCalledOnce()
    expect(environment.exists('/foo/nixpacks.toml')).toBe(true)
  })

  it('should normalize windows-style output paths before writing', async () => {
    const writePaths: Array<string> = []
    const environment = {
      readdir: async () => [],
      isDirectory: () => false,
      readFile: async () => '',
      exists: () => false,
      deleteFile: async () => {},
      writeFileBase64: async () => {},
      writeFile: async (path: string) => {
        writePaths.push(path)
      },
      startStep: () => {},
      finishStep: () => {},
      warn: () => {},
      confirm: async () => true,
    } as any

    await writeFiles(
      environment,
      'C:\\Users\\marv\\workspace\\fenbi-tanstack',
      {
        files: {
          'Users/marv/workspace/fenbi-tanstack/src/components.json': '{}',
        },
        deletedFiles: [],
      },
      true,
    )

    expect(writePaths).toHaveLength(1)
    expect(writePaths[0]).toMatch(/components\.json$/)
    expect(writePaths[0]).not.toMatch(
      /Users[\\/]marv[\\/]workspace[\\/]fenbi-tanstack[\\/]Users[\\/]marv[\\/]workspace[\\/]fenbi-tanstack/,
    )
  })
})

describe('runNewCommands', () => {
  it.each(['10.1.0', '10.2.0'])(
    'does not rerun an existing approved command when planning for pnpm %s',
    async (packageManagerVersion) => {
      const framework = getFrameworkById('test')
      if (!framework) throw new Error('Missing test framework')
      const addOns = framework.getAddOns()
      framework.getAddOns = () => addOns.map((addOn) => addOn.id === 'test'
        ? { ...addOn, command: { command: 'npx', args: ['storybook', 'init'], allowBuilds: ['esbuild'] } }
        : addOn)
      const { environment, output } = createMemoryEnvironment('/foo')
      const args = [
        ...(packageManagerVersion === '10.2.0' ? ['--allow-build=esbuild'] : []),
        'dlx', 'storybook', 'init',
      ]
      await runNewCommands(environment, {
        ...fakeCTAJSON, packageManager: 'pnpm', chosenAddOns: ['test'],
      }, '/foo', { commands: [{ command: 'pnpm', args }] }, packageManagerVersion)
      expect(output.commands).toEqual([])
    },
  )

  it('should run new commands', async () => {
    const { environment, output } = createMemoryEnvironment('/foo')
    environment.startRun()
    await runNewCommands(environment, fakeCTAJSON, '/foo', {
      commands: [{ command: 'echo', args: ['bloop'] }],
    })
    environment.finishRun()
    expect(output.commands).toEqual([{ command: 'echo', args: ['bloop'] }])
  })
})

describe('addToApp', () => {
  it('rejects pending Git changes before adding an add-on', async () => {
    const { environment } = createMemoryEnvironment('/foo')
    environment.startRun()
    await environment.writeFile('/foo/.cta.json', JSON.stringify(fakeCTAJSON))
    environment.execute = () => Promise.resolve({ stdout: '?? pending.txt' })

    await expect(addToApp(environment, ['test'], '/foo')).rejects.toThrow(
      'You have pending git changes. Please commit or stash them before adding add-ons.',
    )
  })

  it('should add an add-on', async () => {
    const { environment, output } = createMemoryEnvironment('/foo')
    environment.startRun()
    environment.writeFile(
      '/foo/.cta.json',
      JSON.stringify(fakeCTAJSON, null, 2),
    )
    environment.writeFile(
      '/foo/package.json',
      JSON.stringify(
        {
          name: 'test',
          version: '1.0.0',
          scripts: {},
          dependencies: {},
          devDependencies: {},
        },
        null,
        2,
      ),
    )
    const stop = vi.fn()
    environment.spinner = () => ({ start: vi.fn(), stop })
    await addToApp(environment, ['test'], '/foo', {
      forced: true,
      intent: false,
    })
    expect(stop).toHaveBeenCalledWith('Installed dependencies')
    environment.finishRun()
    expect(output.files).toEqual({
      'jack.txt': 'foo',
      'package.json': JSON.stringify(
        {
          name: 'test',
          version: '1.0.0',
          scripts: {},
          dependencies: {
            'test-package': '1.0.0',
          },
          devDependencies: {},
        },
        null,
        2,
      ),
    })
  })

  it('reports dependency installation failure and records the add-on', async () => {
    const { environment } = createMemoryEnvironment('/foo')
    environment.startRun()
    environment.writeFile('/foo/.cta.json', JSON.stringify(fakeCTAJSON))
    environment.writeFile('/foo/package.json', JSON.stringify({ name: 'test' }))

    const installError =
      'Command "npm install" did not run successfully. Please run this manually in your project.'
    const execute = environment.execute
    environment.execute = async (command, args, cwd) => {
      if (command === 'npm' && args[0] === 'install') {
        environment.getErrors().push(installError)
        return { stdout: '', failed: true }
      }
      return execute(command, args, cwd)
    }
    const stop = vi.fn()
    environment.spinner = () => ({ start: vi.fn(), stop })
    const finishStep = vi.spyOn(environment, 'finishStep')
    const outro = vi.spyOn(environment, 'outro')

    await addToApp(environment, ['test'], '/foo', {
      forced: true,
      intent: false,
    })

    expect(stop).toHaveBeenCalledWith('Failed to install dependencies via npm')
    expect(stop).not.toHaveBeenCalledWith('Installed dependencies')
    expect(finishStep).toHaveBeenCalledWith(
      'install-dependencies',
      'Failed to install dependencies via npm',
    )
    expect(outro).toHaveBeenCalledWith(expect.stringContaining(installError))
    expect(JSON.parse(await environment.readFile('/foo/.cta.json'))).toMatchObject({
      chosenAddOns: ['test'],
    })
  })

  it('enables Tailwind when an add-on requires it', async () => {
    const { environment } = createMemoryEnvironment('/foo')
    environment.startRun()
    environment.writeFile(
      '/foo/.cta.json',
      JSON.stringify({ ...fakeCTAJSON, tailwind: false }, null, 2),
    )
    environment.writeFile(
      '/foo/package.json',
      JSON.stringify(
        {
          name: 'test',
          version: '1.0.0',
          scripts: {},
          dependencies: {},
          devDependencies: {},
        },
        null,
        2,
      ),
    )

    await addToApp(environment, ['test'], '/foo', {
      forced: true,
    })

    const persisted = JSON.parse(await environment.readFile('/foo/.cta.json'))
    expect(persisted.tailwind).toBe(true)
  })

  it('rejects a second exclusive Rsbuild toolchain', async () => {
    const { environment } = createMemoryEnvironment('/foo')
    environment.startRun()
    environment.writeFile(
      '/foo/.cta.json',
      JSON.stringify(
        {
          ...fakeCTAJSON,
          mode: 'file-router',
          bundler: 'rsbuild',
          chosenAddOns: ['eslint'],
        },
        null,
        2,
      ),
    )

    await expect(
      addToApp(environment, ['biome'], '/foo', { forced: true }),
    ).rejects.toThrow(
      'Cannot combine ESLint and Biome. Add-ons in the "linter" group are mutually exclusive.',
    )

    const persisted = JSON.parse(await environment.readFile('/foo/.cta.json'))
    expect(persisted.chosenAddOns).toEqual(['eslint'])
  })

  it.each([undefined, {}])(
    'populates option defaults when adding drizzle with addOnOptions=%o',
    async (initialAddOnOptions) => {
      const reactFramework = getManifestFrameworkById('react')
      if (!reactFramework) throw new Error('Missing react framework')
      __testRegisterFramework(reactFramework)

      const { environment } = createMemoryEnvironment('/foo')
      environment.startRun()
      const ctaJson: PersistedOptions = {
        ...fakeCTAJSON,
        framework: 'react',
        mode: 'file-router',
        ...(initialAddOnOptions !== undefined
          ? { addOnOptions: initialAddOnOptions }
          : {}),
      }
      await environment.writeFile('/foo/.cta.json', JSON.stringify(ctaJson))
      await environment.writeFile(
        '/foo/package.json',
        JSON.stringify({ name: 'test', version: '1.0.0', dependencies: {} }),
      )

      const errorSpy = vi.spyOn(environment, 'error')
      await addToApp(environment, ['drizzle'], '/foo', {
        forced: true,
        intent: false,
      })

      expect(errorSpy).not.toHaveBeenCalled()
      expect(await environment.readFile('/foo/src/db/index.ts')).toContain(
        'drizzle-orm/node-postgres',
      )
      const pkg = JSON.parse(await environment.readFile('/foo/package.json'))
      expect(pkg.dependencies).toMatchObject({
        'drizzle-orm': expect.any(String),
        pg: expect.any(String),
      })
      const persisted = JSON.parse(await environment.readFile('/foo/.cta.json'))
      expect(persisted.addOnOptions).toEqual({
        drizzle: { database: 'postgresql' },
      })
    },
  )

  it('preserves existing addOnOptions and populates defaults for newly added shopify', async () => {
    const reactFramework = getManifestFrameworkById('react')
    if (!reactFramework) throw new Error('Missing react framework')
    __testRegisterFramework(reactFramework)

    const { environment } = createMemoryEnvironment('/foo')
    environment.startRun()
    const ctaJson: PersistedOptions = {
      ...fakeCTAJSON,
      framework: 'react',
      mode: 'file-router',
      chosenAddOns: ['drizzle'],
      addOnOptions: {
        drizzle: { database: 'sqlite' },
      },
    }
    await environment.writeFile('/foo/.cta.json', JSON.stringify(ctaJson))
    await environment.writeFile(
      '/foo/package.json',
      JSON.stringify({ name: 'test', version: '1.0.0', dependencies: {} }),
    )

    const errorSpy = vi.spyOn(environment, 'error')
    await addToApp(environment, ['shopify'], '/foo', {
      forced: true,
      intent: false,
    })

    expect(errorSpy).not.toHaveBeenCalled()
    expect(await environment.readFile('/foo/src/db/index.ts')).toContain(
      'drizzle-orm/better-sqlite3',
    )
    expect(environment.exists('/foo/src/routes/shop.index.tsx')).toBe(true)
    expect(environment.exists('/foo/src/routes/shop.account.login.tsx')).toBe(
      false,
    )
    const persisted = JSON.parse(await environment.readFile('/foo/.cta.json'))
    expect(persisted.addOnOptions).toEqual({
      drizzle: { database: 'sqlite' },
      shopify: { customerAccount: 'disabled' },
    })
  })

  it('fills missing option keys for partially configured add-ons without mutating input', async () => {
    const framework = getFrameworkById('test')
    if (!framework) throw new Error('Missing test framework')
    const baseAddOns = framework.getAddOns()
    framework.getAddOns = () => [
      ...baseAddOns,
      {
        id: 'partial-addon',
        name: 'Partial Add-on',
        description: 'Add-on with multiple options',
        version: '1.0.0',
        type: 'add-on',
        phase: 'add-on',
        modes: ['code-router'],
        options: {
          database: {
            type: 'select',
            label: 'Database',
            default: 'postgres',
            options: [
              { value: 'postgres', label: 'Postgres' },
              { value: 'sqlite', label: 'SQLite' },
            ],
          },
          region: {
            type: 'select',
            label: 'Region',
            default: 'us-east',
            options: [
              { value: 'us-east', label: 'US East' },
              { value: 'eu-west', label: 'EU West' },
            ],
          },
        },
        packageAdditions: {},
        dependsOn: [],
        files: {},
        deletedFiles: [],
        getFiles: () => Promise.resolve(['partial.txt.ejs']),
        getFileContents: () =>
          Promise.resolve(
            '<%= addOnOption["partial-addon"].database %>:<%= addOnOption["partial-addon"].region %>',
          ),
        getDeletedFiles: () => Promise.resolve([]),
      },
    ]

    const { environment } = createMemoryEnvironment('/foo')
    environment.startRun()
    const ctaJson: PersistedOptions = {
      ...fakeCTAJSON,
      chosenAddOns: ['partial-addon'],
      addOnOptions: {
        'partial-addon': { database: 'sqlite' },
      },
    }
    await environment.writeFile('/foo/.cta.json', JSON.stringify(ctaJson))
    await environment.writeFile(
      '/foo/package.json',
      JSON.stringify({ name: 'test', version: '1.0.0', dependencies: {} }),
    )

    await addToApp(environment, ['test'], '/foo', {
      forced: true,
      intent: false,
    })

    expect(await environment.readFile('/foo/partial.txt')).toBe(
      'sqlite:us-east',
    )
    const persisted = JSON.parse(await environment.readFile('/foo/.cta.json'))
    expect(persisted.addOnOptions).toEqual({
      'partial-addon': {
        database: 'sqlite',
        region: 'us-east',
      },
    })

    // Also verify createOptions (via runNewCommands) does not mutate input addOnOptions in place
    await runNewCommands(environment, ctaJson, '/foo', { commands: [] })
    expect(ctaJson.addOnOptions).toEqual({
      'partial-addon': { database: 'sqlite' },
    })
  })

  it('preserves unrelated non-object, array, null, and __proto__ keys in existing addOnOptions', async () => {
    const reactFramework = getManifestFrameworkById('react')
    if (!reactFramework) throw new Error('Missing react framework')
    __testRegisterFramework(reactFramework)

    const { environment } = createMemoryEnvironment('/foo')
    environment.startRun()
    const rawCtaJson = JSON.stringify({
      ...fakeCTAJSON,
      framework: 'react',
      mode: 'file-router',
      chosenAddOns: ['drizzle'],
    }).replace(
      /\}$/,
      ',"addOnOptions":{"other":null,"none":false,"arr":[1],"ok":{"v":null},"__proto__":{"choice":"A"},"drizzle":{"database":"sqlite","__proto__":"custom","n":null}}}',
    )
    await environment.writeFile('/foo/.cta.json', rawCtaJson)
    await environment.writeFile(
      '/foo/package.json',
      JSON.stringify({ name: 'test', version: '1.0.0', dependencies: {} }),
    )

    await addToApp(environment, ['tanstack-query'], '/foo', {
      forced: true,
      intent: false,
    })

    const persistedRaw = await environment.readFile('/foo/.cta.json')
    const persisted = JSON.parse(persistedRaw)
    expect(persisted.addOnOptions.other).toBeNull()
    expect(persisted.addOnOptions.none).toBe(false)
    expect(persisted.addOnOptions.arr).toEqual([1])
    expect(persisted.addOnOptions.ok).toEqual({ v: null })
    expect(
      Object.prototype.hasOwnProperty.call(persisted.addOnOptions, '__proto__'),
    ).toBe(true)
    expect(persisted.addOnOptions['__proto__']).toEqual({ choice: 'A' })
    expect(
      Object.prototype.hasOwnProperty.call(
        persisted.addOnOptions.drizzle,
        '__proto__',
      ),
    ).toBe(true)
    expect(persisted.addOnOptions.drizzle['__proto__']).toBe('custom')
    expect(persisted.addOnOptions.drizzle.database).toBe('sqlite')
    expect(persisted.addOnOptions.drizzle.n).toBeNull()
  })

  it.each(['clerk', 'drizzle', 'oRPC'])(
    'rejects Start-only add-on %s when .cta.json has routerOnly: true',
    async (addOnId) => {
      const reactFramework = getManifestFrameworkById('react')
      if (!reactFramework) throw new Error('Missing react framework')
      __testRegisterFramework(reactFramework)

      const { environment, output } = createMemoryEnvironment('/foo')
      const ctaJson: PersistedOptions = {
        ...fakeCTAJSON,
        framework: 'react',
        mode: 'file-router',
        routerOnly: true,
        chosenAddOns: [],
      }
      const initialCtaJson = JSON.stringify(ctaJson, null, 2)
      const initialPackageJson = JSON.stringify(
        { name: 'test', version: '1.0.0', dependencies: {} },
        null,
        2,
      )
      await environment.writeFile('/foo/.cta.json', initialCtaJson)
      await environment.writeFile('/foo/package.json', initialPackageJson)
      environment.startRun()
      const executeSpy = vi.spyOn(environment, 'execute')

      await expect(
        addToApp(environment, [addOnId], '/foo', {
          forced: true,
          intent: false,
        }),
      ).rejects.toThrow(`Add-on "${addOnId}" does not support Router-only apps.`)

      environment.finishRun()
      expect(output.files).toEqual({
        'package.json': initialPackageJson,
      })
      expect(executeSpy).not.toHaveBeenCalled()
      expect(await environment.readFile('/foo/.cta.json')).toBe(initialCtaJson)
    },
  )

  it('allows compatible add-ons in a Router-only app and preserves routerOnly: true', async () => {
    const reactFramework = getManifestFrameworkById('react')
    if (!reactFramework) throw new Error('Missing react framework')
    __testRegisterFramework(reactFramework)

    const { environment } = createMemoryEnvironment('/foo')
    environment.startRun()
    const ctaJson: PersistedOptions = {
      ...fakeCTAJSON,
      framework: 'react',
      mode: 'file-router',
      routerOnly: true,
      chosenAddOns: ['biome', 'tanstack-query'],
    }
    await environment.writeFile('/foo/.cta.json', JSON.stringify(ctaJson))
    await environment.writeFile(
      '/foo/package.json',
      JSON.stringify({ name: 'test', version: '1.0.0', dependencies: {} }),
    )

    const errorSpy = vi.spyOn(environment, 'error')
    await addToApp(environment, ['paraglide'], '/foo', {
      forced: true,
      intent: false,
    })

    expect(errorSpy).not.toHaveBeenCalled()
    expect(environment.exists('/foo/src/server.ts')).toBe(false)
    const persisted = JSON.parse(await environment.readFile('/foo/.cta.json'))
    expect(persisted.routerOnly).toBe(true)
    expect(persisted.chosenAddOns).toEqual([
      'biome',
      'tanstack-query',
      'paraglide',
    ])
  })
})


it.each(['dependencies', 'devDependencies'] as const)(
  'retains the real Intent pin and location in %s when adding an add-on',
  async (field) => {
    const { environment } = createMemoryEnvironment('/foo')
    environment.startRun()
    await environment.writeFile(
      '/foo/.cta.json',
      JSON.stringify({ ...fakeCTAJSON, intent: true }),
    )
    const intent = { skills: [], exclude: ['private'] }
    await environment.writeFile(
      '/foo/package.json',
      JSON.stringify({ intent, [field]: { '@tanstack/intent': '0.4.0' } }),
    )
    await addToApp(environment, ['test'], '/foo', {
      forced: true,
      intent: true,
    })
    const pkg = JSON.parse(await environment.readFile('/foo/package.json'))
    expect(pkg[field]['@tanstack/intent']).toBe('0.4.0')
    const other = field === 'dependencies' ? 'devDependencies' : 'dependencies'
    expect(pkg[other]).not.toHaveProperty('@tanstack/intent')
    expect(pkg.intent).toEqual(intent)
    environment.finishRun()
  },
)

it.each([false, true])(
  'normal add does not authorize existing dependencies without a policy (skill-bearing dependency=%s)',
  async (withUnrelatedSkills) => {
    const { environment, output } = createMemoryEnvironment('/foo')
    environment.startRun()
    await environment.writeFile('/foo/.cta.json', JSON.stringify(fakeCTAJSON))
    const dependencies = withUnrelatedSkills
      ? { 'unrelated-skills': '1.0.0' }
      : {}
    await environment.writeFile(
      '/foo/package.json',
      JSON.stringify({ name: 'test', dependencies }),
    )
    if (withUnrelatedSkills) {
      await environment.writeFile(
        '/foo/node_modules/unrelated-skills/package.json',
        JSON.stringify({ name: 'unrelated-skills', version: '1.0.0' }),
      )
      await environment.writeFile(
        '/foo/node_modules/unrelated-skills/skills/unrelated/SKILL.md',
        '---\nname: unrelated\ndescription: Existing unrelated skills\n---\nExisting dependency skill.\n',
      )
    }
    const warn = vi.fn()
    environment.warn = warn
    const execute = environment.execute
    environment.execute = async (command, args, cwd, options) => {
      const result = await execute(command, args, cwd, options)
      if (args.join(' ') === 'exec --no -- intent install') {
        expect(
          JSON.parse(await environment.readFile('/foo/package.json')),
        ).not.toHaveProperty('intent')
        throw new Error('Intent requires explicit skill permissions')
      }
      return result
    }
    // Neither the saved config nor this invocation opts into Intent permissions.
    await addToApp(environment, ['test'], '/foo', { forced: true })
    const pkg = JSON.parse(await environment.readFile('/foo/package.json'))
    expect(pkg).not.toHaveProperty('intent')
    expect(pkg.dependencies).toMatchObject(dependencies)
    environment.finishRun()
    expect(output.commands).toContainEqual({
      command: 'npm',
      args: ['exec', '--no', '--', 'intent', 'install'],
    })
    expect(
      output.commands.some(
        (entry) => entry.command === 'npm' && entry.args[0] === 'install',
      ),
    ).toBe(true)
    expect(warn).toHaveBeenCalledWith(
      'TanStack Intent setup failed',
      expect.stringContaining('Intent requires explicit skill permissions'),
    )
  },
)

it('normal add preserves inherited policy without introducing local permissions', async () => {
  const { environment } = createMemoryEnvironment('/foo')
  environment.startRun()
  const root = JSON.stringify({
    workspaces: ['foo'],
    intent: { skills: ['workspace-approved'], exclude: ['private'] },
  })
  await environment.writeFile('/package.json', root)
  await environment.writeFile('/foo/.cta.json', JSON.stringify(fakeCTAJSON))
  await environment.writeFile(
    '/foo/package.json',
    JSON.stringify({ dependencies: { 'unrelated-skills': '1.0.0' } }),
  )
  await addToApp(environment, ['test'], '/foo', { forced: true })
  expect(
    JSON.parse(await environment.readFile('/foo/package.json')),
  ).not.toHaveProperty('intent')
  expect(await environment.readFile('/package.json')).toBe(root)
  environment.finishRun()
})
