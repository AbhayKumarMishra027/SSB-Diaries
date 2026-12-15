import { existsSync } from "node:fs";
import { loadEnvFile } from "node:process";
import { parseDatabaseUrl } from "../src/config/environment.js";
import { PrismaService } from "../src/database/prisma.service.js";
import { seedAcademies } from "./seed-academies.js";

async function main() {
  if (existsSync(".env")) loadEnvFile(".env");
  const direct = new URL(
    parseDatabaseUrl(process.env.DIRECT_URL, "DIRECT_URL"),
  );
  const pooled = new URL(
    parseDatabaseUrl(process.env.DATABASE_URL, "DATABASE_URL"),
  );

  if (
    pooled.hostname.replace("-pooler.", ".") !== direct.hostname ||
    pooled.pathname !== direct.pathname ||
    [pooled, direct].some(
      (url) => (url.searchParams.get("schema") ?? "public") !== "public",
    )
  ) {
    throw new Error(
      "Academy seed requires matching direct and pooled database settings.",
    );
  }

  const prisma = new PrismaService(direct.href);
  try {
    const result = await seedAcademies(prisma);
    console.log("Academy seed completed. Rows inserted or updated:", result);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch(() => {
  console.error(
    "Academy seed failed. Verify the local database settings, development branch, and migration status.",
  );
  process.exitCode = 1;
});
