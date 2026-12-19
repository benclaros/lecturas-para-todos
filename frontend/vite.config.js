import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import istanbul from 'vite-plugin-istanbul';

const usarCobertura = process.env.CYPRESS_COVERAGE === 'true';

export default defineConfig({
  plugins: [
    react(),
    usarCobertura &&
      istanbul({
        include: 'src/*',
        exclude: ['node_modules', 'src/main.jsx', 'src/**/*.test.jsx', 'src/setupTests.js'],
        extension: ['.js', '.jsx'],
        cypress: true,
        requireEnv: false,
      }),
  ].filter(Boolean),
  server: {
    port: 5173,
    watch: {
      ignored: ['**/coverage/**', '**/.nyc_output/**'],
    },
    proxy: {
      '/api': 'http://localhost:4000',
      '/graphql': 'http://localhost:4000',
    },
  },
});
