import { afterAll, beforeAll, expect, test } from "vitest";
import { createApp } from "../dist/app.js";

const origin = "http://localhost:3000";
let app;
let baseUrl;

beforeAll(async () => {
  app = await createApp(origin);
  await app.listen(0, "127.0.0.1");
  baseUrl = await app.getUrl();
});

afterAll(async () => {
  await app?.close();
});

test("GET /api/health returns the health contract and allows the web origin", async () => {
  const response = await fetch(`${baseUrl}/api/health`, {
    headers: { Origin: origin },
  });

  expect(response.status).toBe(200);
  expect(response.headers.get("access-control-allow-origin")).toBe(origin);
  expect(await response.json()).toEqual({ status: "ok" });
});

test("unknown API routes return a 404", async () => {
  const response = await fetch(`${baseUrl}/api/missing`);
  expect(response.status).toBe(404);
});
