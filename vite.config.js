import { defineConfig } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    babel({
      include: /src\/.*\.[jt]sx?$/,
      exclude: /node_modules/,
      presets: [reactCompilerPreset()],
    }),
  ],
});
