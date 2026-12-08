import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const apiTarget = 'http://localhost:3333'

const apiProxy = {
  target: apiTarget,
  changeOrigin: true,
  bypass(req) {
    if (req.headers.accept && req.headers.accept.includes('text/html')) {
      return '/index.html'
    }
    return undefined
  }
}

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,
    proxy: {
      '/categories': apiProxy,
      '/products': apiProxy,
      '/sale': apiProxy,
      '/order': apiProxy,
      '/category_img': { target: apiTarget, changeOrigin: true },
      '/product_img': { target: apiTarget, changeOrigin: true }
    }
  }
})
