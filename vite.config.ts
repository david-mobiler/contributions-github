import react from '@vitejs/plugin-react'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react()],
  server:{host: true},
  resolve: {
    alias: [
      { find: '~/public', replacement: path.resolve(__dirname, 'public') },
      { find: '~', replacement: path.resolve(__dirname, 'src') }
    ]
  },
  assetsInclude: ['**/*.glsl', '**/*.vs', '**/*.fs', '**/*.vert', '**/*.frag']
})
