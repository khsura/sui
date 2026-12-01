# SIcon

**Import:** `import { SIcon } from '@khsura/sui'`

Renders a Material Design Icon (MDI) by class name as `<span aria-hidden="true" class="s_icon mdi mdi-home …">`. Supports sizing, coloring, spin, and rotation.

> **Required setup:** SIcon only adds CSS classes. `@khsura/sui` does **not** ship or load the MDI font — the app must load `@mdi/font` itself, otherwise every SIcon renders blank:
>
> ```ts
> // npm i @mdi/font, then in main.ts
> import '@mdi/font/css/materialdesignicons.css'
> ```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `icon` | `MaterialDesignIcon` | **required** | Full MDI class name including the `mdi-` prefix, e.g. `'mdi-home'`, `'mdi-heart-outline'`, or an icon alias such as `'$close'` (see [Icon aliases](#icon-aliases)) |
| `size` | `'mini' \| 'small' \| 'default' \| 'large' \| 'extra' \| number \| string` | `undefined` (default size) | Preset name → size class; a number or CSS length → inline `font-size` |
| `color` | `string` | `undefined` | Text/icon color — preset name or CSS color |
| `theme` | `'light' \| 'dark'` | `undefined` | Force light/dark styling (ignored when `color` is a preset) |
| `spin` | `boolean` | `false` | Continuous rotation animation (useful for loaders) |
| `rotated` | `boolean` | `false` | Rotate 180 degrees |
| `extra` | `Array<string>` | `undefined` | Additional CSS classes appended to the icon element (e.g. `'mdi-flip-h'`) |

## Slots

None — SIcon is a self-contained inline element.

## Events

None. SIcon is `aria-hidden="true"`; wrap it in a button for click handling.

## Usage

```vue
<!-- Basic icon -->
<SIcon icon="mdi-home" />

<!-- Colored -->
<SIcon icon="mdi-heart" color="error" />

<!-- Sized -->
<SIcon icon="mdi-star" size="large" />
<SIcon icon="mdi-star" size="mini" />
<SIcon icon="mdi-star" :size="48" />

<!-- Spinning (loading indicator) -->
<SIcon icon="mdi-loading" :spin="isLoading" />

<!-- Rotated -->
<SIcon icon="mdi-chevron-down" :rotated="isOpen" />

<!-- Inside a button -->
<SButton variant="icon">
  <SIcon icon="mdi-pencil" />
</SButton>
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

## Notes

- Icon names follow the MDI naming convention: `mdi-{icon-name}` — the `mdi-` prefix is required.
- Load `@mdi/font/css/materialdesignicons.css` once at app entry (Nuxt: add it to `css` in `nuxt.config.ts`).
- The `spin` prop is commonly combined with `mdi-loading` or `mdi-cached` for loading states.
- `rotated` is useful for expand/collapse chevrons — bind to a boolean toggle.
