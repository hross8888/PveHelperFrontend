import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// import svgr from 'vite-plugin-svgr';

export default defineConfig({
  plugins: [
    react(),
    // svgr({
    //   svgrOptions: {
    //     icon: true,
    //   },
    // }),
  ],
  base: '/',
  server: {
    host: true,
    port: 5170,
    allowedHosts: ['proxmoxdevbot.vivaldi-development.ru'],
  },
});
