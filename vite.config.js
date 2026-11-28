import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

import { resolve } from "node:path";

// Static site, several apps: the solar system at the root and the gong at
// /gong/, each its own page with its own entry. base is / because the
// site has its own hostname (https://solar-system.byronxlg.com/,
// public/CNAME); the gong is at /gong/ in dev and on Pages.
export default defineConfig({
  base: "/",
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        gong: resolve(__dirname, "gong/index.html"),
      },
    },
  },
});
