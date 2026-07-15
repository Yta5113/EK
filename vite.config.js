import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const resolvePath = (path) => fileURLToPath(new URL(path, import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@src': resolvePath('./src'),
      '@components': resolvePath('./src/components'),
      '@atoms': resolvePath('./src/components/atoms'),
      '@molecules': resolvePath('./src/rendering-template/templates/common'),
      '@common': resolvePath('./src/rendering-template/templates/common'),
      '@organisms': resolvePath('./src/components/organisms'),
      '@config': resolvePath('./src/data'),
      '@constants': resolvePath('./src/rendering-template/templates/constants'),
      '@mocks': resolvePath('./src/rendering-template/templates/mocks'),
      '@services': resolvePath('./src/services'),
      '@store': resolvePath('./src/store'),
      '@utils': resolvePath('./src/rendering-template/templates/utils'),
      '@styles': resolvePath('./src/styles'),
      '@assets': resolvePath('./src/rendering-template/templates/uiassets'),
    },
  },
})
