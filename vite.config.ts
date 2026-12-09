import path from "path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import fs from "fs";
import { defineConfig, type Plugin } from "vite";

/*
 * `pnpm preview` answers like Netlify does for this site: /keukens is served
 * from keukens.html, and a URL with no file gets 404.html with status 404.
 * Without this, Vite's SPA fallback serves the homepage for every unknown URL
 * and hides missing pages. Preview only; dev and the build are untouched.
 */
function netlifyLikePreview(): Plugin {
  return {
    name: "netlify-like-preview",
    configurePreviewServer(server) {
      const dist = server.config.build.outDir;
      server.middlewares.use((req, res, next) => {
        const pathname = decodeURIComponent((req.url ?? "/").split("?")[0]);
        const file = (p: string) => {
          const full = path.join(dist, p);
          return full.startsWith(dist) && fs.existsSync(full) && fs.statSync(full).isFile() ? full : null;
        };
        if (file(pathname)) return next();
        const trimmed = pathname.replace(/\/+$/, "") || "/";
        const page = file(trimmed === "/" ? "index.html" : `${trimmed}.html`);
        const body = page ?? file("404.html");
        if (!body) return next();
        res.statusCode = page ? 200 : 404;
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(fs.readFileSync(body));
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), netlifyLikePreview()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client/src"),
    },
  },
  root: path.resolve(__dirname, "client"),
  build: {
    outDir: path.resolve(__dirname, "dist"),
    emptyOutDir: true,
  },
  server: {
    port: 5173,
  },
});
