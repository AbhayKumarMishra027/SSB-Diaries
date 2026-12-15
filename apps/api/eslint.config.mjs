import shared from "@ssb-diaries/config/eslint";

export default [
  { ignores: ["src/generated/prisma/**"] },
  ...shared,
  {
    files: ["test/**/*.mjs"],
    languageOptions: {
      globals: { fetch: "readonly" },
    },
  },
];
