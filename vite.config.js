import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // project site: https://nukkua.github.io/me-slop/
  base: '/me-slop/',
  plugins: [tailwindcss()],
})
