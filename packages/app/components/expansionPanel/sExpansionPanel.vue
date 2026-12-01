<template>
  <div class="s_expansionPanel">
    <slot :is-expanded="isExpanded"></slot>
  </div>
</template>
<script setup lang="ts">
import { computed, reactive, toRef } from 'vue'
import type { PropsExpansionPanel } from '@/app/definitions'
import { useExpandableService } from '@/app/services'

const props = defineProps<PropsExpansionPanel>()

// The group matches a panel by `index`; `value` is the documented name for the same thing.
const groupItemProps = reactive({
  index: computed(() => props.value ?? props.index),
  disabled: toRef(props, 'disabled'),
  activeClass: toRef(props, 'activeClass'),
})

const { isExpanded } = useExpandableService(groupItemProps)
</script>
