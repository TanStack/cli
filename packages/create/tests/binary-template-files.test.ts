import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { writeFiles } from '../src/add-to-app.js'
import { createApp } from '../src/create-app.js'
import { loadStarter } from '../src/custom-add-ons/starter.js'
import { createApp as createEdgeApp } from '../src/edge-create-app.js'
import { createMemoryEnvironment as createEdgeMemoryEnvironment } from '../src/edge-environment.js'
import {
  createDefaultEnvironment,
  createMemoryEnvironment,
} from '../src/environment.js'
import {
  convertBinaryContentsToBase64,
  recursivelyGatherFiles,
} from '../src/file-helpers.js'
import type { Framework } from '../src/types.js'

const tempDirs: Array<string> = []

function makeTempDir(prefix: string) {
  const dir = mkdtempSync(join(tmpdir(), prefix))
  tempDirs.push(dir)
  return dir
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop()!
    rmSync(dir, { recursive: true, force: true })
  }
})

const minimalFramework: Framework = {
  id: 'test-framework',
  name: 'Test Framework',
  description: 'Test Framework',
  version: '1.0.0',
  baseDirectory: '',
  addOnsDirectories: [],
  basePackageJSON: {
    name: 'test-app',
    version: '0.0.0',
  },
  optionalPackages: {},
  supportedModes: {
    'file-router': {
      displayName: 'File Router',
      description: 'File Router',
      forceTypescript: true,
    },
  },
  getFiles: () => Promise.resolve([]),
  getFileContents: () => Promise.resolve(''),
  getDeletedFiles: () => Promise.resolve([]),
  getAddOns: () => [],
}

describe('binary files in compiled templates and add-ons', () => {
  it('applies _dot_ and __prefix__ path transforms and preserves bytes when creating an app from a compiled template', async () => {
    const sourceDir = makeTempDir('tanstack-binary-src-')
    const targetDir = makeTempDir('tanstack-binary-app-')

    const webpBytes = Buffer.from([
      0x52, 0x49, 0x46, 0x46, 0x00, 0xff, 0xfe, 0x80, 0x57, 0x45, 0x42, 0x50,
    ])
    const bannerBytes = Buffer.from([
      0x52, 0x49, 0x46, 0x46, 0xde, 0xad, 0xbe, 0xef, 0x57, 0x45, 0x42, 0x50,
    ])
    const screenshotBytes = Buffer.from([
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d,
    ])
    const nestedScreenshotBytes = Buffer.from([
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0xde, 0xad, 0xbe, 0xef,
    ])

    mkdirSync(join(sourceDir, '_dot_images'), { recursive: true })
    mkdirSync(join(sourceDir, 'assets'), { recursive: true })
    mkdirSync(join(sourceDir, '__screenshots__'), { recursive: true })
    mkdirSync(join(sourceDir, 'src', '__screenshots__'), { recursive: true })
    writeFileSync(join(sourceDir, '_dot_images', 'logo.webp'), webpBytes)
    writeFileSync(
      join(sourceDir, 'assets', '__dark__banner.webp'),
      bannerBytes,
    )
    writeFileSync(
      join(sourceDir, '__screenshots__', 'home.png'),
      screenshotBytes,
    )
    writeFileSync(
      join(sourceDir, 'src', '__screenshots__', 'home.png'),
      nestedScreenshotBytes,
    )

    const compiledFiles = await recursivelyGatherFiles(sourceDir)
    const starterPath = join(sourceDir, 'template.json')
    writeFileSync(
      starterPath,
      JSON.stringify({
        id: 'binary-template',
        name: 'Binary Template',
        version: '0.0.1',
        description: 'Template with binary files',
        author: 'Test',
        license: 'MIT',
        link: 'https://example.com',
        type: 'starter',
        framework: minimalFramework.id,
        mode: 'file-router',
        typescript: true,
        files: compiledFiles,
        deletedFiles: [],
      }),
    )

    const starter = await loadStarter(starterPath)
    const environment = createDefaultEnvironment()

    await createApp(environment, {
      projectName: 'binary-app',
      targetDir,
      framework: minimalFramework,
      mode: 'file-router',
      typescript: true,
      tailwind: false,
      packageManager: 'pnpm',
      chosenAddOns: [],
      addOnOptions: {},
      git: false,
      install: false,
      intent: false,
      starter,
    })

    const dotOutputPath = join(targetDir, '.images', 'logo.webp')
    const prefixOutputPath = join(targetDir, 'assets', 'banner.webp')
    const screenshotOutputPath = join(targetDir, '__screenshots__', 'home.png')
    const nestedScreenshotOutputPath = join(
      targetDir,
      'src',
      '__screenshots__',
      'home.png',
    )

    expect(existsSync(join(targetDir, '_dot_images', 'logo.webp'))).toBe(false)
    expect(existsSync(join(targetDir, 'assets', '__dark__banner.webp'))).toBe(
      false,
    )
    expect(existsSync(dotOutputPath)).toBe(true)
    expect(existsSync(prefixOutputPath)).toBe(true)
    expect(existsSync(screenshotOutputPath)).toBe(true)
    expect(existsSync(nestedScreenshotOutputPath)).toBe(true)
    expect(readFileSync(dotOutputPath)).toEqual(webpBytes)
    expect(readFileSync(prefixOutputPath)).toEqual(bannerBytes)
    expect(readFileSync(screenshotOutputPath)).toEqual(screenshotBytes)
    expect(readFileSync(nestedScreenshotOutputPath)).toEqual(
      nestedScreenshotBytes,
    )
  })

  it('does not prompt to overwrite identical binary files in add-to-app, and prompts when bytes differ', async () => {
    const projectDir = makeTempDir('tanstack-binary-add-')
    const originalBytes = Buffer.from([
      0x52, 0x49, 0x46, 0x46, 0x00, 0xff, 0xfe, 0x80, 0x57, 0x45, 0x42, 0x50,
    ])
    const updatedBytes = Buffer.from([
      0x52, 0x49, 0x46, 0x46, 0x01, 0x02, 0xfe, 0x80, 0x57, 0x45, 0x42, 0x50,
    ])

    mkdirSync(join(projectDir, '.images'), { recursive: true })
    const filePath = join(projectDir, '.images', 'logo.webp')
    writeFileSync(filePath, originalBytes)

    const environment = createDefaultEnvironment()
    const confirmSpy = vi.fn().mockResolvedValue(true)
    environment.confirm = confirmSpy

    await writeFiles(
      environment,
      projectDir,
      {
        files: {
          [filePath]: convertBinaryContentsToBase64(originalBytes),
        },
        deletedFiles: [],
      },
      false,
    )

    expect(confirmSpy).not.toHaveBeenCalled()
    expect(readFileSync(filePath)).toEqual(originalBytes)

    await writeFiles(
      environment,
      projectDir,
      {
        files: {
          [filePath]: convertBinaryContentsToBase64(updatedBytes),
        },
        deletedFiles: [],
      },
      false,
    )

    expect(confirmSpy).toHaveBeenCalledTimes(1)
    expect(readFileSync(filePath)).toEqual(updatedBytes)
  })

  it('does not prompt to overwrite identical base64 files in add-to-app with memory environment', async () => {
    const { environment } = createMemoryEnvironment('/app')
    const base64Bytes = convertBinaryContentsToBase64(Buffer.from('hello'))
    const updatedBytes = convertBinaryContentsToBase64(Buffer.from('world'))
    const filePath = '/app/unchanged.jpg'

    await environment.writeFile(filePath, base64Bytes)

    const confirmSpy = vi.fn().mockResolvedValue(true)
    environment.confirm = confirmSpy

    await writeFiles(
      environment,
      '/app',
      {
        files: {
          [filePath]: base64Bytes,
        },
        deletedFiles: [],
      },
      false,
    )

    expect(confirmSpy).not.toHaveBeenCalled()
    expect(await environment.readFile(filePath)).toBe(base64Bytes)

    await writeFiles(
      environment,
      '/app',
      {
        files: {
          [filePath]: updatedBytes,
        },
        deletedFiles: [],
      },
      false,
    )

    expect(confirmSpy).toHaveBeenCalledTimes(1)
    expect(await environment.readFile(filePath)).toBe(updatedBytes)
  })

  it('prompts to overwrite when the environment cannot read bytes and the current contents are lossy text', async () => {
    const { environment } = createMemoryEnvironment('/app')
    const filePath = '/app/logo.webp'
    const confirmSpy = vi.fn().mockResolvedValue(true)
    environment.confirm = confirmSpy

    // A text-only adapter decodes the invalid byte 0xff as U+FFFD, which
    // re-encodes to the same bytes as the generated file below.
    await environment.writeFile(filePath, Buffer.from([0xff]).toString('utf-8'))
    const generated = convertBinaryContentsToBase64(
      Buffer.from([0xef, 0xbf, 0xbd]),
    )

    await writeFiles(
      environment,
      '/app',
      { files: { [filePath]: generated }, deletedFiles: [] },
      false,
    )

    expect(confirmSpy).toHaveBeenCalledTimes(1)
    expect(await environment.readFile(filePath)).toBe(generated)
  })

  it('converts nested _dot_ segments when the native path separator is a backslash', async () => {
    vi.resetModules()
    vi.doMock('node:path', async (importOriginal) => ({
      ...(await importOriginal<typeof import('node:path')>()),
      sep: '\\',
    }))

    try {
      const { transformFilePath } = await import('../src/template-file.js')

      expect(transformFilePath('public/_dot_images/logo.webp')).toBe(
        'public/.images/logo.webp',
      )
    } finally {
      vi.doUnmock('node:path')
      vi.resetModules()
    }
  })

  it('applies _dot_ and __prefix__ path transforms for base64 files in edge createApp', async () => {
    const base64Logo = 'base64::UklGRgD//oA='
    const base64Banner = 'base64::UklGRt6tvu8='
    const base64Screenshot = 'base64::iVBORw0KGgoAAAAN'
    const base64NestedScreenshot = 'base64::iVBORw0KGgre7b7v'
    const files: Record<string, string> = {
      '_dot_images/logo.webp': base64Logo,
      'assets/__dark__banner.webp': base64Banner,
      '__screenshots__/home.png': base64Screenshot,
      'src/__screenshots__/home.png': base64NestedScreenshot,
      '_dot_images/note.txt': 'hello',
    }
    const { environment, output } = createEdgeMemoryEnvironment('/app')

    await createEdgeApp(environment, {
      projectName: 'edge-binary-app',
      targetDir: '/app',
      framework: {
        ...minimalFramework,
        getFiles: () => Promise.resolve(Object.keys(files)),
        getFileContents: (file) => Promise.resolve(files[file] ?? ''),
      },
      mode: 'file-router',
      typescript: true,
      tailwind: false,
      packageManager: 'pnpm',
      chosenAddOns: [],
      addOnOptions: {},
      git: false,
      install: false,
      intent: false,
    })

    expect(output.files['_dot_images/logo.webp']).toBeUndefined()
    expect(output.files['assets/__dark__banner.webp']).toBeUndefined()
    expect(output.files['.images/logo.webp']).toBe(base64Logo)
    expect(output.files['assets/banner.webp']).toBe(base64Banner)
    expect(output.files['__screenshots__/home.png']).toBe(base64Screenshot)
    expect(output.files['src/__screenshots__/home.png']).toBe(
      base64NestedScreenshot,
    )
    expect(output.files['.images/note.txt']).toBe('hello')
  })
})
