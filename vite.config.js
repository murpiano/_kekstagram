/** @type {import('vite').UserConfig} */
export default {
  base: './',
  build: {
    outDir: 'build',
  },
  server: {
    port: 3000,
    open: true,
  },
  preview: {
    port: 3000,
  },
};
