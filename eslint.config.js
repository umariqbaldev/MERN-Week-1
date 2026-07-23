// Shared ESLint config for all Week 1 projects (JS + TS).
// One source of truth: change a rule here, every project follows.
import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    rules: {
      "no-var": "error",
      "prefer-const": "error",
      "eqeqeq": "error",
      "@typescript-eslint/no-explicit-any": "error"
    }
  },
  { ignores: ["node_modules/", "dist/"] }
);
