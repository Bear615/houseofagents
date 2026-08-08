import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";

const outputDirectory = resolve(import.meta.dirname, "../hermes_cli/web_dist");

export default defineConfig({
  plugins: [
    {
      name: "blank-assets-directory",
      closeBundle() {
        mkdirSync(resolve(outputDirectory, "assets"), { recursive: true });
      },
    },
  ],
  build: {
    outDir: outputDirectory,
    emptyOutDir: true,
  },
});
