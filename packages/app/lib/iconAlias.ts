import { iconAliasPrefix } from '@/app/constants'
import type { ResolvedIcon } from '@/app/types'

/** True when `icon` is an alias reference such as `'$close'`. */
export const isIconAlias = (icon: string): boolean => icon.startsWith(iconAliasPrefix) && icon.length > 1

/**
 * Resolves `'$name'` through `aliases`; any other value is returned unchanged (`'mdi-home'`).
 * An unknown alias resolves to an empty icon (no class), so the component still renders.
 */
export const resolveIconAlias = (icon: string, aliases: Readonly<Record<string, string | undefined>>): ResolvedIcon => {
  if (!isIconAlias(icon)) {
    return { icon, unknownAlias: null }
  }

  const name = icon.slice(iconAliasPrefix.length)
  const aliasIcon = Object.prototype.hasOwnProperty.call(aliases, name) ? aliases[name] : undefined

  return aliasIcon ? { icon: aliasIcon, unknownAlias: null } : { icon: '', unknownAlias: name }
}
