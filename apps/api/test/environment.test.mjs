import { expect, test } from "vitest";
import {
  parseDatabaseUrl,
  parseEnvironment,
} from "../dist/config/environment.js";

const databaseUrl = "postgresql://test:test@unit-pooler.example.invalid/test";
const directUrl = "postgresql://test:test@unit.example.invalid/test";

test("valid environment yields typed configuration and default HTTP settings", () => {
  expect(parseEnvironment({ DATABASE_URL: databaseUrl })).toEqual({
    databaseUrl,
    port: 4000,
    webOrigin: "http://localhost:3000",
  });
  expect(parseDatabaseUrl(directUrl, "DIRECT_URL")).toBe(directUrl);
});

test.each([undefined, "", "invalid-private-value", directUrl])(
  "missing or invalid runtime URL fails with a fixed message",
  (value) => {
    expect(() => parseEnvironment({ DATABASE_URL: value })).toThrow(
      /^DATABASE_URL must be a valid pooled PostgreSQL URL\.$/,
    );
  },
);

test("rejects a pooled URL for direct CLI connectivity", () => {
  expect(() => parseDatabaseUrl(databaseUrl, "DIRECT_URL")).toThrow(
    /^DIRECT_URL must be a valid direct PostgreSQL URL\.$/,
  );
});

test.each(["0", "65536", "4000.5"])("rejects invalid port %s", (port) => {
  expect(() =>
    parseEnvironment({ DATABASE_URL: databaseUrl, PORT: port }),
  ).toThrow("PORT must be an integer");
});

test("malformed or non-origin web configuration fails with a fixed message", () => {
  for (const webOrigin of ["invalid", "http://localhost:3000/path"]) {
    expect(() =>
      parseEnvironment({
        DATABASE_URL: databaseUrl,
        WEB_ORIGIN: webOrigin,
      }),
    ).toThrow("WEB_ORIGIN must be an HTTP or HTTPS origin");
  }
});
