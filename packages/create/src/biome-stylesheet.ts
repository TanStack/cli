import type { Environment, FileBundleHandler } from './types.js'

const TAILWIND_IMPORT = /@import\s+["']tailwindcss["']/

// Starters are written after toolchains and may move or delete the stylesheet
// the generated Biome config points at. Retarget it to the starter's Tailwind
// stylesheet, or drop it, so Biome doesn't stop on a missing file.
export async function reconcileBiomeTailwindStylesheet(
  environment: Environment,
  starter: FileBundleHandler,
  join: (...parts: Array<string>) => string,
  targetDir: string,
) {
  const configPath = join(targetDir, 'biome.json')
  if (!environment.exists(configPath)) return

  const contents = await environment.readFile(configPath)
  const stylesheet: unknown = JSON.parse(contents).tailwind?.stylesheet
  if (typeof stylesheet !== 'string') return
  if (environment.exists(join(targetDir, stylesheet))) return

  let replacement: string | undefined
  for (const file of await starter.getFiles()) {
    if (!file.endsWith('.css')) continue
    if (TAILWIND_IMPORT.test(await starter.getFileContents(file))) {
      replacement = `./${file.replace(/^\.?\//, '')}`
      break
    }
  }

  const quoted = JSON.stringify(stylesheet)
  const updated = replacement
    ? contents.replace(quoted, JSON.stringify(replacement))
    : contents.replace(
        new RegExp(
          `\\s*"tailwind":\\s*\\{\\s*"stylesheet":\\s*${quoted.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*\\},?`,
        ),
        '',
      )
  await environment.writeFile(configPath, updated)
}
