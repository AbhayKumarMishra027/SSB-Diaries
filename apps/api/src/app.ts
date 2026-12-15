import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module.js";
import type { ApiEnvironment } from "./config/environment.js";

export async function createApp({ webOrigin, databaseUrl }: ApiEnvironment) {
  const app = await NestFactory.create(AppModule.forRoot(databaseUrl), {
    abortOnError: false,
  });
  app.setGlobalPrefix("api");
  app.enableCors({ origin: webOrigin });
  return app;
}
