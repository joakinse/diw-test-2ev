import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vuetify from 'vite-plugin-vuetify'

export default defineConfig({
  base: '/diw-test-2ev/',
  plugins: [
    vue(),
    vuetify({ autoImport: true }),
  ],
})
