import { useAppProviderRepository } from '@/app/repositories/core/appProviderRepository'
import { defaultIconAliases } from '@/app/configs'
import type { IconAliases } from '@/app/types'

/**
 * Where SIcon reads the alias map from: the app-level `createSUI({ icons: { aliases } })`,
 * already merged with the built-in defaults. Reads reactive state, so icons re-render when it changes.
 */
export const useIconAliasRepository = () => {
  const { appState } = useAppProviderRepository()
  // An app state built without `createSUI` (a hand-made provider) may lack `icons`.
  const getAliases = (): IconAliases => ({ ...defaultIconAliases, ...appState.icons?.aliases })

  return {
    getAliases,
  }
}
