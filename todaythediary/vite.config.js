import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Browsers keep the diary per address, port included. So the port is fixed:
  // if Vite moved to another one, the app would open without any entries.
  server: { port: 3001, strictPort: true, open: true },
})
