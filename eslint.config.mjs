import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Reference / dead files not part of the production build:
    "bizgift_ref.js",
    "bizgift_ref.css",
    "bizgift_ref.html",
    "ref_home.js",
    "extract.cjs",
    "src/components/ui/shadcnblocks-com-footer2.tsx",
    "src/components/demo.tsx",
  ]),
]);

export default eslintConfig;
