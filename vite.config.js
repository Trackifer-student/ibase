import { generateSeoAssets } from './scripts/seo-build.js'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), { name: 'ibase-static-seo', apply: 'build', async closeBundle() { const count = await generateSeoAssets(resolve('dist')); console.log(`Generated ${count} page-specific HTML files, robots.txt and sitemap.xml`) } }],
})
