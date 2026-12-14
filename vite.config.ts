import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps every path relative, so the site works both at
// https://<user>.github.io/ and at https://<user>.github.io/<repo>/
export default defineConfig({
  base: './',
  plugins: [react()],
});
