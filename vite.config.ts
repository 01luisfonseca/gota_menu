import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig, lazyPlugins } from "vite-plus";

export default defineConfig({
  fmt: {},
  lint: {
    rules: {
      "vite-plus/prefer-vite-plus-imports": "error",
      "vite-plus/vitest-matcher-types": "error",
    },
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    options: { typeAware: true, typeCheck: true },
  },
  // En desarrollo, la API la sirven los emuladores de Firebase.
  server: { proxy: { "/api": "http://127.0.0.1:5005" } },
  plugins: lazyPlugins(() => [svelte()]),
});
