import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    allowedHosts: true,
    strictPort: false,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (id.includes('@fluentui/react-icons')) return 'fluent-icons';
          if (id.includes('@fluentui/')) return 'fluent-ui';
          if (id.includes('/three/')) return 'three';
          if (id.includes('firebase') || id.includes('@firebase/')) return 'firebase';
          if (id.includes('framer-motion') || id.includes('gsap')) return 'motion';
          if (id.includes('react-dom') || id.includes('react-router') || id.includes('/react/')) return 'react';
          return 'vendor';
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
  },
});
