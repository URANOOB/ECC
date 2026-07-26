import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({ baseDirectory: import.meta.dirname });

const config = [
  {
    ignores: [
      ".next/**",
      ".next-*/**",
      "node_modules/**",
      "public/scene/**",
      "next-env.d.ts",
      "eslint.config.mjs"
    ]
  },
  ...compat.extends("next/core-web-vitals", "next/typescript")
];

export default config;
