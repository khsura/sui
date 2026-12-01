import { describe, expect, test } from 'vitest'
import { isIconAlias, resolveIconAlias } from '@/app/lib'

const aliases = { close: 'mdi-close', logo: 'fa-solid fa-rocket' }

describe('resolveIconAlias', () => {
  test('resolves a known alias', () => {
    expect(resolveIconAlias('$close', aliases)).toEqual({ icon: 'mdi-close', unknownAlias: null })
    expect(resolveIconAlias('$logo', aliases)).toEqual({ icon: 'fa-solid fa-rocket', unknownAlias: null })
  })

  test('returns a plain icon class unchanged', () => {
    expect(resolveIconAlias('mdi-home', aliases)).toEqual({ icon: 'mdi-home', unknownAlias: null })
    expect(resolveIconAlias('', aliases)).toEqual({ icon: '', unknownAlias: null })
  })

  test('an unknown alias resolves to an empty icon and names the alias', () => {
    expect(resolveIconAlias('$nope', aliases)).toEqual({ icon: '', unknownAlias: 'nope' })
  })

  test('does not read inherited object keys', () => {
    expect(resolveIconAlias('$toString', aliases)).toEqual({ icon: '', unknownAlias: 'toString' })
  })

  test('a lone $ is not an alias', () => {
    expect(isIconAlias('$')).toBe(false)
    expect(resolveIconAlias('$', aliases)).toEqual({ icon: '$', unknownAlias: null })
  })
})
