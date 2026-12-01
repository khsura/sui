import { type IconAliases } from '@/app/types'

/**
 * Built-in icon of every alias (Material Design Icons classes). These are exactly the icons
 * SUI components rendered before aliases existed, so the default look does not change.
 */
export const defaultIconAliases = {
  close: 'mdi-close',
  clear: 'mdi-close',
  plus: 'mdi-plus',
  minus: 'mdi-minus',
  expand: 'mdi-chevron-down',
  collapse: 'mdi-chevron-up',
  dropdown: 'mdi-chevron-down',
  prev: 'mdi-chevron-left',
  next: 'mdi-chevron-right',
  first: 'mdi-chevron-double-left',
  last: 'mdi-chevron-double-right',
  calendar: 'mdi-calendar',
  delimiter: 'mdi-circle',
  tableGroupExpand: 'mdi-chevron-right',
  tableGroupCollapse: 'mdi-chevron-down',
  file: 'mdi-paperclip',
  upload: 'mdi-cloud-upload-outline',
  account: 'mdi-account',
} satisfies IconAliases
