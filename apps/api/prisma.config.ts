import { existsSync } from "node:fs";
import { loadEnvFile } from "node:process";
import { defineConfig } from "prisma/config";
import { parseDatabaseUrl } from "./src/config/environment.ts";

if (existsSync(".env")) loadEnvFile(".env");

const directUrl = process.env.DIRECT_URL;

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    seed: "node dist/seed/prisma/seed.js",
  },
  ...(directUrl && {
    datasource: { url: parseDatabaseUrl(directUrl, "DIRECT_URL") },
  }),
});
