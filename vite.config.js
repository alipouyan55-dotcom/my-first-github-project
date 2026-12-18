import { defineConfig } from 'vite'

export default defineConfig({
  base: '/my-first-github-project/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
})
