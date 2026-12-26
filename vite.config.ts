import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";
import { copyFileSync, existsSync, renameSync } from "fs";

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
        // Rename the built workshop entry to workshop.html
        if (existsSync("./dist/index.html")) {
          renameSync("./dist/index.html", "./dist/workshop.html");
        }
        // Copy landing page (public/index.html) to dist/index.html
        if (existsSync("./public/index.html")) {
          copyFileSync("./public/index.html", "./dist/index.html");
        }
      },
    }
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
