import path from "path";
import { fileURLToPath } from "url";
import { defineConfig } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  build: {
    lib: {
      entry: path.resolve(__dirname, 'src/renderer.ts'),
      name: 'ClipRenderer',
      fileName: 'renderer-bundle',
      formats: ['es']
    },
    rollupOptions: {
      output: {
        entryFileNames: 'renderer-bundle.js',
        chunkFileNames: 'renderer-bundle-[hash].js',
        assetFileNames: 'renderer-bundle-[hash][extname]'
      }
    },
    outDir: 'dist'
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
