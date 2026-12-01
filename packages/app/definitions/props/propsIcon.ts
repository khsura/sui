import { type PropsTextColor } from './core/propsTextColor'
import { type PropsComponentTheme } from './core/propsComponentTheme'
import { type PropsSizeUnion } from './propsSizeUnion'
import { type IconAlias, type MaterialDesignIcon, type MaterialDesignIconExtra } from '@/app/types'

export type PropsIcon = {
  /**
   * Icon class to render, such as `mdi-home`, or an alias such as `$close` that reads
   * `createSUI({ icons: { aliases } })`. Built-in aliases: `$close`, `$clear`, `$plus`, `$minus`,
   * `$expand`, `$collapse`, `$dropdown`, `$prev`, `$next`, `$first`, `$last`, `$calendar`,
   * `$delimiter`, `$tableGroupExpand`, `$tableGroupCollapse`, `$file`, `$upload`, `$account`.
   * An unknown alias renders an empty icon and logs a console warning.
   */
  icon: MaterialDesignIcon | IconAlias
  extra?: Array<MaterialDesignIconExtra | string> | null
  rotated?: boolean | null
  spin?: boolean
} & PropsSizeUnion &
  PropsTextColor &
  PropsComponentTheme
