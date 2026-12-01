/** Prefix that marks an `icon` value as an alias: `icon="$close"` renders `icons.aliases.close`. */
export const iconAliasPrefix = '$'

/**
 * Names of the built-in icon aliases. SUI components only ever render these (`'$close'`,
 * `'$expand'`, …), never a raw icon class, so `createSUI({ icons: { aliases } })` swaps every
 * built-in icon in one place.
 */
export const iconAliasNames = [
  'close',
  'clear',
  'plus',
  'minus',
  'expand',
  'collapse',
  'dropdown',
  'prev',
  'next',
  'first',
  'last',
  'calendar',
  'delimiter',
  'tableGroupExpand',
  'tableGroupCollapse',
  'file',
  'upload',
  'account',
] as const
