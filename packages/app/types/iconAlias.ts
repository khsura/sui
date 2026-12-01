import { type iconAliasNames } from '@/app/constants'

/** Name of a built-in icon alias, such as `close` or `expand`. */
export type IconAliasName = (typeof iconAliasNames)[number]

/** An `icon` value that reads the alias map: `'$close'`, `'$expand'`, … */
export type IconAlias = `$${IconAliasName}`

/** Icon class for every built-in alias. Extra keys add aliases of your own (`$logo`). */
export type IconAliases = Record<IconAliasName, string> & Record<string, string>

/** `createSUI({ icons })`: change some aliases; the rest keep their built-in icon. */
export interface IconOptions {
  /** Icon class per alias, such as `{ close: 'mdi-close-circle' }`. Use it in templates as `icon="$close"`. */
  aliases?: Partial<IconAliases>
}

/** Resolved `icons` app state: every built-in alias has an icon. */
export interface IconConfig {
  aliases: IconAliases
}

/** What an `icon` value resolves to: the icon class, plus the alias name when the alias is unknown. */
export type ResolvedIcon = {
  icon: string
  unknownAlias: string | null
}
