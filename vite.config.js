import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  // Relative path use karne ke liye "./" best hai, isay remove na karein
  base: "/",
  plugins: [react()],
});
