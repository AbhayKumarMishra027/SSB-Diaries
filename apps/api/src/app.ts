import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module.js";

export async function createApp(webOrigin: string) {
  const app = await NestFactory.create(AppModule, { abortOnError: false });
  app.setGlobalPrefix("api");
  app.enableCors({ origin: webOrigin });
  return app;
}
