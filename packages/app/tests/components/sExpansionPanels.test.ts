import { flushPromises, mount } from '@vue/test-utils'
import { createSSRApp, defineComponent, nextTick, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { SExpansionPanel, SExpansionPanelContent, SExpansionPanelHeader, SExpansionPanels } from '@/app/components'
import { createSUI } from '@/app/modules'

const EXPANDED_CLASS = 's_expansionPanelContent--expanded'

const panelsComponent = (panelAttributes: string, initial: Array<string | number>) => {
  const open = ref(initial)

  const component = defineComponent({
    components: { SExpansionPanels, SExpansionPanel, SExpansionPanelHeader, SExpansionPanelContent },
    setup: () => ({ open }),
    template: `
      <SExpansionPanels v-model="open" multiple>
        <SExpansionPanel ${panelAttributes}>
          <SExpansionPanelHeader>Special cases</SExpansionPanelHeader>
          <SExpansionPanelContent><div class="probe">content</div></SExpansionPanelContent>
        </SExpansionPanel>
      </SExpansionPanels>
    `,
  })

  return { component, open }
}

const mountPanels = async (panelAttributes: string, initial: Array<string | number>) => {
  const { component, open } = panelsComponent(panelAttributes, initial)
  const wrapper = mount(component, { attachTo: document.body })

  await flushPromises()
  await nextTick()

  return { wrapper, open, content: () => wrapper.find('.s_expansionPanelContent') }
}

describe('SExpansionPanels', () => {
  describe.each([
    ['a string value', 'value="special"', ['special']],
    ['a numeric value', ':value="2"', [2]],
    ['an index', ':index="0"', [0]],
    ['a key', 'key="special"', ['special']],
  ])('a panel identified by %s', (_name, panelAttributes, initial) => {
    test('renders open when the initial model names it', async () => {
      const { content } = await mountPanels(panelAttributes, initial)

      expect(content().classes()).toContain(EXPANDED_CLASS)
    })

    test('renders open in server-rendered HTML', async () => {
      const { component } = panelsComponent(panelAttributes, initial)
      const html = await renderToString(createSSRApp(component).use(createSUI()))

      expect(html).toMatch(new RegExp(`class="s_expansionPanelContent ${EXPANDED_CLASS}"`))
    })
  })

  test('stays closed when the model does not name it, and opens when the model changes', async () => {
    const { content, open } = await mountPanels('value="special"', [])

    expect(content().classes()).not.toContain(EXPANDED_CLASS)
    expect(content().attributes('inert')).toBeDefined()

    open.value = ['special']
    await nextTick()

    expect(content().classes()).toContain(EXPANDED_CLASS)
    expect(content().attributes('inert')).toBeUndefined()
  })

  test('clicking the header adds the panel value to the model', async () => {
    const { wrapper, open, content } = await mountPanels('value="special"', [])

    await wrapper.find('.s_expansionPanelHeader').trigger('click')

    expect(open.value).toEqual(['special'])
    expect(content().classes()).toContain(EXPANDED_CLASS)
  })

  test('an open panel takes its height from its content, not a fixed max-height', async () => {
    const { content } = await mountPanels('value="special"', ['special'])

    expect(content().attributes('style')).toBeUndefined()
  })
})
