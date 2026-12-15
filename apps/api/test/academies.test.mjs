import { afterAll, beforeAll, beforeEach, expect, test, vi } from "vitest";
import { createApp } from "../dist/app.js";
import { AcademiesRepository } from "../dist/modules/academies/academies.repository.js";

const origin = "http://localhost:3000";
const nda = {
  name: "National Defence Academy",
  shortName: "NDA",
  slug: "national-defence-academy",
  location: "Khadakwasla, Pune, Maharashtra",
  services: ["ARMY", "NAVY", "AIR_FORCE"],
  shortDescription: "Army, Navy and Air Force cadets train together.",
  displayOrder: 1,
  media: [],
  establishedYear: null,
  description: "Joint service training.",
  history: "The permanent campus opened in 1955.",
  trainingOverview: "Cadets prepare for further service training.",
  officialUrl: "https://nda.nic.in/",
  sources: [],
  lastVerifiedAt: new Date("2026-12-15"),
};
const ota = {
  ...nda,
  name: "Officers Training Academy, Chennai",
  shortName: "OTA",
  slug: "officers-training-academy-chennai",
  location: "Chennai, Tamil Nadu",
  services: ["ARMY"],
  displayOrder: 4,
  officialUrl: null,
};

let app;
let baseUrl;
let listPublished;
let findPublished;

beforeAll(async () => {
  app = await createApp({
    port: 4000,
    webOrigin: origin,
    databaseUrl: "postgresql://test:test@unit-pooler.example.invalid/test",
  });
  const repository = app.get(AcademiesRepository);
  listPublished = vi.spyOn(repository, "listPublished");
  findPublished = vi.spyOn(repository, "findPublished");
  await app.listen(0, "127.0.0.1");
  baseUrl = await app.getUrl();
});

beforeEach(() => {
  listPublished.mockReset().mockResolvedValue([nda, ota]);
  findPublished
    .mockReset()
    .mockImplementation(
      async (slug) => [nda, ota].find((row) => row.slug === slug) ?? null,
    );
});

afterAll(async () => {
  await app?.close();
});

test("public gallery returns a bare summary array in repository order", async () => {
  const response = await fetch(`${baseUrl}/api/academies`, {
    headers: { Origin: origin },
  });
  expect(response.status).toBe(200);
  expect(response.headers.get("access-control-allow-origin")).toBe(origin);
  const summaries = await response.json();
  expect(summaries.map((row) => row.shortName)).toEqual(["NDA", "OTA"]);
  expect(summaries[0]).toEqual({
    name: nda.name,
    shortName: nda.shortName,
    slug: nda.slug,
    location: nda.location,
    services: nda.services,
    shortDescription: nda.shortDescription,
    displayOrder: 1,
    coverMedia: null,
  });
  expect(listPublished).toHaveBeenCalledOnce();
});

test("public detail preserves nullable values and serializes verification time", async () => {
  const response = await fetch(`${baseUrl}/api/academies/${ota.slug}`);
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({
    ...ota,
    lastVerifiedAt: "2026-12-15T00:00:00.000Z",
  });
});

test.each(["unknown", "unpublished-academy"])(
  "detail for %s has the same 404",
  async (slug) => {
    const response = await fetch(`${baseUrl}/api/academies/${slug}`);
    expect(response.status).toBe(404);
    expect(await response.json()).toEqual({
      statusCode: 404,
      error: "Not Found",
      message: "Academy not found",
    });
  },
);

test.each([
  "UPPERCASE",
  "invalid_slug",
  "bad%2Fslug",
  "slug%0A",
  "a".repeat(101),
])("rejects invalid slug %s before looking it up", async (slug) => {
  const response = await fetch(`${baseUrl}/api/academies/${slug}`);
  expect(response.status).toBe(400);
  expect(await response.json()).toEqual({
    statusCode: 400,
    error: "Bad Request",
    message: "Invalid academy slug",
  });
  expect(findPublished).not.toHaveBeenCalled();
});

test.each(["", "/national-defence-academy"])(
  "hides database failure details at /academies%s",
  async (path) => {
    listPublished.mockRejectedValue(new Error("private query detail"));
    findPublished.mockRejectedValue(new Error("private query detail"));
    const response = await fetch(`${baseUrl}/api/academies${path}`);
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({
      statusCode: 503,
      error: "Service Unavailable",
      message: "Database unavailable",
    });
  },
);
