import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig(({ mode }) => {
  // Load env vars from both frontend and root directories
  const env = loadEnv(mode, process.cwd(), '')
  const rootEnv = loadEnv(mode, '../', '')
  const mergedEnv = { ...rootEnv, ...env }

  const VITE_BACKEND_PORT = Number(mergedEnv.VITE_BACKEND_PORT)
  const VITE_FRONTEND_PORT = Number(mergedEnv.VITE_FRONTEND_PORT)

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(process.cwd(), './src'),
      },
    },
    server: {
      port: VITE_FRONTEND_PORT,
      host: true,
      proxy: {
        '/api': {
          target: `http://localhost:${VITE_BACKEND_PORT}`,
          changeOrigin: true,
        },
      },
    },
    build: {
      outDir: 'dist',
      sourcemap: true,
    },
  }
})
