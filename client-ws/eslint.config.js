import js from "@eslint/js";
import globals from "globals";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import jsxA11y from "eslint-plugin-jsx-a11y";
import prettierPlugin from "eslint-plugin-prettier";

export default [
 {
  ignores: ["dist", "build/**", "node_modules/**", "*.min.js"],
 },
 {
  files: ["**/*.{js,jsx,test.js,test.jsx,spec.js,spec.jsx}"],
  languageOptions: {
   ecmaVersion: "latest",
   globals: {
    ...globals.browser,
    window: "readonly",
    document: "readonly",
    console: "readonly",
    module: "readonly",
   },
   parserOptions: {
    ecmaFeatures: { jsx: true },
    sourceType: "module",
   },
  },
  settings: { react: { version: "detect" } },
  plugins: {
   react,
   "react-hooks": reactHooks,
   "react-refresh": reactRefresh,
   "jsx-a11y": jsxA11y,
   prettier: prettierPlugin,
  },
  rules: {
   // Recommended rules
   ...js.configs.recommended.rules,
   ...react.configs.recommended.rules,
   ...react.configs["jsx-runtime"].rules,
   ...reactHooks.configs.recommended.rules,

   // Prettier configuration
   "prettier/prettier": ["off", { endOfLine: "auto" }],

   // React-specific rules
   "react/jsx-no-undef": "error",
   "react/jsx-uses-vars": "error",
   "react/react-in-jsx-scope": "off",
   "react/prop-types": "off",
   "react/jsx-no-target-blank": "error",

   // React Refresh rule
   "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],

   // Accessibility rules
   "jsx-a11y/no-autofocus": "warn",

   // General rules
   "no-unused-vars": "error",
   "no-console": "warn",
   "no-undef": "error",
   "no-shadow": "error",
   "prefer-const": "error",
   "no-useless-escape": "warn",
   "no-empty": "warn",
   "no-unsafe-optional-chaining": "error",
  },
 },
];
