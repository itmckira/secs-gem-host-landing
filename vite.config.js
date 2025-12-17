import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// GitHub Pages base path (Actions will set BASE_URL=/<repo_name>/)
export default defineConfig({
  plugins: [vue()],
  base: process.env.BASE_URL || "/"
});
