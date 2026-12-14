import { existsSync } from "node:fs";
import { loadEnvFile } from "node:process";
import { createApp } from "./app.js";

async function bootstrap() {
  if (existsSync(".env")) {
    loadEnvFile(".env");
  }

  const port = Number(process.env.PORT ?? "4000");
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be an integer between 1 and 65535.");
  }

  const webOrigin = process.env.WEB_ORIGIN ?? "http://localhost:3000";
  if (
    new URL(webOrigin).origin !== webOrigin ||
    !/^https?:\/\//.test(webOrigin)
  ) {
    throw new Error(
      "WEB_ORIGIN must be an HTTP or HTTPS origin without a trailing slash.",
    );
  }

  const app = await createApp(webOrigin);
  await app.listen(port);
}

bootstrap().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
