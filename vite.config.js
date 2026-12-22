import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const jfifMimePlugin = () => ({
  name: 'jfif-mime-plugin',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url && req.url.split('?')[0].endsWith('.jfif')) {
        res.setHeader('Content-Type', 'image/jpeg')
      }
      next()
    })
  },
  configurePreviewServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url && req.url.split('?')[0].endsWith('.jfif')) {
        res.setHeader('Content-Type', 'image/jpeg')
      }
      next()
    })
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), jfifMimePlugin()],
  base: './',
  server: {
    port: 5173,
    host: true,
  },
})
