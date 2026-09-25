import { defineConfig } from "vite";
import canvasCommons from "@canvas-commons/vite-plugin";

export default defineConfig({
  build: {
    target: "esnext",
  },
  plugins: [canvasCommons()],
  optimizeDeps: {
    esbuildOptions: {
      target: "esnext",
    },
  },
});
