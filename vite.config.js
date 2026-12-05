import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  // Serve from '/' locally during `vite dev`, and '/wrapped-26/' for GitHub Pages builds
  // (overridable via VITE_BASE_PATH, e.g. from actions/configure-pages in CI).
  const rawBase =
    env.VITE_BASE_PATH || (command === 'serve' ? '/' : '/wrapped-26/')
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`

  return {
    plugins: [react(), tailwindcss()],
    base,
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            'react-vendor': ['react', 'react-dom'],
            'motion-vendor': ['framer-motion'],
            'gsap-vendor': ['gsap'],
          },
        },
      },
    },
  }
})
