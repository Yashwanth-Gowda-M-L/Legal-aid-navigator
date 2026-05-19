import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import path from "node:path";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root: rootDir,
  cacheDir: path.resolve(rootDir, ".vite-cache"),
  plugins: [react()],
  resolve: {
    dedupe: ["react", "react-dom"],
    preserveSymlinks: true
  },
  server: {
    host: "0.0.0.0",
    fs: {
      strict: false,
      allow: [rootDir, path.resolve(rootDir, "node_modules")]
    }
  },
  optimizeDeps: {
    disabled: true
  }
});
