import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Relative base so assets resolve on GitHub Pages project sites
// (https://preetytuli83.github.io/Ignite-dental-vision-/) and stay
// portable if the repository is renamed.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
