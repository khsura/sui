import { computed, toValue, watchEffect, type MaybeRefOrGetter } from 'vue'
import { materialDesignIconClassPrefix } from '@/app/constants'
import { resolveIconAlias } from '@/app/lib/iconAlias'
import { useIconAliasRepository } from '@/app/repositories/iconAliasRepository'

// Each unknown alias is reported once per page, not once per rendered icon.
const reportedUnknownAliases = new Set<string>()

/**
 * The icon class SIcon renders for `icon`: `'$name'` reads `createSUI({ icons: { aliases } })`,
 * any other value is used as it is. An unknown alias renders an empty icon and warns once.
 */
export const useIconAliasService = (icon: MaybeRefOrGetter<string | null | undefined>) => {
  const { getAliases } = useIconAliasRepository()
  const resolvedIcon = computed(() => resolveIconAlias(toValue(icon) ?? '', getAliases()))

  watchEffect(() => {
    const { unknownAlias } = resolvedIcon.value

    if (unknownAlias && !reportedUnknownAliases.has(unknownAlias)) {
      reportedUnknownAliases.add(unknownAlias)
      console.warn(`[SUI] Unknown icon alias "$${unknownAlias}". Add it to createSUI({ icons: { aliases } }).`)
    }
  })

  const iconClass = computed(() => resolvedIcon.value.icon)

  // The `mdi` base class only suits MDI icons: an alias mapped to another icon font must not get it.
  const isMaterialDesignIcon = computed(
    () => !iconClass.value || iconClass.value.startsWith(materialDesignIconClassPrefix),
  )

  return {
    iconClass,
    isMaterialDesignIcon,
  }
}
