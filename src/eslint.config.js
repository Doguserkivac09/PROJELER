import js from "@eslint/js";
import reactPlugin from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";

export default [
  js.configs.recommended,
  {
    files: ["**/*.{js,jsx}"],
    ignores: ["node_modules/**", "dist/**"],
    languageOptions: {
      globals: globals.browser,
    },
    plugins: {
      react: reactPlugin,
      "react-hooks": reactHooks,
    },
    rules: {
      // Temel hatalar
      "no-unused-vars": "off",
      "no-irregular-whitespace": "off",
      "react/prop-types": "off",
      "react/react-in-jsx-scope": "off",

      // Hooks güvenliği
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",

      // Kod stili
      "no-multiple-empty-lines": ["warn", { max: 2 }],
      "eol-last": ["warn", "always"],
      "quotes": ["warn", "double"],
      "semi": ["warn", "always"]
    },
  },
];
