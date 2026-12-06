import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import * as path from 'path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  publicDir: './public',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        // Vite 2 uses Sass's legacy API and the project uses @import
        silenceDeprecations: ['legacy-js-api', 'import']
      }
    }
  },
  build: {
    outDir: './build'
  }
})
