import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  server: {
    proxy: {
      "/add-student": "http://localhost:5000",
      "/update-student": "http://localhost:5000",
      "/students": "http://localhost:5000",
      "/delete-student": "http://localhost:5000",
    },
  },
  plugins: [react()],
});
