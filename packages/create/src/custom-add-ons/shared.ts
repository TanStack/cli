import { readdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createApp } from '../create-app.js'
import { createMemoryEnvironment } from '../environment.js'
import { finalizeAddOns, populateAddOnOptionsDefaults } from '../add-ons.js'
import { getFrameworkById } from '../frameworks.js'
import { readConfigFileFromEnvironment } from '../config-file.js'
import { getBinaryFile, readFileHelper, toCleanPath } from '../file-helpers.js'
import { loadStarter } from '../custom-add-ons/starter.js'

import type { Environment, Options, SerializedOptions } from '../types.js'
import type { PersistedOptions } from '../config-file.js'

export function createPackageAdditions(
  originalPackageJson: Record<string, any>,
  currentPackageJson: Record<string, any>,
) {
  const packageAdditions: Record<string, any> = {}

  const scripts: Record<string, any> = {}
  for (const script of Object.keys(currentPackageJson.scripts || {})) {
    if (
      originalPackageJson.scripts[script] !== currentPackageJson.scripts[script]
    ) {
      scripts[script] = currentPackageJson.scripts[script]
    }
  }
  packageAdditions.scripts = Object.keys(scripts).length ? scripts : undefined

  const dependencies: Record<string, string> = {}
  for (const dependency of Object.keys(currentPackageJson.dependencies || {})) {
    if (
      originalPackageJson.dependencies[dependency] !==
      currentPackageJson.dependencies[dependency]
    ) {
      dependencies[dependency] = currentPackageJson.dependencies[dependency]
    }
  }
  packageAdditions.dependencies = Object.keys(dependencies).length
    ? dependencies
    : undefined

  const devDependencies: Record<string, string> = {}
  for (const dependency of Object.keys(
    currentPackageJson.devDependencies || {},
  )) {
    if (
      originalPackageJson.devDependencies[dependency] !==
      currentPackageJson.devDependencies[dependency]
    ) {
      devDependencies[dependency] =
        currentPackageJson.devDependencies[dependency]
    }
  }
  packageAdditions.devDependencies = Object.keys(devDependencies).length
    ? devDependencies
    : undefined

  return packageAdditions
}

export async function createAppOptionsFromPersisted(
  json: PersistedOptions,
): Promise<Options> {
  /* eslint-disable unused-imports/no-unused-vars */
  const { version, ...rest } = json
  /* eslint-enable unused-imports/no-unused-vars */
  const framework = getFrameworkById(rest.framework)
  const bundler = json.bundler ?? 'vite'
  const chosenAddOns = await finalizeAddOns(
    framework!,
    json.mode!,
    [...json.chosenAddOns],
    bundler,
  )
  return {
    ...rest,
    mode: json.mode!,
    projectName: json.projectName!,
    typescript: json.typescript!,
    tailwind: json.tailwind!,
    git: json.git!,
    packageManager: json.packageManager!,
    targetDir: '',
    framework: framework!,
    bundler,
    starter: json.starter ? await loadStarter(json.starter) : undefined,
    chosenAddOns,
    addOnOptions: populateAddOnOptionsDefaults(chosenAddOns),
    intent: json.intent ?? false,
  }
}

export function createSerializedOptionsFromPersisted(
  json: PersistedOptions,
): SerializedOptions {
  /* eslint-disable unused-imports/no-unused-vars */
  const { version, ...rest } = json
  /* eslint-enable unused-imports/no-unused-vars */
  return {
    ...rest,
    mode: json.mode!,
    projectName: json.projectName!,
    typescript: json.typescript!,
    tailwind: json.tailwind!,
    git: json.git!,
    packageManager: json.packageManager!,
    targetDir: '',
    framework: json.framework,
    bundler: json.bundler ?? 'vite',
    starter: json.starter,
    addOnOptions: {},
    intent: json.intent ?? false,
  }
}

export async function runCreateApp(options: Required<Options>) {
  const { environment, output } = createMemoryEnvironment()

  const targetDir = resolve(process.cwd())
  const base64Files = new Set<string>()
  const toKey = (path: string) =>
    toCleanPath(resolve(process.cwd(), path), targetDir)

  const startRun = environment.startRun
  environment.startRun = () => {
    base64Files.clear()
    startRun()
  }

  const writeFile = environment.writeFile
  environment.writeFile = (path, contents) => {
    base64Files.delete(toKey(path))
    return writeFile(path, contents)
  }

  const writeFileBase64 = environment.writeFileBase64
  environment.writeFileBase64 = (path, contents) => {
    base64Files.add(toKey(path))
    return writeFileBase64(path, contents)
  }

  const appendFile = environment.appendFile
  environment.appendFile = (path, contents) => {
    base64Files.delete(toKey(path))
    return appendFile(path, contents)
  }

  const copyFile = environment.copyFile
  environment.copyFile = (from, to) => {
    const dest = toKey(to)
    if (base64Files.has(toKey(from))) {
      base64Files.add(dest)
    } else {
      base64Files.delete(dest)
    }
    return copyFile(from, to)
  }

  const deleteFile = environment.deleteFile
  environment.deleteFile = (path) => {
    base64Files.delete(toKey(path))
    return deleteFile(path)
  }

  await createApp(environment, {
    ...options,
    targetDir,
  })

  output.files = Object.fromEntries(
    Object.entries(output.files).map(([key, value]) => [
      toCleanPath(key, targetDir),
      value,
    ]),
  )

  return { ...output, base64Files }
}

function isUnchanged(
  generated: string | undefined,
  contents: string,
  isBase64Generated: boolean,
) {
  if (generated === undefined) return false
  const onDisk = Buffer.from(getBinaryFile(contents) ?? contents)
  const expected = isBase64Generated
    ? Buffer.from(getBinaryFile(generated) ?? generated)
    : Buffer.from(generated)
  return onDisk.equals(expected)
}

export async function compareFilesRecursively(
  path: string,
  ignore: (filePath: string) => boolean,
  original: Record<string, string>,
  changedFiles: Record<string, string>,
  base64Files?: Set<string>,
) {
  const files = await readdir(path, { withFileTypes: true })
  for (const file of files) {
    const filePath = `${path}/${file.name}`
    if (!ignore(file.name)) {
      if (file.isDirectory()) {
        await compareFilesRecursively(
          filePath,
          ignore,
          original,
          changedFiles,
          base64Files,
        )
      } else {
        const contents = await readFileHelper(filePath)
        if (
          !isUnchanged(
            original[filePath],
            contents,
            base64Files?.has(filePath) ?? false,
          )
        ) {
          changedFiles[filePath] = contents
        }
      }
    }
  }
}

export async function readCurrentProjectOptions(environment: Environment) {
  const persistedOptions = await readConfigFileFromEnvironment(
    environment,
    process.cwd(),
  )
  if (!persistedOptions) {
    environment.error(
      'There is no .cta.json file in your project.',
      `This is probably because this was created with an older version of create-tsrouter-app.`,
    )
    process.exit(1)
  }
  return persistedOptions
}
