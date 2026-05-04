import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * @schedule-x/calendar dist uses `Temporal` without importing it; Vite's dep
 * optimizer then inlines a second copy of temporal-polyfill, so `instanceof
 * Temporal.ZonedDateTime` in the library fails for dates created from the app.
 * Excluding the calendar from prebundling and injecting the import makes the
 * library share the same Temporal module as application code.
 */
function scheduleXTemporalImport() {
  return {
    name: 'schedule-x-temporal-import',
    enforce: 'pre',
    transform(code, id) {
      const normalized = id.replace(/\\/g, '/')
      if (!normalized.includes('@schedule-x/calendar/dist/core')) return null
      if (
        code.includes("from 'temporal-polyfill'") ||
        code.includes('from "temporal-polyfill"')
      ) {
        return null
      }
      return {
        code: `import { Temporal } from 'temporal-polyfill';\n${code}`,
        map: null,
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), scheduleXTemporalImport()],
  optimizeDeps: {
    exclude: ['@schedule-x/calendar'],
  },
})
