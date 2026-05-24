import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const rootDir = dirname(fileURLToPath(import.meta.url));
const page = (...segments) => resolve(rootDir, 'prototype', ...segments);

export default defineConfig({
  root: 'prototype',
  base: './',
  publicDir: false,
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: page('index.html'),
        about: page('pages/about.html'),
        projects: page('pages/projects.html'),
        thoughts: page('pages/thoughts.html'),
        contact: page('pages/contact.html')
      }
    }
  }
});
