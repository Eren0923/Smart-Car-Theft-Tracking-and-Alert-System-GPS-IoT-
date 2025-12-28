export default [
  {
    ignores: ["node_modules/", "dist/"],
    files: ["src/**/*.jsx", "src/**/*.js"],
    rules: {
      "no-unused-vars": "warn",
      "no-undef": "error"
    },
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      parserOptions: {
        ecmaFeatures: {
          jsx: true
        }
      },
      globals: {
        document: "readonly",
        window: "readonly",
        localStorage: "readonly",
        console: "readonly",
        setTimeout: "readonly",
        URL: "readonly",
        Blob: "readonly",
        FileReader: "readonly",
        alert: "readonly"
      }
    }
  }
];
