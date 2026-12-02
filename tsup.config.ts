import { copyFileSync } from "node:fs";
import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  dts: true,
  sourcemap: true,
  clean: true,
  external: ["react", "react-dom", "lucide-react"],
  loader: {
    ".png": "dataurl",
  },
  banner: {
    js: '"use client";',
  },
  onSuccess: async () => {
    copyFileSync("src/styles/shell.css", "dist/styles.css");
  },
});
