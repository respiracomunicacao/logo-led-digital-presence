import path from "node:path";
import fs from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const REPO_BASE = "/logo-led-digital-presence/";

export default defineConfig({
  base: REPO_BASE,
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "rewrite-public-asset-paths-for-gh-pages",
      enforce: "pre",
      transform(code, id) {
        if (!id.includes(`${path.sep}src${path.sep}`) && !id.includes("/src/")) return null;
        let out = code;
        if (id.endsWith("__root.tsx")) {
          out = out.replace("shellComponent: RootShell,", "");
        }
        if (out.includes("/brand/") || out.includes("/images/")) {
          out = out
            .replaceAll('"/brand/', `"${REPO_BASE}brand/`)
            .replaceAll("'/brand/", `'${REPO_BASE}brand/`)
            .replaceAll('"/images/', `"${REPO_BASE}images/`)
            .replaceAll("'/images/", `'${REPO_BASE}images/`);
        }
        return out === code ? null : out;
      },
    },
    {
      name: "finalize-gh-pages-html",
      closeBundle() {
        const outDir = path.resolve(process.cwd(), "dist-pages");
        const srcHtml = path.join(outDir, "index.pages.html");
        const destHtml = path.join(outDir, "index.html");
        const notFoundHtml = path.join(outDir, "404.html");
        if (fs.existsSync(srcHtml)) {
          fs.renameSync(srcHtml, destHtml);
          fs.copyFileSync(destHtml, notFoundHtml);
        }
        fs.writeFileSync(path.join(outDir, ".nojekyll"), "");
      },
    },
  ],
  resolve: {
    alias: {
      "@": path.resolve(process.cwd(), "src"),
    },
  },
  build: {
    outDir: "dist-pages",
    emptyOutDir: true,
    rollupOptions: {
      input: path.resolve(process.cwd(), "index.pages.html"),
    },
  },
});
