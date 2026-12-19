import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    // One copy of the OSDK client for the app and the generated SDK in ../osdk/sdk.
    dedupe: ["@osdk/client", "@osdk/api"],
    alias: {
      "@ongaku/osdk": resolve(import.meta.dirname, "../osdk/sdk/index.ts"),
      "@osdk/react-components/primitives": resolve(import.meta.dirname, "test/unit/osdk-primitives-mock.ts"),
    },
  },
  test: {
    environment: "happy-dom",
    globals: true,
    include: ["test/unit/**/*.test.{ts,tsx}"],
    setupFiles: ["test/unit/setup.ts"],
    css: true,
    testTimeout: 60000,
  },
});
