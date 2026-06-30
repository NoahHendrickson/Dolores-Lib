import path from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const isStorybook = process.argv.some((arg) => arg.includes('storybook'))

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    !isStorybook &&
      dts({
        tsconfigPath: path.resolve(dirname, 'tsconfig.build.json'),
        entryRoot: 'src',
        exclude: ['src/**/*.stories.tsx', 'src/**/*.test.tsx', 'src/docs/**'],
      }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(dirname, './src'),
    },
  },
  optimizeDeps: {
    include: [
      '@base-ui/react',
      '@base-ui/react/accordion',
      '@base-ui/react/alert-dialog',
      '@base-ui/react/avatar',
      '@base-ui/react/checkbox',
      '@base-ui/react/context-menu',
      '@base-ui/react/direction-provider',
      '@base-ui/react/menubar',
      '@base-ui/react/merge-props',
      '@base-ui/react/navigation-menu',
      '@base-ui/react/popover',
      '@base-ui/react/preview-card',
      '@base-ui/react/progress',
      '@base-ui/react/radio',
      '@base-ui/react/radio-group',
      '@base-ui/react/scroll-area',
      '@base-ui/react/separator',
      '@base-ui/react/switch',
      '@base-ui/react/tabs',
      '@base-ui/react/toggle',
      '@base-ui/react/toggle-group',
      '@base-ui/react/use-render',
      '@shadcn/react/message-scroller',
      'cmdk',
      'embla-carousel-react',
      'next-themes',
      'react-resizable-panels',
      'recharts',
      'sonner',
      'vaul',
    ],
    exclude: ['@phosphor-icons/react'],
  },
  build: {
    copyPublicDir: false,
    cssCodeSplit: false,
    lib: {
      entry: path.resolve(dirname, 'src/index.ts'),
      name: 'DoloresLib',
      fileName: (format) => (format === 'cjs' ? 'dolores-lib.cjs' : 'dolores-lib.js'),
      cssFileName: 'styles',
      formats: ['es', 'cjs'],
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
    },
  },
})
