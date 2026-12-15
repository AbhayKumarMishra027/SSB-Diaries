import { existsSync } from "node:fs";
import { loadEnvFile } from "node:process";
import { createApp } from "./app.js";
import { parseEnvironment } from "./config/environment.js";

async function bootstrap() {
  if (existsSync(".env")) {
    loadEnvFile(".env");
  }

  const environment = parseEnvironment(process.env);
  const app = await createApp(environment);
  app.enableShutdownHooks();
  await app.listen(environment.port);
}

bootstrap().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
