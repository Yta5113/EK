import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

const resolvePath = (path) => fileURLToPath(new URL(path, import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@src': resolvePath('./rendering-template'),
      '@components': resolvePath('./rendering-template/components'),
      '@atoms': resolvePath('./rendering-template/components/atoms'),
      '@molecules': resolvePath('./rendering-template/templates/common'),
      '@common': resolvePath('./rendering-template/templates/common'),
      '@organisms': resolvePath('./rendering-template/components/organisms'),
      '@config': resolvePath('./rendering-template/data'),
      '@constants': resolvePath('./rendering-template/templates/constants'),
      '@mocks': resolvePath('./rendering-template/templates/mocks'),
      '@services': resolvePath('./rendering-template/services'),
      '@store': resolvePath('./rendering-template/store'),
      '@utils': resolvePath('./rendering-template/templates/utils'),
      '@styles': resolvePath('./rendering-template/styles'),
      '@assets': resolvePath('./rendering-template/templates/uiassets'),
    },
  },
})
