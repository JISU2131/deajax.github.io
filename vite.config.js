import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/deajax.github.io/", // ini biar bisa jalan di localhost dan juga saat build biasa
});
