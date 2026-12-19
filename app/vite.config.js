import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// `vite build --mode wp` makes one self-contained script and stylesheet for
// embedding in the WordPress page; media is resolved through window.CTD_MEDIA.
export default defineConfig(({ mode }) =>
  mode === 'wp'
    ? {
        base: './',
        plugins: [react()],
        publicDir: false,
        build: {
          outDir: '../wp-build',
          // README.md and page.html live here too, so never empty the folder.
          emptyOutDir: false,
          rollupOptions: {
            output: {
              format: 'iife',
              inlineDynamicImports: true,
              entryFileNames: 'ctd-app.js',
              assetFileNames: 'ctd-app[extname]',
            },
          },
        },
      }
    : {
        base: '/CTD-Entertainment-Management/',
        plugins: [react()],
        build: { outDir: '../dist', emptyOutDir: true },
      }
)
