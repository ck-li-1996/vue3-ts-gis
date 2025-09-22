
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'
import { resolve } from 'path'
import cesium from 'vite-plugin-cesium'

function pathResolve(dir: string) {
  return resolve(process.cwd(), '.', dir)
}
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueJsx(),
    vueDevTools(),
    cesium()
  ],
  resolve: {
    alias: [
      {
        find: '@',
        replacement: pathResolve('src') + '/',
      },
      // /#/xxxx => types/xxxx
      {
        find: '#',
        replacement: pathResolve('src/types') + '/',
      },
      {
        find: '@g',
        replacement: pathResolve('src/gisCommon') + '/',
      },
    ],
    extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue'],

  },
})
