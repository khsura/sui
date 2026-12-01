<template>
  <section :class="classes" :inert="isCollapsed || undefined">
    <div class="s_expansionPanelContent__clip">
      <div class="s_expansionPanelContent__content">
        <slot :is-expanded="isExpanded"></slot>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { useExpandableItemService } from '@/app/services'

const { isExpanded } = useExpandableItemService()
// `null` means no SExpansionPanel above: show the content.
const isCollapsed = computed(() => isExpanded.value === false)

const classes = computed(() => {
  return {
    s_expansionPanelContent: true,
    's_expansionPanelContent--expanded': !isCollapsed.value,
  }
})
</script>

<style lang="scss">
// The open height comes from the content itself (grid row 0fr → 1fr), so it grows with
// hints, validation messages and late-loading fields instead of a height measured once.
.s_expansionPanelContent {
  display: grid;
  grid-template-rows: 0fr;
  border-bottom: thin solid s_getAppColor('border');
  transition: grid-template-rows $s_primaryTransition;

  &--expanded {
    grid-template-rows: 1fr;
  }

  &__clip {
    min-height: 0;
    overflow: hidden;
  }

  &__content {
    padding: calc($s_spacer * 4);
  }
}
</style>
