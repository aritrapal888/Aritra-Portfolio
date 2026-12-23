import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalized = id.replace(/\\/g, "/");
          if (normalized.includes("node_modules/three/")) {
            return "three-core";
          }
          if (normalized.includes("node_modules/@react-three/")) {
            return "r3f-drei";
          }
          if (normalized.includes("node_modules/framer-motion/")) {
            return "motion-vendor";
          }
        },
      },
    },
  },
});
