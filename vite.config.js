import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// OFFLINE=1 npm run build → всё складывается в один файл dist-offline/index.html,
// который открывается двойным кликом без интернета и без сервера (для защиты проекта).
const offline = process.env.OFFLINE === '1'

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), ...(offline ? [viteSingleFile()] : [])],
  build: {
    outDir: offline ? 'dist-offline' : 'dist',
    // в офлайн-версии картинки тоже уходят внутрь index.html
    assetsInlineLimit: offline ? Number.MAX_SAFE_INTEGER : 4096,
  },
})
