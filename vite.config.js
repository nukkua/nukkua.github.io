import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // user site: https://nukkua.github.io/
  base: '/',
  plugins: [tailwindcss()],
})
