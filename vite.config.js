import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { siteOrigin } from './src/config/siteOrigin.js'

const siteOriginPlugin = {
  name: 'site-origin',
  transformIndexHtml(html) {
    return html.split('__SITE_ORIGIN__').join(siteOrigin)
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), siteOriginPlugin],
})
