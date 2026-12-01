import type { PropsGroupItem } from './core'
import { type MaterialDesignIcon, type SizePropertyType } from '@/app/types'

export type PropsExpansionPanels = {
  expandIcon?: MaterialDesignIcon
  expandIconSize?: SizePropertyType
  multiple?: boolean
  mandatory?: boolean
  modelValue?: Array<string | number> | null
}

export type PropsExpansionPanel = PropsGroupItem<string | number> & {
  /**
   * Identifies the panel in the `SExpansionPanels` v-model: the panel is open while its
   * value is in the model. Same as `index`; `value` wins when both are set. Without either,
   * the panel's `:key` is used.
   */
  value?: string | number | null
}
