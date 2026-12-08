import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

// TanStack Start (SSR) + Nitro. Nitro picks its deployment target from the
// environment: on Vercel (VERCEL=1) it emits the Build Output API format into
// `.vercel/output`; locally it emits a Node server into `.output`.
export default defineConfig({
  plugins: [tsconfigPaths(), tailwindcss(), tanstackStart(), nitro(), viteReact()],
});
