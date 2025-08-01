import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { alias } from "./path-alias";

export default defineConfig({
  server: {
    host: "0.0.0.0",
  },
  resolve: { alias },
  base: "./", // ✅ 加上這一行
  plugins: [react()],
});
