import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode })=>{
const env = loadEnv(mode, process.cwd(), '')
  return {
    input: './index.js',
    define: {},
    build: { outDir: 'dist' },
  }
})