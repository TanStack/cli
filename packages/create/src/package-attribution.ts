import type { AddOn, DependencyAttribution } from './types.js'

export interface CreateAppContext {
  existingProject?: boolean
  packageManagerVersion?: string
  /** Receives dependency contributions from the rendered add-on manifests. */
  onAddOnDependencies?: (dependencies: Array<DependencyAttribution>) => void
}

const dependencySections = [
  ['dependencies', 'dependency'],
  ['devDependencies', 'devDependency'],
] as const

export function collectAddOnDependencies(
  addOn: AddOn,
  manifest: Record<string, unknown>,
): Array<DependencyAttribution> {
  return dependencySections.flatMap(([section, type]) => {
    const entries = manifest[section]
    if (!entries || typeof entries !== 'object') return []
    return Object.entries(entries).flatMap(([name, version]) =>
      typeof version === 'string'
        ? [{ name, version, type, sourceId: addOn.id, sourceName: addOn.name }]
        : [],
    )
  })
}

export function resolveAddOnDependencyVersions(
  contributions: Array<DependencyAttribution>,
  unresolved: Record<string, unknown>,
  resolved: Record<string, unknown>,
): Array<DependencyAttribution> {
  return contributions.flatMap((dep) => {
    const section =
      dep.type === 'dependency' ? 'dependencies' : 'devDependencies'
    const before = unresolved[section]
    const after = resolved[section]
    // Router-only output may remove a dependency. An overridden dependency
    // retains the version its source declared.
    if (!after || typeof after !== 'object' || !(dep.name in after)) return []
    const declared = Object.getOwnPropertyDescriptor(
      before ?? {},
      dep.name,
    )?.value
    const pinned = Object.getOwnPropertyDescriptor(after, dep.name)?.value
    return dep.version === declared && typeof pinned === 'string'
      ? [{ ...dep, version: pinned }]
      : [dep]
  })
}
