import { afterAll, beforeAll, beforeEach, expect, test, vi } from "vitest";
import { createApp } from "../dist/app.js";
import { PrismaService } from "../dist/database/prisma.service.js";

const origin = "http://localhost:3000";
let app;
let baseUrl;
let query;

beforeAll(async () => {
  app = await createApp({
    port: 4000,
    webOrigin: origin,
    databaseUrl: "postgresql://test:test@unit-pooler.example.invalid/test",
  });
  query = vi.spyOn(app.get(PrismaService), "$queryRaw");
  await app.listen(0, "127.0.0.1");
  baseUrl = await app.getUrl();
});

beforeEach(() => {
  query.mockReset().mockResolvedValue([{ "?column?": 1 }]);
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
  expect(query).not.toHaveBeenCalled();
});

test("database readiness runs a read-only query and returns 200", async () => {
  const response = await fetch(`${baseUrl}/api/health/ready`);
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ status: "ready" });
  expect(query).toHaveBeenCalledExactlyOnceWith(["SELECT 1"]);
});

test("database failure returns a sanitised 503 and liveness remains available", async () => {
  query.mockRejectedValue(new Error("internal database connection details"));
  const response = await fetch(`${baseUrl}/api/health/ready`);
  expect(response.status).toBe(503);
  expect(await response.json()).toEqual({
    error: "Service Unavailable",
    message: "Database unavailable",
    statusCode: 503,
  });
  expect((await fetch(`${baseUrl}/api/health`)).status).toBe(200);
  expect(query).toHaveBeenCalledTimes(1);
});

test("unknown API routes return a 404", async () => {
  const response = await fetch(`${baseUrl}/api/missing`);
  expect(response.status).toBe(404);
});
