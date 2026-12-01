import { FileInputVariant } from '@/app/constants'
import { type FileInputVariantType } from '@/app/types'

/** SFileInput's icon for each variant when the `icon` prop is not set. */
export const fileInputDefaultIcons = {
  [FileInputVariant.input]: '$file',
  [FileInputVariant.dropzone]: '$upload',
} satisfies Record<FileInputVariantType, string>
