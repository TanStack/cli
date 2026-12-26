import { createHash } from 'node:crypto'
import { readFile, watch } from 'node:fs/promises'
import {
  existsSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs'
import { basename, dirname, resolve, sep } from 'node:path'

import { AddOnCompiledSchema } from '../types.js'
import {
  createIgnore,
  getBinaryFile,
  isBase64,
  recursivelyGatherFiles,
} from '../file-helpers.js'
import {
  compareFilesRecursively,
  createAppOptionsFromPersisted,
  createPackageAdditions,
  readCurrentProjectOptions,
  runCreateApp,
} from './shared.js'

import type { PersistedOptions } from '../config-file.js'
import type {
  AddOn,
  AddOnCompiled,
  AddOnInfo,
  Environment,
  Options,
} from '../types.js'

const ADD_ON_DIR = '.add-on'

export const ADD_ON_IGNORE_FILES: Array<string> = [
  'main.jsx',
  'App.jsx',
  'main.tsx',
  'App.tsx',
  'routeTree.gen.ts',
]

const INFO_FILE = '.add-on/info.json'
const EXTRACTED_STATE_FILE = '.add-on/.extracted.json'
const COMPILED_FILE = 'add-on.json'

const ASSETS_DIR = 'assets'

const ADD_ON_DEV_IGNORE_PREFIXES = [
  '.add-on/',
  '.git/',
  'node_modules/',
  '.turbo/',
  'dist/',
]

function shouldIgnoreDevPath(path: string) {
  const normalized = path.replace(/\\/g, '/')
  if (normalized === COMPILED_FILE) return true
  return ADD_ON_DEV_IGNORE_PREFIXES.some((prefix) =>
    normalized.startsWith(prefix),
  )
}

export function camelCase(str: string) {
  return str
    .split(/(\.|-|\/)/)
    .filter((part) => /^[a-zA-Z]+$/.test(part))
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')
}

function routeNames(url: string) {
  const name = basename(url)
    .replace('.tsx', '')
    .replace(/^demo/, '')
    .replace('.', ' ')
    .trim()

  return { name, jsName: camelCase(basename(url)) }
}

export function templatize(routeCode: string, routeFile: string) {
  let code = routeCode

  // Replace the import
  code = code.replace(
    /import { createFileRoute } from ['"]@tanstack\/react-router['"]/g,
    `import { createFileRoute } from '@tanstack/react-router'`,
  )

  // Extract route path and definition, then transform the route declaration
  const routeMatch = code.match(
    /export\s+const\s+Route\s*=\s*createFileRoute\(['"]([^'"]+)['"]\)\s*\(\{([^}]+)\}\)/,
  )

  let path = ''

  if (routeMatch) {
    const fullMatch = routeMatch[0]
    path = routeMatch[1]
    const routeDefinition = routeMatch[2]
    code = code.replace(
      fullMatch,
      `export const Route = createFileRoute('${path}')({${routeDefinition}})`,
    )
  } else {
    console.error(`No route found in the file: ${routeFile}`)
  }

  return { url: path, code, ...routeNames(path) }
}

export async function validateAddOnSetup(environment: Environment) {
  const options = await readCurrentProjectOptions(environment)

  if (options.mode === 'code-router') {
    environment.error(
      'This project is using code-router mode.',
      'To create an add-on, the project must not use code-router mode.',
    )
    process.exit(1)
  }
}

export async function readOrGenerateAddOnInfo(
  options: PersistedOptions,
): Promise<AddOnInfo> {
  const info = existsSync(INFO_FILE)
    ? JSON.parse((await readFile(INFO_FILE)).toString())
    : ({
        id: `${options.projectName}-add-on`,
        name: `${options.projectName}-add-on`,
        version: '0.0.1',
        description: 'Add-on',
        author: 'Jane Smith <jane.smith@example.com>',
        license: 'MIT',
        link: `https://github.com/jane-smith/${options.projectName}-add-on`,
        shadcnComponents: [],
        framework: options.framework,
        modes: [options.mode],
        routes: [],
        warning: '',
        phase: 'add-on',
        type: 'add-on',
        packageAdditions: {
          scripts: {},
          dependencies: {},
          devDependencies: {},
        },
        dependsOn: options.chosenAddOns,
      } as AddOnInfo)

  if (!info.version) {
    info.version = '0.0.1'
  }

  return info
}

export async function generateProject(persistedOptions: PersistedOptions) {
  const info = await readOrGenerateAddOnInfo(persistedOptions)

  const output = await runCreateApp(
    (await createAppOptionsFromPersisted(
      persistedOptions,
    )) as Required<Options>,
  )

  return { info, output }
}

function toRelPath(path: string): string {
  return path.replace(/^\.\//, '')
}

function hashContent(content: string | Buffer): string {
  return createHash('sha256').update(content).digest('hex')
}

function readExtractedHashes(): Record<string, string> {
  if (!existsSync(EXTRACTED_STATE_FILE)) {
    return {}
  }
  try {
    return JSON.parse(readFileSync(EXTRACTED_STATE_FILE, 'utf-8'))
  } catch {
    return {}
  }
}

export async function buildAssetsDirectory(
  output: {
    files: Record<string, string>
    base64Files?: Set<string>
  },
  info: AddOnInfo,
) {
  const assetsDir = resolve(ADD_ON_DIR, ASSETS_DIR)
  const ignore = createIgnore(process.cwd())

  // Generated paths are relative, but walking '.' yields './'-prefixed ones.
  const originalFiles = Object.fromEntries(
    Object.entries(output.files).map(([file, contents]) => [
      `./${file}`,
      contents,
    ]),
  )
  const originalBase64Files = new Set(
    Array.from(output.base64Files ?? [], (file) => `./${file}`),
  )
  const changedFiles: Record<string, string> = {}
  await compareFilesRecursively(
    '.',
    ignore,
    originalFiles,
    changedFiles,
    originalBase64Files,
  )

  const extractedHashes = readExtractedHashes()
  let hashesChanged = false
  const activeTargetRelPaths = new Set<string>()

  for (const file of Object.keys(changedFiles).filter(
    (file) => !ADD_ON_IGNORE_FILES.includes(basename(file)),
  )) {
    let targetRelPath: string
    let content: string | Buffer
    let routeEntry: {
      url: string
      name: string
      jsName: string
      path: string
    } | null = null

    if (file.includes('/routes/') && !isBase64(changedFiles[file])) {
      const { url, code, name, jsName } = templatize(changedFiles[file], file)
      routeEntry = {
        url,
        name,
        jsName,
        path: file,
      }
      targetRelPath = `${file}.ejs`
      content = code
    } else {
      targetRelPath = file
      content = getBinaryFile(changedFiles[file]) ?? changedFiles[file]
    }

    activeTargetRelPaths.add(targetRelPath)

    const targetPath = resolve(assetsDir, targetRelPath)
    const newHash = hashContent(content)
    if (existsSync(targetPath)) {
      const currentHash = hashContent(readFileSync(targetPath))
      if (extractedHashes[targetRelPath] !== currentHash) {
        if (currentHash === newHash) {
          extractedHashes[targetRelPath] = newHash
          hashesChanged = true
        } else {
          continue
        }
      }
    }

    mkdirSync(dirname(targetPath), {
      recursive: true,
    })
    writeFileSync(targetPath, content)

    if (extractedHashes[targetRelPath] !== newHash) {
      extractedHashes[targetRelPath] = newHash
      hashesChanged = true
    }

    if (routeEntry) {
      info.routes ||= []
      // Authors edit names and icons in info.json, so only touch what moved.
      const existing =
        info.routes.find(
          (r) => r.path && toRelPath(r.path) === toRelPath(file),
        ) ??
        info.routes.find(
          (r) =>
            r.url === routeEntry.url &&
            (!r.path || !existsSync(toRelPath(r.path))),
        )
      if (!existing) {
        info.routes.push(routeEntry)
      } else if (existing.url !== routeEntry.url) {
        // Names that no longer match the old URL were customized, so keep them.
        const generated = routeNames(existing.url ?? '')
        if (existing.name === generated.name) existing.name = routeEntry.name
        if (existing.jsName === generated.jsName) {
          existing.jsName = routeEntry.jsName
        }
        existing.url = routeEntry.url
      } else if (
        existing.path &&
        toRelPath(existing.path) !== toRelPath(file)
      ) {
        existing.path = file
      }
    }
  }

  const ownAssetsDir = resolve(realpathSync('.'), ADD_ON_DIR, ASSETS_DIR)
  const removedSourcePaths = new Set<string>()
  for (const [relPath, recordedHash] of Object.entries(extractedHashes)) {
    if (activeTargetRelPaths.has(relPath)) continue

    const targetPath = resolve(ownAssetsDir, relPath)
    if (!existsSync(targetPath)) {
      delete extractedHashes[relPath]
      hashesChanged = true
      removedSourcePaths.add(
        toRelPath(relPath.endsWith('.ejs') ? relPath.slice(0, -4) : relPath),
      )
      continue
    }

    // Only clean up regular files in our own assets, never through a symlink.
    if (
      !targetPath.startsWith(ownAssetsDir + sep) ||
      realpathSync(targetPath) !== targetPath ||
      !statSync(targetPath).isFile()
    ) {
      continue
    }

    const currentHash = hashContent(readFileSync(targetPath))
    if (currentHash === recordedHash) {
      unlinkSync(targetPath)
      delete extractedHashes[relPath]
      hashesChanged = true
      removedSourcePaths.add(
        toRelPath(relPath.endsWith('.ejs') ? relPath.slice(0, -4) : relPath),
      )
    }
  }

  if (removedSourcePaths.size > 0 && info.routes) {
    info.routes = info.routes.filter(
      (r) => !r.path || !removedSourcePaths.has(toRelPath(r.path)),
    )
  }

  if (hashesChanged) {
    mkdirSync(resolve(dirname(EXTRACTED_STATE_FILE)), { recursive: true })
    writeFileSync(
      EXTRACTED_STATE_FILE,
      JSON.stringify(extractedHashes, null, 2),
    )
  }
}

export async function updateAddOnInfo(environment: Environment) {
  const { info, output } = await generateProject(
    await readCurrentProjectOptions(environment),
  )

  info.packageAdditions = createPackageAdditions(
    JSON.parse(output.files['package.json']),
    JSON.parse((await readFile('package.json')).toString()),
  )

  await buildAssetsDirectory(output, info)

  mkdirSync(resolve(dirname(INFO_FILE)), { recursive: true })
  writeFileSync(INFO_FILE, JSON.stringify(info, null, 2))
}

export async function compileAddOn(environment: Environment) {
  const info = await readOrGenerateAddOnInfo(
    await readCurrentProjectOptions(environment),
  )

  const assetsDir = resolve(ADD_ON_DIR, ASSETS_DIR)

  const compiledInfo: AddOnCompiled = {
    ...info,
    // The directory only exists once a changed file has been extracted.
    files: existsSync(assetsDir) ? await recursivelyGatherFiles(assetsDir) : {},
    deletedFiles: [],
  }

  writeFileSync(COMPILED_FILE, JSON.stringify(compiledInfo, null, 2))
}

export async function initAddOn(environment: Environment) {
  await validateAddOnSetup(environment)
  await updateAddOnInfo(environment)
  await compileAddOn(environment)
}

export async function devAddOn(environment: Environment) {
  await initAddOn(environment)

  environment.info(
    'Add-on dev mode is running.',
    'Watching project files and recompiling add-on output on changes. Press Ctrl+C to stop.',
  )

  const abortController = new AbortController()
  let debounceTimeout: ReturnType<typeof setTimeout> | undefined

  const rerun = async () => {
    try {
      await updateAddOnInfo(environment)
      await compileAddOn(environment)
      environment.info(
        'Add-on updated.',
        'Compiled add-on.json and refreshed .add-on',
      )
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      environment.error('Failed to rebuild add-on.', message)
    }
  }

  process.once('SIGINT', () => {
    abortController.abort()
  })

  try {
    for await (const event of watch(process.cwd(), {
      recursive: true,
      signal: abortController.signal,
    })) {
      const file = event.filename?.toString()
      if (!file || shouldIgnoreDevPath(file)) continue

      if (debounceTimeout) {
        clearTimeout(debounceTimeout)
      }

      debounceTimeout = setTimeout(() => {
        void rerun()
      }, 200)
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    if (!message.includes('aborted')) {
      throw error
    }
  }
}

export async function loadRemoteAddOn(url: string): Promise<AddOn> {
  const response = await fetch(url)
  const jsonContent = await response.json()

  const checked = AddOnCompiledSchema.safeParse(jsonContent)
  if (!checked.success) {
    throw new Error(`Invalid add-on: ${url}`)
  }

  const addOn = checked.data
  addOn.id = url
  const out = {
    ...addOn,
    getFiles: () => Promise.resolve(Object.keys(addOn.files)),
    getFileContents: (path: string) => Promise.resolve(addOn.files[path]),
    getDeletedFiles: () => Promise.resolve(addOn.deletedFiles),
  }
  return out
}
