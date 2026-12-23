import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";
import { copyFileSync, existsSync, renameSync } from "fs";
import { execSync } from "child_process";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    viteSingleFile(),
    {
      name: 'copy-files',
      closeBundle() {
        // Rename the built workshop to workshop.html
        if (existsSync('./dist/index.html')) {
          renameSync('./dist/index.html', './dist/workshop.html');
        }
        // Copy public/index.html to dist/index.html (main landing page)
        if (existsSync('./public/index.html')) {
          copyFileSync('./public/index.html', './dist/index.html');
        }
        // Copy public/renderer.html to dist/renderer.html
        if (existsSync('./public/renderer.html')) {
          copyFileSync('./public/renderer.html', './dist/renderer.html');
        }
        // Copy ฃc.html to dist/clip.html
        if (existsSync('./ฃc.html')) {
          copyFileSync('./ฃc.html', './dist/clip.html');
        }
        
        // Build renderer bundle after main build
        console.log('Building renderer bundle...');
        try {
          execSync('bun run build:renderer', { stdio: 'inherit' });
        } catch (err) {
          console.error('Failed to build renderer bundle:', err);
        }
      }
    }
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
