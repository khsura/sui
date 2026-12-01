import { defineConfig } from 'vite'

export default defineConfig({
  // An app gets Vue's compile-time feature flags from @vitejs/plugin-vue. This fixture has no plugin,
  // so define them the same way; without them the bundled Vue throws `__VUE_OPTIONS_API__ is not defined`.
  define: {
    __VUE_OPTIONS_API__: 'true',
    __VUE_PROD_DEVTOOLS__: 'false',
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false',
  },
  // The server-render checks run the bundle in Node, so bundle @khsura/sui and its dependencies
  // instead of leaving them to Node's resolver: the check is about what a bundler makes of the package.
  ssr: { noExternal: true },
})
