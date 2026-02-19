import { defineConfig } from 'vite';

export default defineConfig({
  base: '/chef-landing22/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'esbuild',
  },
});
