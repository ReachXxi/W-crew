import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Deliberately plain.
 *
 * This project is meant to open in bolt.new / StackBlitz WebContainers,
 * which run npm and Vite inside the browser. That rules out native
 * modules, postinstall scripts and path aliases that need extra
 * resolver configuration — so there are none. `npm install && npm run
 * dev` is the whole setup, there and locally.
 *
 * `base: './'` so the built site works from a subdirectory as well as a
 * domain root, which is what static hosts and artifact previews do.
 */
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
  server: { host: true },
});
