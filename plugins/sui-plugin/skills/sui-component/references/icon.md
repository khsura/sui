# SIcon

**Import:** `import { SIcon } from '@khsura/sui'`

> **Required setup: load the MDI font yourself.** SIcon only adds CSS classes (`s_icon mdi mdi-<name>`) to an empty `<span>`. `@khsura/sui` does **not** ship or load the Material Design Icons font. Without it, every SIcon renders **nothing**: no error, just blank space.
>
> ```bash
> npm i @mdi/font
> ```
> ```ts
> // main.ts (Vite / Vue)
> import '@mdi/font/css/materialdesignicons.css'
> ```
> ```ts
> // nuxt.config.ts
> export default defineNuxtConfig({ css: ['@mdi/font/css/materialdesignicons.css'] })
> ```

Renders a Material Design Icon (MDI) by class name as `<span aria-hidden="true" class="s_icon mdi mdi-home …">`. Supports size, color, spin, and 180° rotation.

Types: `node_modules/@khsura/sui/@types/definitions/props/propsIcon.d.ts`

<!-- generated:api:start SIcon -->
<!-- Generated from sui-api.json by `yarn sync:skills` (packages/app). Do not edit by hand. -->

**SIcon props**

| Prop | Type | Default | Required | Values | Description |
| --- | --- | --- | --- | --- | --- |
| `color` | `string \| null` | — | no | — | — |
| `extra` | `string[] \| null` | — | no | — | — |
| `icon` | `string` | — | yes | — | Icon class to render, such as `mdi-home`, or an alias such as `$close` that reads `createSUI({ icons: { aliases } })`. Built-in aliases: `$close`, `$clear`, `$plus`, `$minus`, `$expand`, `$collapse`, `$dropdown`, `$prev`, `$next`, `$first`, `$last`, `$calendar`, `$delimiter`, `$tableGroupExpand`, `$tableGroupCollapse`, `$file`, `$upload`, `$account`. An unknown alias renders an empty icon and logs a console warning. |
| `rotated` | `boolean \| null` | — | no | — | — |
| `size` | `SizePropertyUnionType` | — | no | — | — |
| `spin` | `boolean` | — | no | — | — |
| `theme` | `AppThemeType` | — | no | `dark`, `light` | — |

**SIcon slots**

None.

**SIcon events**

None.

<!-- generated:api:end SIcon -->

**SIcon notes**

- `icon`: Full MDI class name including the `mdi-` prefix, e.g. `'mdi-home'`, `'mdi-heart-outline'` (default: **required**)
- `size`: Preset name → size class. A number or CSS length → inline `font-size` (default: `undefined` (default size))
- `color`: Text color: preset/app color name or any CSS color
- `theme`: Force light/dark styling (ignored when `color` is a preset)
- `spin`: Continuous rotation animation
- `rotated`: Rotate 180° (animated)
- `extra`: Extra classes added to the span, e.g. MDI helpers `'mdi-flip-h'`, `'mdi-rotate-90'`

## Events

None. SIcon has `aria-hidden="true"`. Wrap it in a button for click handling.

## Usage

```vue
<SIcon icon="mdi-home" />
<SIcon icon="mdi-heart" color="error" />
<SIcon icon="mdi-star" size="large" />
<SIcon icon="mdi-star" :size="48" />
<SIcon icon="mdi-loading" spin />
<SIcon icon="mdi-chevron-down" :rotated="isOpen" />
<SIcon icon="mdi-arrow-right" :extra="['mdi-flip-h']" />
```

## Icon aliases

Every icon SUI components draw themselves (close, clear, chevrons, pagination arrows, the date picker's calendar, …) is an **alias**: the component asks for `$close`, `$prev`, … and `SIcon` looks the name up in the app's alias map. Change the map once in `createSUI` and every built-in icon follows; the defaults are the MDI icons SUI has always used, so nothing changes until you override one.

```ts
app.use(
  createSUI({
    icons: {
      aliases: {
        close: 'mdi-close-circle', // SChip close and SAutocomplete chip remove
        prev: 'mdi-arrow-left',
        next: 'mdi-arrow-right',
        logo: 'mdi-rocket', // your own alias: <SIcon icon="$logo" />
      },
    },
  }),
)
```

Use an alias anywhere an icon class goes: `<SIcon icon="$close" />`, `<SWindow prev-icon="$prev">`. The option is typed (`IconOptions`; the built-in names are `IconAliasName`, the defaults `defaultIconAliases`), deep-merged with the defaults, so pass only what you change.

| Alias | Default icon | Used by |
| --- | --- | --- |
| `$close` | `mdi-close` | `SChip` close button, `SAutocomplete` chip remove |
| `$clear` | `mdi-close` | `clearable` button of `SAutocomplete` and `SFileInput` |
| `$plus` | `mdi-plus` | `SNumberInput` increment (split), `SAutocomplete` "create item" row |
| `$minus` | `mdi-minus` | `SNumberInput` decrement (split) |
| `$expand` | `mdi-chevron-down` | `SExpansionPanels` header, `SListItemGroup`, `SCalendar` weekly all-day toggle (closed), `SNumberInput` decrement (stacked) |
| `$collapse` | `mdi-chevron-up` | `SCalendar` weekly all-day toggle (open), `SNumberInput` increment (stacked) |
| `$dropdown` | `mdi-chevron-down` | `SSelect` |
| `$prev` | `mdi-chevron-left` | `SPagination`, `STablePagination`, `STabs`, `SSlideGroup`, `SWindow`, `SCarousel`, `SDatePicker` |
| `$next` | `mdi-chevron-right` | same as `$prev` |
| `$first` | `mdi-chevron-double-left` | `SPagination`, `STablePagination` |
| `$last` | `mdi-chevron-double-right` | `SPagination`, `STablePagination` |
| `$calendar` | `mdi-calendar` | `SDatePickerInput` |
| `$delimiter` | `mdi-circle` | `SCarousel` dots |
| `$tableGroupExpand` | `mdi-chevron-right` | `STable` folded group row |
| `$tableGroupCollapse` | `mdi-chevron-down` | `STable` open group row |
| `$file` | `mdi-paperclip` | `SFileInput` (`variant="input"`) |
| `$upload` | `mdi-cloud-upload-outline` | `SFileInput` (`variant="dropzone"`) |
| `$account` | `mdi-account` | `SAvatar` fallback icon |

- **Unknown alias:** `icon="$nope"` does not throw. It renders an empty icon (no icon class, the box keeps its size) and logs one `console.warn` per unknown name. Add the name to `icons.aliases` to fix it.
- **Another icon font:** an alias value can be any class string (`'fa-solid fa-xmark'`). `SIcon` adds the `mdi` base class only when the icon class starts with `mdi-`; load that font's stylesheet yourself.
- A value without the `$` prefix is used as it is (`icon="mdi-home"`), so existing templates keep working.

## Gotchas

| ❌ | ✅ |
|----|----|
| Using SIcon without loading `@mdi/font` CSS | Import `@mdi/font/css/materialdesignicons.css` once at app entry |
| `<SIcon icon="home" />` | `<SIcon icon="mdi-home" />`. The `mdi-` prefix is required |
| Overriding SUI's built-in icons with CSS or per-component props everywhere | Change the alias once: `createSUI({ icons: { aliases: { close: '…' } } })` |
| `icon="close"` for an alias | `icon="$close"`. Aliases start with `$` |
| `<SIcon icon="mdi-x" @click="close" />` for an action | Put the icon in a button (it is `aria-hidden`) |
