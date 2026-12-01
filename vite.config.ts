import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// GitHub Pages 빌드(--mode github-pages)는 상대 경로를 써서 저장소 이름과 상관없이 동작한다.
export default defineConfig(({ mode }) => ({
  base: mode === "github-pages" ? "./" : "/",
  plugins: [react(), tailwindcss()],
}));
