import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import autoprefixer from 'autoprefixer'
import { visualizer } from 'rollup-plugin-visualizer'
import yaml from '@rollup/plugin-yaml'

export default defineConfig({
  plugins: [
    vue(), yaml(),
    (process.env.npm_lifecycle_event === 'build:report' || process.env.npm_config_report === 'true') &&
      visualizer({ filename: 'dist/report.html' })
  ],
  resolve: {
    alias: [
      { find: '@', replacement: fileURLToPath(new URL('./src', import.meta.url)) }
    ],
    extensions: ['.mjs', '.js', '.mts', '.ts', '.jsx', '.tsx', '.json', '.vue']
  },
  css: {
    postcss: { plugins: [autoprefixer()] }
  },
  server: {
    host: process.env.HOST || 'localhost',
    port: Number(process.env.PORT || 8080)
  },
  build: {
    assetsDir: 'static',
    sourcemap: true
  }
})
