import shared from "@ssb-diaries/config/eslint";

export default [
  ...shared,
  {
    files: ["test/**/*.mjs"],
    languageOptions: {
      globals: { fetch: "readonly" },
    },
  },
];
