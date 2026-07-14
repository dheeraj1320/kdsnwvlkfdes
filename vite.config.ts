import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
  server: {
    host: true,            // bind 0.0.0.0 so E2B can forward the preview port
    port: 5173,
    // Vite blocks requests whose Host header isn't whitelisted. The E2B preview
    // domain is dynamic (5173-<sandboxId>.e2b.app), so allow the whole suffix —
    // without this you get a 403 'host not allowed' page even though Vite is up.
    allowedHosts: ['.e2b.app'],
  },
})
