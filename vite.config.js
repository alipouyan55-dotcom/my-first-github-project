import { defineConfig } from 'vite'

export default defineConfig({
  base: '/my-first-github-project/preview/',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
})
