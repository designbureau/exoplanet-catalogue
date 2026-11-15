import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [reactRouter(), tsconfigPaths()],
  resolve: {
    // One copy of each — duplicate React/three instances break hooks and instanceof checks
    dedupe: ["react", "react-dom", "three"],
  },
  ssr: {
    // Bundle three + the R3F stack into the server build. Left external, R3F's
    // CJS entry does require("three"), and three.cjs then require()s the ESM
    // three.module.js — which Vercel's Node runtime rejects (ERR_REQUIRE_ESM),
    // 500ing every request.
    noExternal: [/^three(\/|$)/, /^@react-three\//, "camera-controls", "three-mesh-bvh", "three-stdlib"],
  },
  optimizeDeps: {
    // Pre-bundle at startup so the dev server doesn't re-optimize mid-session
    // (lazy re-optimization reloads can strand pages on mixed dep-chunk
    // generations — two copies of React and an invalid-hook crash).
    include: ["react-markdown", "remark-gfm", "three", "three/webgpu", "three/tsl", "@react-three/fiber"],
  },
});
