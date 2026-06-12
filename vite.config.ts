import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { flashcardsStorage } from './plugins/flashcardsStorage';

export default defineConfig({
  plugins: [react(), flashcardsStorage()],
});
