import { applyEdits, findNodeAtLocation, modify, parseTree } from 'jsonc-parser'
import type { ParseError } from 'jsonc-parser'
import type { Environment } from './types.js'

const TAILWIND_IMPORT =
  /@import\s+(?:(["'])tailwindcss\1|url\(\s*(["']?)tailwindcss\2\s*\))(?=\s|;|$)/

export async function reconcileBiomeTailwindStylesheet(
  environment: Environment,
  stylesheets: ReadonlyArray<string>,
  join: (...parts: Array<string>) => string,
  targetDir: string,
) {
  const configPath = join(targetDir, 'biome.json')
  if (!environment.exists(configPath)) return

  const contents = await environment.readFile(configPath)
  const errors: Array<ParseError> = []
  const config = parseTree(contents, errors, { allowTrailingComma: true })
  if (!config || errors.length) return

  const path = ['tailwind', 'stylesheet']
  const stylesheet = findNodeAtLocation(config, path)?.value
  if (typeof stylesheet !== 'string') return
  if (environment.exists(join(targetDir, stylesheet))) return

  // The starter may move, render or delete stylesheets after Biome is written.
  let replacement: string | undefined
  for (const file of stylesheets) {
    const emittedPath = join(targetDir, file)
    if (!environment.exists(emittedPath)) continue
    const raw = await environment.readFile(emittedPath)
    // The edge environment keeps encoded starter files as written
    const css = raw.startsWith('base64::') ? atob(raw.slice(8)) : raw
    if (TAILWIND_IMPORT.test(css.replace(/\/\*[\s\S]*?\*\//g, ''))) {
      replacement = `./${file.replace(/^\.?\//, '')}`
      break
    }
  }

  const tailwind = findNodeAtLocation(config, ['tailwind'])
  const editPath =
    replacement === undefined && tailwind?.children?.length === 1
      ? ['tailwind']
      : path
  await environment.writeFile(
    configPath,
    applyEdits(contents, modify(contents, editPath, replacement, {})),
  )
}
