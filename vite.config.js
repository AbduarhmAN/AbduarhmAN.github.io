import { createServer, defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

// Use the same React components for development and the static GitHub Pages site.
// The published home page needs only site.js for progressive enhancement.
const staticHome = {
  name: 'static-home',
  apply: 'build',
  transformIndexHtml: {
    order: 'pre',
    async handler(html) {
      const server = await createServer({
        configFile: false,
        server: { middlewareMode: true, hmr: false, watch: null },
        optimizeDeps: { noDiscovery: true },
      })
      try {
        const { default: App } = await server.ssrLoadModule('/src/App.jsx')
        const markup = renderToStaticMarkup(createElement(App))
        return html.replace(/<!-- home:start -->[\s\S]*?<!-- home:end -->/, () => markup)
      } finally {
        await server.close()
      }
    },
  },
}

export default defineConfig({
  plugins: [react(), staticHome],
  base: './',
})
