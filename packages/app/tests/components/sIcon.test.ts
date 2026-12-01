import { config, mount } from '@vue/test-utils'
import { defineComponent } from 'vue'
import { SApp, SChip, SIcon } from '@/app/components'
import { defaultIconAliases } from '@/app/configs'
import { SizeProperty } from '@/app/constants'
import { type AppStateOptions, type PropsIcon } from '@/app/definitions'
import { createSUI } from '@/app/modules'
import { mountWithApp } from '@/app/tests/_helpers'

const originalPlugins = [...config.global.plugins]

const mountIconTree = (template: string, options: AppStateOptions = {}) => {
  config.global.plugins = [createSUI(options)]

  return mount(defineComponent({ components: { SApp, SChip, SIcon }, template: `<SApp>${template}</SApp>` }))
}

describe('SIcon', () => {
  const getSIconWithBuiltinIcon = (props?: Partial<PropsIcon>) => {
    return mountWithApp(SIcon, { props: { icon: 'mdi-camera-outline', ...props } })
  }

  test('can change size of builtin icon', () => {
    const wrapper = getSIconWithBuiltinIcon({ size: SizeProperty.large })

    expect(wrapper.classes('s_icon--size__large')).toBe(true)
  })

  test('can change rotation', () => {
    const wrapper = getSIconWithBuiltinIcon({ rotated: true })

    expect(wrapper.classes('s_icon--rotated')).toBe(true)
  })

  test('can change spin', () => {
    const wrapper = getSIconWithBuiltinIcon({ spin: true })

    expect(wrapper.classes('s_icon--spin')).toBe(true)
  })

  test('can display mdi icon', () => {
    const wrapper = getSIconWithBuiltinIcon({ icon: 'mdi-rabbit' })

    expect(wrapper.classes('mdi')).toBe(true)
    expect(wrapper.classes('mdi-rabbit')).toBe(true)
    expect(wrapper.find('svg').exists()).toBe(false)
  })

  test('can change color using theme props - dark', () => {
    const wrapper = getSIconWithBuiltinIcon({ theme: 'dark' })

    expect(wrapper.classes('s_dark')).toBe(true)
    expect(wrapper.classes('s_light')).toBe(false)
  })

  test('can change color using theme props - light', () => {
    const wrapper = getSIconWithBuiltinIcon({ theme: 'light' })

    expect(wrapper.classes('s_dark')).toBe(false)
    expect(wrapper.classes('s_light')).toBe(true)
  })

  describe('icon aliases', () => {
    afterEach(() => {
      config.global.plugins = originalPlugins
      vi.restoreAllMocks()
    })

    test.each(Object.entries(defaultIconAliases))('$%s renders %s by default', (name, icon) => {
      const wrapper = getSIconWithBuiltinIcon({ icon: `$${name}` })

      expect(wrapper.classes()).toContain(icon)
      expect(wrapper.classes('mdi')).toBe(true)
      expect(wrapper.classes()).not.toContain(`$${name}`)
    })

    test('createSUI icons.aliases overrides one alias and keeps the rest', () => {
      const wrapper = mountIconTree(
        '<SIcon icon="$close" data-testid="close" /><SIcon icon="$prev" data-testid="prev" />',
        { icons: { aliases: { close: 'mdi-close-circle' } } },
      )

      expect(wrapper.get('[data-testid="close"]').classes()).toContain('mdi-close-circle')
      expect(wrapper.get('[data-testid="close"]').classes()).not.toContain('mdi-close')
      expect(wrapper.get('[data-testid="prev"]').classes()).toContain('mdi-chevron-left')
    })

    test('a built-in component icon follows the alias map', () => {
      const wrapper = mountIconTree('<SChip closable>Tag</SChip>', {
        icons: { aliases: { close: 'mdi-close-octagon' } },
      })

      expect(wrapper.get('.s_chip__closeIcon').classes()).toContain('mdi-close-octagon')
    })

    test('a custom alias can point to another icon font without the mdi base class', () => {
      const wrapper = mountIconTree('<SIcon icon="$logo" />', { icons: { aliases: { logo: 'fa-solid fa-rocket' } } })
      const icon = wrapper.get('.s_icon')

      expect(icon.classes()).toEqual(expect.arrayContaining(['fa-solid', 'fa-rocket']))
      expect(icon.classes('mdi')).toBe(false)
    })

    test('an unknown alias renders an empty icon and warns once instead of throwing', () => {
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)
      const wrapper = mountIconTree('<SIcon icon="$doesNotExist" /><SIcon icon="$doesNotExist" />')
      const icons = wrapper.findAll('.s_icon')

      expect(icons).toHaveLength(2)
      expect(icons[0].classes()).toEqual(expect.arrayContaining(['s_icon', 'mdi']))
      expect(icons[0].classes()).not.toContain('$doesNotExist')
      expect(warn).toHaveBeenCalledTimes(1)
      expect(warn.mock.calls[0][0]).toContain('$doesNotExist')
    })
  })
})
