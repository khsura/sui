<template>
  <div class="s_table__container">
    <div
      ref="tableWrapperElement"
      class="s_table__wrapper"
      :class="{ 's_table__wrapper--outlined': outlined, 's_table__wrapper--noTopBottomBorders': hideTopBottomBorders }"
      :style="styleListBorder"
      :tabindex="scrollableTabindex"
      @scroll="onHorizontalScroll()"
    >
      <!-- Table -->
      <table class="s_table" :class="tableClasses">
        <!-- Table Head -->
        <thead v-if="!hideHeader" class="s_table__head">
          <tr
            v-for="(headersListItem, headersListItemId) in headersList"
            :key="`headersGroup-${headersListItemId}`"
            class="s_table__row"
            :class="{ 's_table__row--sticky': stickyHeader }"
          >
            <STableHeadCell
              v-for="header in headersListItem"
              ref="headerElements"
              :key="`headCell-${header.value.toString()}`"
              v-model:sort-orders="sortOrders"
              :header="header"
              :multi-sort="multiSort"
              :sticky="header.isSticked"
              :style="getTableCellStyle(header)"
              :dense="dense"
            >
              <slot :name="`header.${header.value.toString()}`" :header="header" :is-sticked="header.isSticked">{{
                header.text
              }}</slot>
            </STableHeadCell>
          </tr>
        </thead>

        <!-- Table Body -->
        <tbody class="s_table__body">
          <template v-for="{ name: group, items: groupItems } in groupedItems">
            <!-- Table Item - Rows Group -->
            <tr
              v-if="groupBy"
              :key="`row-group-${group}`"
              :class="{ 's_table__groupRow--foldable': foldable }"
              @click="foldable && toggleFolded(group)"
            >
              <td :colspan="totalItemColumns" class="s_table__group">
                <SIcon
                  v-if="foldable"
                  class="s_table__groupFoldIcon"
                  :icon="getIsFolded(group) ? '$tableGroupExpand' : '$tableGroupCollapse'"
                  size="small"
                ></SIcon>
                <slot
                  name="group"
                  :items="groupItems"
                  :group="group"
                  :is-folded="getIsFolded(group)"
                  :toggle-fold="() => toggleFolded(group)"
                  >{{ group }}</slot
                >
              </td>
            </tr>

            <!-- Table Item - Row Header -->
            <template v-for="(rowItems, row) in getIsFolded(group) ? [] : groupItems" :key="`row-${group}-${row}`">
              <tr
                v-if="itemHeader && rowItems[itemHeader]"
                class="s_table__row"
                :class="getItemRowClass({ item: rowItems, cellType: 'header' })"
              >
                <STableBodyCell
                  :colspan="totalItemColumns"
                  :item="rowItems"
                  :cell-class="props.itemHeaderClass"
                  :cell-style="props.itemHeaderStyle"
                  :cell-key="itemHeader"
                  cell-type="header"
                  :dense="dense"
                >
                  <slot
                    name="itemHeader"
                    :item="rowItems"
                    :value="rowItems[itemHeader]"
                    :row="row"
                    :group="group"
                    :expand="() => toggleExpanded(rowItems)"
                    :select="() => toggleSelected(rowItems)"
                    :is-selected="getIsSelected(rowItems)"
                    :is-expanded="getIsExpanded(rowItems)"
                    :is-left-stick-active="isLeftStickActive"
                  >
                    {{ rowItems[itemHeader] }}
                  </slot>
                </STableBodyCell>
              </tr>

              <!-- Table Item - Row -->
              <tr
                class="s_table__row"
                :class="getItemRowClass({ item: rowItems, cellType: 'cell' })"
                @click="() => onClickRow(rowItems)"
              >
                <STableBodyCell
                  v-for="(header, col) in computedColumnHeaders"
                  :key="`row-${group}-${row}-${col}BodyCell`"
                  :header="header"
                  :item="rowItems"
                  :cell-key="header.value"
                  cell-type="cell"
                  :cell-class="props.itemClass"
                  :cell-style="props.itemStyle"
                  :sticky="header.isSticked"
                  :dense="dense"
                  :style="getTableCellStyle(header)"
                >
                  <slot
                    :name="`item.${header.value}`"
                    :group="group"
                    :header="header"
                    :item="rowItems"
                    :value="rowItems[header.value]"
                    :row="row"
                    :col="col"
                    :expand="() => toggleExpanded(rowItems)"
                    :select="() => toggleSelected(rowItems)"
                    :is-selected="getIsSelected(rowItems)"
                    :is-expanded="getIsExpanded(rowItems)"
                    :is-left-sticked="getIsStickyLeftCell(col) && isLeftStickActive"
                  >
                    {{ rowItems[header.value] }}
                  </slot>
                </STableBodyCell>
              </tr>

              <!-- Table Item - Row Expansion -->
              <tr
                v-if="getIsExpanded(rowItems)"
                :key="`row-${group}-${row}__expanded`"
                :class="getItemRowClass({ item: rowItems, cellType: 'expansion' })"
              >
                <td :colspan="totalItemColumns" :class="getExpandedClass()">
                  <slot name="expanded" :item="rowItems"></slot>
                </td>
              </tr>

              <!-- Table Item - Row Footer -->
              <tr
                v-if="itemFooter && rowItems[itemFooter]"
                :key="`row-${group}-${row}__footer`"
                class="s_table__row"
                :class="getItemRowClass({ item: rowItems, cellType: 'footer' })"
              >
                <STableBodyCell
                  :colspan="totalItemColumns"
                  :item="rowItems"
                  :cell-key="itemFooter"
                  :cell-class="props.itemFooterClass"
                  :cell-style="props.itemFooterStyle"
                  cell-type="footer"
                  :dense="dense"
                >
                  <slot
                    name="itemFooter"
                    :item="rowItems"
                    :value="rowItems[itemFooter]"
                    :row="row"
                    :group="group"
                    :expand="() => toggleExpanded(rowItems)"
                    :select="() => toggleSelected(rowItems)"
                    :is-selected="getIsSelected(rowItems)"
                    :is-expanded="getIsExpanded(rowItems)"
                    :is-stick-active="isLeftStickActive"
                  >
                    {{ rowItems[itemFooter] }}
                  </slot>
                </STableBodyCell>
              </tr>
            </template>
          </template>

          <!-- Table Item - Loading, while there are no rows yet -->
          <tr v-if="showLoadingRow" class="s_table__row s_table__row--loading">
            <td :colspan="totalItemColumns" class="s_table__noData">
              <slot name="loadingData">{{ computedLoadingText }}</slot>
            </td>
          </tr>

          <!-- Table Item - No Data -->
          <tr v-if="showNoData" class="s_table__row s_table__row--noData">
            <td :colspan="totalItemColumns" class="s_table__noData">
              <slot name="noData">{{ computedNoDataText }}</slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <SProgressLinear
      class="s_table__loading"
      v-if="loading"
      position="absolute"
      indeterminate
      :size="3"
    ></SProgressLinear>
    <STablePagination
      v-if="!shouldHidePagination"
      v-model:items-per-page="itemsPerPage"
      v-model:page-index="pageIndex"
      @update:page-index="updateOptions($event, itemsPerPage)"
      @update:items-per-page="updateOptions(pageIndex, $event)"
      :loading="loading"
      :items-count="totalItems ?? items.length"
    >
      <template #itemsPerPageLabel>
        <slot v-if="$slots.itemsPerPageLabel" name="itemsPerPageLabel"></slot>
        <span v-else-if="itemsPerPageLabel">{{ itemsPerPageLabel }}</span>
      </template>
    </STablePagination>
  </div>
</template>
<script setup lang="ts" generic="T extends TableItem">
import { useDebounceFn } from '@vueuse/core'
import { computed, watch, onMounted, useTemplateRef, getCurrentInstance } from 'vue'
import SIcon from '../sIcon.vue'
import SProgressLinear from '../progress/sProgressLinear.vue'
import STableHeadCell from './sTableHeadCell.vue'
import STableBodyCell from './sTableBodyCell.vue'
import STablePagination from './sTablePagination.vue'
import { getCleanSetObject } from '@/app/lib'
import {
  useBorderService,
  useComponentDefaultsService,
  useDensityService,
  useScrollableFocusService,
  useTableService,
} from '@/app/services'
import {
  type TableSortOrder,
  type TableItem,
  type TableGroupSlotProps,
  type TableHeaderSlotProps,
  type TableItemFooterSlotProps,
  type TableItemHeaderSlotProps,
  type TableItemSlotProps,
} from '@/app/types'
import type { EmitsTable, PropsTable } from '@/app/definitions'

defineSlots<{
  /** Header cell of one column; the key is `header.` followed by the column's `value`. */
  [column: `header.${string}`]: ((props: TableHeaderSlotProps) => void) | undefined
  /** Body cell of one column; the key is `item.` followed by the column's `value`. */
  [column: `item.${string}`]: ((props: TableItemSlotProps<T>) => void) | undefined
  /** Group row content, rendered when `groupBy` is set. */
  group?: (props: TableGroupSlotProps<T>) => void
  /** Full-width row above an item, rendered when `itemHeader` is set and the item has that key. */
  itemHeader?: (props: TableItemHeaderSlotProps<T>) => void
  /** Full-width row below an item, rendered when `itemFooter` is set and the item has that key. */
  itemFooter?: (props: TableItemFooterSlotProps<T>) => void
  /** Content of an expanded row. */
  expanded?: (props: { item: T }) => void
  /** Shown instead of the rows when `items` is empty and not loading. */
  noData?: () => void
  /** Shown instead of the rows while `loading` is set and `items` is still empty. */
  loadingData?: () => void
  /** Label of the items-per-page selector in the pagination. */
  itemsPerPageLabel?: () => void
}>()

const rawProps = withDefaults(defineProps<PropsTable<T>>(), {
  items: () => [],
  headers: () => [],
  outlined: false,
  hideHeader: false,
  hideVerticalBorders: false,
  hideTopBottomBorders: false,
  hidePagination: false,
  dense: false,
  stickyHeader: false,
  multiSort: false,
  itemHeader: '',
  itemFooter: '',
  stickyLeftColumnsStart: 0,
  stickyLeftColumnsSize: 0,
  shadowExpandedContent: false,
  foldable: false,
})

const props = useComponentDefaultsService<PropsTable<T>>('STable', rawProps)
const { classListDensity } = useDensityService(props)
const emit = defineEmits<EmitsTable<T>>()
const itemsPerPage = defineModel<number>('itemsPerPage')
// Names of the collapsed groups, or `true` to start with every group collapsed.
// Works uncontrolled when `v-model:folded` is not bound.
const folded = defineModel<boolean | string[]>('folded', { default: () => [] })
const { classListBorder, styleListBorder } = useBorderService(props, { block: 'table' })
const headerElements = useTemplateRef('headerElements')
const tableWrapperElement = useTemplateRef('tableWrapperElement')
// A scrolling table is a Tab stop, so keyboard users can scroll it with the arrow keys.
const { scrollableTabindex } = useScrollableFocusService(tableWrapperElement)

const {
  isMounted,
  pageIndex,
  computedColumnHeaders,
  groupedItems,
  headersList,
  isLeftStickActive,
  sortOrders,
  totalItemColumns,
  getIsStickyLeftCell,
  getIsExpanded,
  getIsSelected,
  getItemRowClass,
  getTableCellStyle,
  onClickRow,
  toggleExpanded,
  toggleSelected,
  onHorizontalScroll,
  updateTable,
} = useTableService(props, emit, itemsPerPage, headerElements, tableWrapperElement)

const tableClasses = computed(() => ({
  's_table--verticalBorder__hidden': props.hideVerticalBorders,
  's_table--noTopBottomBorders': props.hideTopBottomBorders,
  's_table--dense': props.dense,
  ...classListDensity.value,
  ...classListBorder.value,
}))

const instance = getCurrentInstance()

// Resolve the localized default text via the globally-registered `$t` (app.use(i18n)).
// Read defensively so an app without vue-i18n degrades to the hardcoded fallback.
const translate = (key: string): string | undefined => {
  const globalTranslate = instance?.appContext.config.globalProperties.$t

  return typeof globalTranslate === 'function' ? globalTranslate(key) : undefined
}

const showNoData = computed(() => !props.loading && props.items.length === 0)
const computedNoDataText = computed(() => props.noDataText ?? translate('table.noData') ?? 'No data')
const showLoadingRow = computed(() => props.loading && props.items.length === 0)
const computedLoadingText = computed(() => props.loadingText ?? translate('table.loading') ?? 'Loading…')

const shouldHidePagination = computed(() => {
  if (props.hidePagination && (!itemsPerPage.value || itemsPerPage.value > (props.totalItems ?? props.items.length))) {
    return true
  }

  return false
})

// Every group name across all pages, so expanding one group out of `folded: true` keeps the rest folded.
const allGroupNames = computed(() => {
  const groupBy = typeof props.groupBy === 'string' ? [props.groupBy] : (props.groupBy ?? [])

  return [...new Set(props.items.map((item) => groupBy.map((key) => item[key]).join(' ')))]
})

const foldedGroupNames = computed(() => {
  if (folded.value === true) return allGroupNames.value

  return folded.value || []
})

const getIsFolded = (group: string) => props.foldable && foldedGroupNames.value.includes(group)

const toggleFolded = (group: string) => {
  folded.value = foldedGroupNames.value.includes(group)
    ? foldedGroupNames.value.filter((name) => name !== group)
    : [...foldedGroupNames.value, group]
}

const getExpandedClass = () => {
  return getCleanSetObject({
    s_table__expanded: true,
    's_table__expanded--shadowed': props.shadowExpandedContent,
  })
}

const updateTableDebounce = useDebounceFn(() => updateTable(), 10)

watch([() => props.dense, () => props.outlined, () => props.headers, () => props.items], async () => {
  await updateTableDebounce()
})

const updateOptions = (pageIndex: number, itemsPerPage: number | undefined) => {
  if (!itemsPerPage) return
  emit('update:options', {
    pageIndex,
    itemsPerPage,
    sortBy: Object.entries(sortOrders.value ?? {})
      .filter(([_, order]) => order)
      .map(([key, order]) => ({ key, order: order as TableSortOrder })),
  })
}

onMounted(() => {
  onHorizontalScroll()
  isMounted.value = true
})

defineExpose({
  updateTable,
  isLeftStickActive,
})
</script>

<style lang="scss">
.s_table {
  $fontSize: map-deep-get($s_headings, 'body__2', 'size');
  width: 100%;
  font-size: $fontSize;
  border-spacing: 0;
  background-color: s_getAppColor('card');

  // A flex column, so a height or max-height on STable makes the rows scroll (and the sticky header stick)
  // while the pagination stays visible below them.
  &__container {
    position: relative;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  &__wrapper {
    display: block;
    flex: 1 1 auto;
    width: 100%;
    min-height: 0;
    overflow: auto;

    // Property is nonstandard. Avoid using it.
    // https://developer.mozilla.org/en-US/docs/Web/CSS/-webkit-overflow-scrolling
    -webkit-overflow-scrolling: touch;

    &:focus-visible {
      @include s_focusRing(-2px);
    }

    &--outlined {
      &.s_table__wrapper--noTopBottomBorders {
        border-right: 1px solid s_getAppColor('border');
        border-left: 1px solid s_getAppColor('border');
      }

      &:not(.s_table__wrapper--noTopBottomBorders) {
        border: 1px solid s_getAppColor('border');
      }
    }
  }

  &__row {
    background-color: s_getAppColor('card');

    &--sticky {
      position: sticky;
      top: 0;
      z-index: 3;
    }

    &:hover {
      background-color: s_getAppColor('card');
    }
  }

  &__group {
    padding: calc($s_spacer * 2);
  }

  &__groupRow--foldable {
    cursor: pointer;
    user-select: none;
  }

  &__groupFoldIcon {
    margin-right: $s_spacer;
    vertical-align: middle;
  }

  &__noData {
    padding: calc($s_spacer * 6) calc($s_spacer * 4);

    // secondaryText, not disabled: the message must stay readable (4.5:1)
    color: s_getAppColor('secondaryText');
    text-align: center;
  }

  .s_table__row {
    .s_tableBodyCell:not(:last-of-type),
    .s_tableHeadCell:not(:last-of-type) {
      border-right: 1px solid s_getAppColor('border');
    }
  }

  &--verticalBorder__hidden {
    .s_table__row {
      .s_tableBodyCell:not(:last-of-type),
      .s_tableHeadCell:not(:last-of-type) {
        border-right: 0;
      }
    }
  }

  &--underlined {
    .s_table__row:not(:last-child) {
      .s_tableBodyCell,
      .s_tableHeadCell {
        @include s_underlined(null, 1px);
      }
    }

    &:not(.s_table--outlined, .s_table--noTopBottomBorders) {
      .s_table__row:first-child {
        .s_tableBodyCell,
        .s_tableHeadCell {
          border-top: 1px solid s_getAppColor('border');
        }
      }

      .s_table__row:last-child {
        .s_tableBodyCell,
        .s_tableHeadCell {
          @include s_underlined(null, 1px);
        }
      }
    }

    .s_table__head {
      /* stylelint-disable no-descending-specificity */
      .s_tableBodyCell,
      .s_tableHeadCell {
        @include s_underlined(null, 1px);
      }
      /* stylelint-enable no-descending-specificity */
    }

    /* stylelint-disable selector-max-compound-selectors */
    .s_table__head + .s_table__body {
      .s_table__row:first-child {
        .s_tableBodyCell,
        .s_tableHeadCell {
          border-top: 0;
        }
      }
    }
    /* stylelint-enable selector-max-compound-selectors */
  }

  &__loading {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 1000;
    width: 100%;
    height: 100%;
  }

  &__expanded {
    @include s_underlined(null, 1px);
    padding: calc($s_spacer * 3);

    &--shadowed {
      box-shadow:
        inset 0 4px 8px -5px #323232bf,
        inset 0 -4px 8px -5px #323232bf;
    }
  }

  // Density: one step removes 4px of the 48px row height. `dense` cells keep their 36px.
  @include s_density() {
    .s_tableBodyCell:not(.s_tableBodyCell--dense),
    .s_tableHeadCell:not(.s_tableHeadCell--dense) {
      height: calc(48px + var(--s-density-offset));
    }
  }
}
</style>
