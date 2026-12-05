
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => ({
  base: mode === 'github'
    ? '/elven-village/'
    : '/',
  plugins: [tailwindcss()],
}))
