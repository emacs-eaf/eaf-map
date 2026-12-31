import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [
    vue(),
    {
      // EAF rewrites asset URLs to file:// and loads scripts as classic JS.
      // Defer execution until #app exists, without module or CORS semantics.
      name: 'eaf-classic-script',
      apply: 'build',
      transformIndexHtml(html) {
        return html.replace('<script type="module" crossorigin', '<script defer')
          .replace('<link rel="stylesheet" crossorigin', '<link rel="stylesheet"')
      }
    }
  ],
  build: {
    target: 'chrome87',
    modulePreload: false,
    rolldownOptions: {
      output: { format: 'iife' }
    }
  }
})
