import { computed, inject } from 'vue'
import { ProviderName } from '@/app/configs'

export const useExpandableItemService = () => {
  const { isExpanded, toggle } = inject(ProviderName.expansionPanel, {
    isExpanded: computed(() => null),
    toggle: () => undefined,
  })

  return {
    isExpanded,
    toggle,
  }
}
