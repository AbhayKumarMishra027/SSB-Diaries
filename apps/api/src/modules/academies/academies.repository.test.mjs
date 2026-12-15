import { expect, test, vi } from "vitest";
import { AcademiesRepository } from "../../../dist/modules/academies/academies.repository.js";

test("gallery selects published academy summaries and batches ordered media", async () => {
  const findMany = vi.fn().mockResolvedValue([]);
  const repository = new AcademiesRepository({ academy: { findMany } });

  await expect(repository.listPublished()).resolves.toEqual([]);
  expect(findMany).toHaveBeenCalledOnce();
  const [query] = findMany.mock.calls[0];
  expect(query.where).toEqual({ isPublished: true });
  expect(query.orderBy).toEqual([{ displayOrder: "asc" }, { id: "asc" }]);
  expect(Object.keys(query.select).sort()).toEqual(
    [
      "name",
      "shortName",
      "slug",
      "location",
      "services",
      "shortDescription",
      "displayOrder",
      "media",
    ].sort(),
  );
  expect(query.select.media.orderBy).toEqual([
    { displayOrder: "asc" },
    { id: "asc" },
  ]);
  expect(query.select.media.where.assetPath).toEqual({
    startsWith: "/images/",
    endsWith: ".webp",
  });
  expect(query.select.media.select).not.toHaveProperty("id");
});

test("detail looks up the published slug and selects ordered source references", async () => {
  const findUnique = vi.fn().mockResolvedValue(null);
  const repository = new AcademiesRepository({ academy: { findUnique } });

  await expect(repository.findPublished("unknown")).resolves.toBeNull();
  expect(findUnique).toHaveBeenCalledOnce();
  const [query] = findUnique.mock.calls[0];
  expect(query.where).toEqual({ slug: "unknown", isPublished: true });
  expect(query.select.sources.orderBy).toEqual([
    { title: "asc" },
    { id: "asc" },
  ]);
  expect(query.select.sources.select).toEqual({
    title: true,
    publisher: true,
    url: true,
    supportedFields: true,
    lastVerifiedAt: true,
  });
  expect(query.select).not.toHaveProperty("id");
  expect(query.select).not.toHaveProperty("isPublished");
});
