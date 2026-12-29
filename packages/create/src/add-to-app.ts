import { basename, resolve } from 'node:path'

import { CONFIG_FILE } from './constants.js'
import { finalizeAddOns, populateAddOnOptionsDefaults } from './add-ons.js'
import { getFrameworkById } from './frameworks.js'
import { createMemoryEnvironment } from './environment.js'
import { createApp } from './create-app.js'
import {
  readConfigFileFromEnvironment,
  writeConfigFileToEnvironment,
} from './config-file.js'
import { formatCommand } from './utils.js'
import { detectPnpmVersion, packageManagerInstall } from './package-manager.js'
import {
  getBinaryFile,
  isBase64,
  recursivelyGatherFilesFromEnvironment,
} from './file-helpers.js'
import { mergePackageJSON } from './package-json.js'
import { preserveIntentConfiguration } from './intent-policy.js'
import {
  mergePnpmWorkspace,
  pnpmBuildDependencies,
  standalonePnpmNpmrc,
} from './pnpm-workspace.js'
import { runSpecialSteps } from './special-steps/index.js'
import { loadStarter } from './custom-add-ons/starter.js'
import { setupIntent } from './integrations/intent.js'

import type { AddOn, Environment, Options } from './types.js'
import type { PersistedOptions } from './config-file.js'

const ENV_FILE_NAMES = new Set(['.env', '.env.local', '.env.example'])
const ENV_VARIABLE_PATTERN = /^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=/

async function areFileContentsEqual(
  environment: Environment,
  filePath: string,
  currentContents: string,
  generatedContents: string,
): Promise<boolean> {
  if (isBase64(generatedContents)) {
    // Text read without byte access may be lossy, so it cannot prove equality.
    if (!environment.readFileBuffer && !isBase64(currentContents)) {
      return false
    }

    const generatedBytes = Buffer.from(getBinaryFile(generatedContents)!)
    const currentBytes = environment.readFileBuffer
      ? Buffer.from(await environment.readFileBuffer(filePath))
      : Buffer.from(getBinaryFile(currentContents)!)
    return currentBytes.equals(generatedBytes)
  }

  return currentContents === generatedContents
}

function mergeEnvFileContents(existing: string, generated: string) {
  const declaredVariables = new Set<string>()
  for (const line of existing.split(/\r?\n/)) {
    const match = line.match(ENV_VARIABLE_PATTERN)
    if (match) {
      declaredVariables.add(match[1])
    }
  }

  const additions: Array<string> = []
  for (const block of generated.split(/\r?\n(?:[ \t]*\r?\n)+/)) {
    const blockLines = block.split(/\r?\n/)
    while (blockLines.at(-1) === '') {
      blockLines.pop()
    }
    const lines: Array<string> = []
    let addedVariableCount = 0
    for (const line of blockLines) {
      const match = line.match(ENV_VARIABLE_PATTERN)
      if (!match) {
        lines.push(line)
        continue
      }
      if (declaredVariables.has(match[1])) {
        continue
      }

      declaredVariables.add(match[1])
      addedVariableCount++
      lines.push(line)
    }

    if (addedVariableCount > 0) {
      additions.push(lines.join('\n'))
    }
  }

  if (additions.length === 0) {
    return existing
  }

  const separator = existing.length
    ? existing.endsWith('\n\n')
      ? ''
      : existing.endsWith('\n')
        ? '\n'
        : '\n\n'
    : ''
  const trailingNewline = generated.endsWith('\n') ? '\n' : ''
  return `${existing}${separator}${additions.join('\n\n')}${trailingNewline}`
}

export async function hasPendingGitChanges(
  environment: Environment,
  cwd: string,
) {
  const { stdout } = await environment.execute(
    'git',
    ['status', '--porcelain'],
    cwd,
  )
  return stdout.length > 0
}

function setOwnProperty(
  target: Record<string, any>,
  key: string,
  value: unknown,
) {
  Object.defineProperty(target, key, {
    value,
    enumerable: true,
    writable: true,
    configurable: true,
  })
}

function cloneRecord(record: Record<string, any>): Record<string, any> {
  const copy: Record<string, any> = {}
  for (const [key, value] of Object.entries(record)) {
    setOwnProperty(copy, key, value)
  }
  return copy
}

function isRecord(value: unknown): value is Record<string, any> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

function mergeAddOnOptions(
  defaults: Record<string, Record<string, any>>,
  existing?: unknown,
): Record<string, Record<string, any>> | undefined {
  if (Object.keys(defaults).length === 0) {
    return existing as Record<string, Record<string, any>> | undefined
  }

  const merged: Record<string, any> = {}

  if (isRecord(existing)) {
    for (const [addOnId, optionValues] of Object.entries(existing)) {
      setOwnProperty(
        merged,
        addOnId,
        isRecord(optionValues) ? cloneRecord(optionValues) : optionValues,
      )
    }
  }

  for (const [addOnId, defaultValues] of Object.entries(defaults)) {
    const existingForAddOn = Object.prototype.hasOwnProperty.call(
      merged,
      addOnId,
    )
      ? merged[addOnId]
      : undefined
    const current = isRecord(existingForAddOn)
      ? cloneRecord(existingForAddOn)
      : {}
    for (const [key, defaultValue] of Object.entries(defaultValues)) {
      if (
        !Object.prototype.hasOwnProperty.call(current, key) ||
        current[key] === undefined ||
        current[key] === null
      ) {
        setOwnProperty(current, key, defaultValue)
      }
    }
    setOwnProperty(merged, addOnId, current)
  }

  return merged
}

async function createOptions(
  json: PersistedOptions,
  addOns: Array<string>,
  targetDir: string,
): Promise<Options> {
  const framework = getFrameworkById(json.framework)
  const bundler = json.bundler ?? 'vite'

  const starter = json.starter ? await loadStarter(json.starter) : undefined
  const chosenAddOns = await finalizeAddOns(framework!, json.mode!, [
    ...json.chosenAddOns,
    ...addOns,
  ], bundler)

  if (bundler === 'rsbuild') {
    assertNoExclusiveAddOnConflicts(chosenAddOns)
  }

  const addOnOptions = mergeAddOnOptions(
    populateAddOnOptionsDefaults(chosenAddOns),
    json.addOnOptions,
  )

  return {
    ...json,
    framework,
    bundler,
    tailwind:
      (json.tailwind ?? true) ||
      chosenAddOns.some((addOn) => addOn.tailwind === true),
    addOns: true,
    chosenAddOns,
    addOnOptions,
    targetDir,
    starter,
    intent: json.intent ?? false,
  } as Options
}

function assertNoExclusiveAddOnConflicts(addOns: Array<AddOn>) {
  const selectedByExclusiveGroup = new Map<string, AddOn>()

  for (const addOn of addOns) {
    for (const exclusive of addOn.exclusive ?? []) {
      const selected = selectedByExclusiveGroup.get(exclusive)
      if (selected && selected.id !== addOn.id) {
        throw new Error(
          `Cannot combine ${selected.name} and ${addOn.name}. Add-ons in the "${exclusive}" group are mutually exclusive.`,
        )
      }
      selectedByExclusiveGroup.set(exclusive, addOn)
    }
  }
}

async function runCreateApp(options: Required<Options>, packageManagerVersion?: string) {
  const { environment, output } = createMemoryEnvironment(options.targetDir)
  await createApp(environment, options, { existingProject: true, packageManagerVersion })
  return output
}

export async function getCurrentConfiguration(
  environment: Environment,
  cwd: string,
) {
  const persistedOptions = await readConfigFileFromEnvironment(environment, cwd)
  if (!persistedOptions) {
    environment.error(
      'There is no .cta.json file in your project.',
      'This is probably because this was created with an older version of create-tsrouter-app.',
    )
    return undefined
  }

  return persistedOptions
}

export async function writeFiles(
  environment: Environment,
  cwd: string,
  output: {
    files: Record<string, string>
    deletedFiles: Array<string>
  },
  forced: boolean,
) {
  const toRelativePath = (filePath: string) => {
    const normalizedFilePath = filePath.replace(/\\/g, '/')
    const normalizedCwd = cwd.replace(/\\/g, '/')
    const cwdWithoutDrive = normalizedCwd.replace(/^[a-zA-Z]:/, '')
    const cwdWithoutDriveNoLeading = cwdWithoutDrive.replace(/^\/+/, '')

    if (normalizedFilePath === normalizedCwd) {
      return ''
    }
    if (normalizedFilePath.startsWith(`${normalizedCwd}/`)) {
      return normalizedFilePath.slice(normalizedCwd.length + 1)
    }
    if (normalizedFilePath === cwdWithoutDrive) {
      return ''
    }
    if (normalizedFilePath.startsWith(`${cwdWithoutDrive}/`)) {
      return normalizedFilePath.slice(cwdWithoutDrive.length + 1)
    }
    if (normalizedFilePath === cwdWithoutDriveNoLeading) {
      return ''
    }
    if (normalizedFilePath.startsWith(`${cwdWithoutDriveNoLeading}/`)) {
      return normalizedFilePath.slice(cwdWithoutDriveNoLeading.length + 1)
    }

    return normalizedFilePath.replace(/^\/+/, '')
  }

  const relativeOutputFiles = Object.keys(output.files).reduce<
    Record<string, string>
  >((acc, filePath) => {
    acc[toRelativePath(filePath)] = output.files[filePath]
    return acc
  }, {})

  const currentFiles = await recursivelyGatherFilesFromEnvironment(
    environment,
    cwd,
    false,
  )

  // Ignored files still need merge and overwrite protection when targeted.
  const outputTargets = new Set(Object.keys(relativeOutputFiles))
  if (Object.prototype.hasOwnProperty.call(relativeOutputFiles, 'pnpm-workspace.yaml')) {
    outputTargets.add('.npmrc')
  }
  for (const relativeFile of outputTargets) {
    const target = resolve(cwd, relativeFile)
    if (
      !Object.prototype.hasOwnProperty.call(currentFiles, relativeFile) &&
      environment.exists(target) &&
      !environment.isDirectory(target)
    ) {
      currentFiles[relativeFile] = await environment.readFile(target)
    }
  }

  for (const [relativeFile, generatedContents] of Object.entries(
    relativeOutputFiles,
  )) {
    if (relativeFile === 'pnpm-workspace.yaml') {
      const generatedPackage = relativeOutputFiles['package.json']
      if (generatedPackage) {
        const currentPackage = currentFiles['package.json'] ? JSON.parse(currentFiles['package.json']) : {}
        const mergedPackage = mergePackageJSON(currentPackage, JSON.parse(generatedPackage))
        relativeOutputFiles[relativeFile] = await mergePnpmWorkspace(currentFiles[relativeFile] ?? generatedContents, pnpmBuildDependencies(mergedPackage), pnpmBuildDependencies(currentPackage))
        const npmrc = await standalonePnpmNpmrc(
          currentFiles[relativeFile],
          relativeOutputFiles[relativeFile],
          relativeOutputFiles['.npmrc'] ?? currentFiles['.npmrc'],
        )
        if (npmrc !== undefined) relativeOutputFiles['.npmrc'] = npmrc
      }
    }
    if (
      ENV_FILE_NAMES.has(basename(relativeFile)) &&
      relativeFile in currentFiles
    ) {
      relativeOutputFiles[relativeFile] = mergeEnvFileContents(
        currentFiles[relativeFile],
        generatedContents,
      )
    }
  }

  const overwrittenFiles: Array<string> = []
  const changedFiles: Array<string> = []
  for (const relativeFile of Object.keys(relativeOutputFiles)) {
    if (Object.prototype.hasOwnProperty.call(currentFiles, relativeFile)) {
      const isEqual = await areFileContentsEqual(
        environment,
        resolve(cwd, relativeFile),
        currentFiles[relativeFile],
        relativeOutputFiles[relativeFile],
      )
      if (!isEqual) {
        overwrittenFiles.push(relativeFile)
      }
    } else {
      changedFiles.push(relativeFile)
    }
  }

  const deletedFiles = output.deletedFiles
    .map(toRelativePath)
    .filter((file) => environment.exists(resolve(cwd, file)))

  if (!forced && (overwrittenFiles.length || deletedFiles.length)) {
    environment.warn(
      'The following files will be changed or deleted',
      [...overwrittenFiles, ...deletedFiles].join('\n'),
    )
    const shouldContinue = await environment.confirm('Do you want to continue?')
    if (!shouldContinue) {
      throw new Error('User cancelled')
    }
  }

  for (const relativeFilePath of deletedFiles) {
    await environment.deleteFile(resolve(cwd, relativeFilePath))
  }

  environment.startStep({
    id: 'write-files',
    type: 'file',
    message: 'Writing add-on files...',
  })

  for (const file of [...changedFiles, ...overwrittenFiles]) {
    const fName = basename(file)
    const contents = relativeOutputFiles[file]
    if (fName === 'package.json') {
      const currentJson = JSON.parse(
        await environment.readFile(resolve(cwd, file)),
      )
      const newJSON = mergePackageJSON(currentJson, JSON.parse(contents))
      preserveIntentConfiguration(newJSON, currentJson)
      await environment.writeFile(
        resolve(cwd, file),
        JSON.stringify(newJSON, null, 2),
      )
    } else if (fName !== CONFIG_FILE) {
      if (isBase64(contents)) {
        await environment.writeFileBase64(resolve(cwd, file), contents)
      } else {
        await environment.writeFile(resolve(cwd, file), contents)
      }
    }
  }

  environment.finishStep('write-files', 'Add-on files written')
}

export async function runNewCommands(
  environment: Environment,
  originalOptions: PersistedOptions,
  cwd: string,
  output: {
    commands: Array<{
      command: string
      args: Array<string>
    }>
  },
  packageManagerVersion?: string,
) {
  const originalOutput = await runCreateApp({
    ...(await createOptions(originalOptions, [], cwd)),
  } as Required<Options>, packageManagerVersion)

  const originalCommands = new Set(
    originalOutput.commands.map((c) => [c.command, ...c.args].join(' ')),
  )

  for (const command of output.commands) {
    const commandString = [command.command, ...command.args].join(' ')
    if (!originalCommands.has(commandString)) {
      environment.startStep({
        id: 'run-commands',
        type: 'command',
        message: `Running ${formatCommand({ command: command.command, args: command.args })}...`,
      })
      await environment.execute(command.command, command.args, cwd, {
        inherit: true,
      })
      environment.finishStep('run-commands', 'Setup commands complete')
    }
  }
}

export async function addToApp(
  environment: Environment,
  addOns: Array<string>,
  cwd: string,
  options?: {
    forced?: boolean
    intent?: boolean
  },
) {
  const persistedOptions = await getCurrentConfiguration(environment, cwd)
  if (!persistedOptions) {
    return
  }

  if (!options?.forced && (await hasPendingGitChanges(environment, cwd))) {
    throw new Error(
      'You have pending git changes. Please commit or stash them before adding add-ons.',
    )
  }

  environment.intro(`Adding ${addOns.join(', ')} to the project...`)
  environment.startStep({
    id: 'processing-new-app-setup',
    type: 'file',
    message: 'Processing new app setup...',
  })

  const newOptions = await createOptions(persistedOptions, addOns, cwd)
  newOptions.intent = options?.intent ?? persistedOptions.intent ?? true
  const needsBuildApproval = newOptions.chosenAddOns.some((addOn) => addOn.command?.allowBuilds?.length) || newOptions.starter?.command?.allowBuilds?.length
  const packageManagerVersion = newOptions.packageManager === 'pnpm' && needsBuildApproval
    ? await detectPnpmVersion(environment, cwd)
    : undefined

  const output = await runCreateApp({
    ...newOptions,
    targetDir: cwd,
  } as Required<Options>, packageManagerVersion)

  await writeFiles(environment, cwd, output, !!options?.forced)

  environment.finishStep(
    'processing-new-app-setup',
    'Application files written',
  )

  // Run any special steps for the new add-ons

  const specialSteps = new Set<string>([])
  for (const addOn of newOptions.chosenAddOns) {
    for (const step of addOn.addOnSpecialSteps || []) {
      if (addOns.includes(addOn.id)) {
        specialSteps.add(step)
      }
    }
  }
  if (specialSteps.size) {
    await runSpecialSteps(environment, newOptions, Array.from(specialSteps))
  }

  // Install dependencies

  environment.startStep({
    id: 'install-dependencies',
    type: 'package-manager',
    message: `Installing dependencies via ${newOptions.packageManager}...`,
  })
  const s = environment.spinner()
  s.start(`Installing dependencies via ${newOptions.packageManager}...`)
  const installResult = await packageManagerInstall(
    environment,
    newOptions.targetDir,
    newOptions.packageManager,
    undefined,
    { updateLockfile: true },
  )
  const installMessage = installResult.failed
    ? `Failed to install dependencies via ${newOptions.packageManager}`
    : 'Installed dependencies'
  s.stop(installMessage)
  environment.finishStep(
    'install-dependencies',
    installResult.failed ? installMessage : 'Dependencies installed',
  )

  // Run any post-init special steps for the new add-ons
  const postInitSpecialSteps = new Set<string>([])
  for (const addOn of newOptions.chosenAddOns) {
    for (const step of addOn.postInitSpecialSteps || []) {
      if (addOns.includes(addOn.id)) {
        postInitSpecialSteps.add(step)
      }
    }
  }
  if (postInitSpecialSteps.size) {
    await runSpecialSteps(
      environment,
      newOptions,
      Array.from(postInitSpecialSteps),
    )
  }

  // Handle new commands

  await runNewCommands(environment, persistedOptions, cwd, output, packageManagerVersion)

  await setupIntent(environment, cwd, newOptions)

  environment.startStep({
    id: 'write-config-file',
    type: 'file',
    message: 'Writing config file...',
  })
  writeConfigFileToEnvironment(environment, newOptions)
  environment.finishStep('write-config-file', 'Config file written')

  const errors = environment.getErrors()
  const summary = `Add-ons ${addOns.join(', ')} added!`
  environment.outro(
    errors.length
      ? `${summary}\n\nErrors were encountered while adding add-ons:\n\n${errors.join('\n')}`
      : summary,
  )
}
