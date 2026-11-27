import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => ({
  isSSR: mode === "ssr",
  base: "/",
  plugins: [react()],
  build: {
    outDir: "dist",
    target: "es2020",
    cssCodeSplit: false,
    assetsInlineLimit: 2048,
    rollupOptions: mode === "ssr" ? {} : {
      output: {
        manualChunks: {
          react: ["react", "react-dom", "react-router-dom"],
          motion: ["motion/react"],
        },
      },
    },
  },
}));
