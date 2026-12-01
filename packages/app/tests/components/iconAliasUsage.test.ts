import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, test } from 'vitest'
import { defaultIconAliases } from '@/app/configs'
import { iconAliasNames } from '@/app/constants'

const appRoot = path.join(import.meta.dirname, '../..')
const repoRoot = path.join(appRoot, '../..')
const componentsRoot = path.join(appRoot, 'components')
// Files outside `components/` that hold the icon a component draws by default.
const componentIconDefaultFiles = ['constants/avatar.ts', 'constants/numberInput.ts', 'configs/fileInput.ts']
/**
 * Raw icon names a component may still contain, keyed by `file:mdi-name`, each with the reason.
 * Empty on purpose: components use `$alias` icons only. Add an entry only when an alias truly cannot work.
 */
const allowedHardCodedIcons: Record<string, string> = {}
const hardCodedIconPattern = /\bmdi-[a-z0-9-]+/g
const sourceFilePattern = /\.(?:vue|ts|tsx)$/

const listSourceFiles = (directory: string): string[] =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name)

    if (entry.isDirectory()) {
      return listSourceFiles(entryPath)
    }

    return sourceFilePattern.test(entry.name) ? [entryPath] : []
  })

const findHardCodedIcons = (filePath: string): string[] => {
  const relativePath = path.relative(appRoot, filePath)
  const matches = readFileSync(filePath, 'utf8').match(hardCodedIconPattern) ?? []

  return matches.map((icon) => `${relativePath}:${icon}`).filter((key) => !(key in allowedHardCodedIcons))
}

describe('icon aliases in components', () => {
  test('no component hard-codes an mdi- icon name (use a $alias)', () => {
    const files = [
      ...listSourceFiles(componentsRoot),
      ...componentIconDefaultFiles.map((file) => path.join(appRoot, file)),
    ]

    expect(files.flatMap(findHardCodedIcons)).toEqual([])
  })

  test('every allow-list entry still matches a hard-coded icon', () => {
    const files = listSourceFiles(componentsRoot)

    const found = new Set(
      files.flatMap((filePath) => {
        const relativePath = path.relative(appRoot, filePath)

        return (readFileSync(filePath, 'utf8').match(hardCodedIconPattern) ?? []).map(
          (icon) => `${relativePath}:${icon}`,
        )
      }),
    )

    expect(Object.keys(allowedHardCodedIcons).filter((key) => !found.has(key))).toEqual([])
  })

  test('the default alias map covers exactly the built-in alias names', () => {
    expect(Object.keys(defaultIconAliases).sort()).toEqual([...iconAliasNames].sort())
  })

  test.each([
    'packages/app/docs/components/icon.md',
    'plugins/sui-plugin/skills/sui-component/references/icon.md',
    'plugins/sui-plugin/skills/sui-getting-started/SKILL.md',
  ])('%s documents every alias with its default icon', (docPath) => {
    const doc = readFileSync(path.join(repoRoot, docPath), 'utf8')

    const missing = Object.entries(defaultIconAliases)
      .map(([name, icon]) => `| \`$${name}\` | \`${icon}\` |`)
      .filter((row) => !doc.includes(row))

    expect(missing).toEqual([])
  })
})
