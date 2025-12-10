import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { visualizer } from "rollup-plugin-visualizer";

export default defineConfig({
  plugins: [
    react(),
    visualizer({
      filename: "./stats.html",
      open: false, // Lo pongo false para que no te moleste abriendo pestañas ahora
      gzipSize: true,
      brotliSize: true,
    }),
  ],
  build: {
    outDir: "dist",
    sourcemap: false,
    emptyOutDir: true,
    rollupOptions: {
      output: {
        entryFileNames: "assets/[name]-[hash].js",
        chunkFileNames: "assets/[name]-[hash].js",
        assetFileNames: "assets/[name]-[hash].[ext]",

        // ESTRATEGIA ACTUALIZADA PARA REACT 19 + VITE 7
        manualChunks: (id) => {
          // Si el archivo viene de node_modules...
          if (id.includes("node_modules")) {
            // ...y es de React o Router, mételo en 'vendor'
            if (
              id.includes("react") ||
              id.includes("react-dom") ||
              id.includes("react-router") ||
              id.includes("scheduler")
            ) {
              return "vendor";
            }
            // Opcional: Si usas framer-motion, separarlo también
            // if (id.includes('framer-motion')) return 'animations';
          }
        },
      },
    },
  },
});
