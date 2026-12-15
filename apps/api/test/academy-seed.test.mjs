import { existsSync } from "node:fs";
import { URL } from "node:url";
import { expect, test, vi } from "vitest";
import { academies } from "../prisma/academy-data.ts";
import { seedAcademies, validateAcademies } from "../prisma/seed-academies.ts";

function mockTable(key, initial = []) {
  const rows = new Map(initial.map((row) => [row[key], row]));
  return {
    rows,
    findUnique: vi.fn(async ({ where }) => rows.get(where[key]) ?? null),
    create: vi.fn(async ({ data }) => {
      const row = { id: "row-" + rows.size, ...data };
      if (rows.has(row[key])) throw new Error("Duplicate record");
      rows.set(row[key], row);
      return row;
    }),
    update: vi.fn(async ({ where, data }) => {
      const old = [...rows.values()].find((row) => row.id === where.id);
      if (!old) throw new Error("Missing record");
      const row = { ...old, ...data };
      rows.set(row[key], row);
      return row;
    }),
  };
}

function mockPrisma(branchId = "br-blue-meadow-bipmx0o5") {
  const tx = {
    $queryRaw: vi.fn().mockResolvedValue([{ branchId }]),
    academy: mockTable("slug", [
      { id: "unrelated", slug: "unrelated", name: "Preserve me" },
    ]),
    academySource: mockTable("id"),
    academyMedia: mockTable("id"),
  };
  return { tx, $transaction: vi.fn(async (callback) => callback(tx)) };
}

test("verified data covers all five published academies and references existing media", () => {
  expect(() => validateAcademies(academies)).not.toThrow();
  expect(academies.map(({ shortName }) => shortName)).toEqual([
    "NDA",
    "IMA",
    "AFA",
    "OTA",
    "INA",
  ]);
  expect(academies.map(({ displayOrder }) => displayOrder)).toEqual([
    1, 2, 3, 4, 5,
  ]);
  expect(academies.every(({ isPublished }) => isPublished)).toBe(true);
  expect(academies[0].services).toEqual(["ARMY", "NAVY", "AIR_FORCE"]);
  for (const entry of academies) {
    for (const photo of entry.media) {
      expect(
        existsSync(
          new URL("../../web/public" + photo.assetPath, import.meta.url),
        ),
      ).toBe(true);
    }
  }
});

test("rejects a publication without evidence and rejects duplicate source identifiers", () => {
  const [first, second] = academies;
  expect(() => validateAcademies([{ ...first, sources: [] }])).toThrow(
    "field coverage",
  );
  expect(() =>
    validateAcademies([
      first,
      { ...second, sources: [...second.sources, { ...first.sources[0] }] },
    ]),
  ).toThrow("duplicate academy source");
});

test("the seed makes zero writes on repeat and preserves unrelated rows", async () => {
  const mock = mockPrisma();
  const first = await seedAcademies(mock);
  expect(first).toEqual({
    academies: 5,
    sources: academies.reduce((sum, entry) => sum + entry.sources.length, 0),
    media: 2,
  });
  expect(await seedAcademies(mock)).toEqual({
    academies: 0,
    sources: 0,
    media: 0,
  });
  expect(mock.tx.academy.rows.get("unrelated").name).toBe("Preserve me");
  for (const table of [
    mock.tx.academy,
    mock.tx.academySource,
    mock.tx.academyMedia,
  ]) {
    expect(table.update).not.toHaveBeenCalled();
  }
  expect(mock.$transaction).toHaveBeenCalledWith(expect.any(Function), {
    isolationLevel: "Serializable",
    timeout: 30_000,
  });
});

test("a development row edit is reconciled without recreating rows", async () => {
  const mock = mockPrisma();
  await seedAcademies(mock);
  mock.tx.academy.rows.get(academies[0].slug).shortDescription =
    "Changed description";
  expect(await seedAcademies(mock)).toEqual({
    academies: 1,
    sources: 0,
    media: 0,
  });
  expect(mock.tx.academy.create).toHaveBeenCalledTimes(5);
});

test("a production branch identity aborts before any model access", async () => {
  const mock = mockPrisma("br-fragrant-sound-biqoqu19");
  await expect(seedAcademies(mock)).rejects.toThrow(
    "designated Neon development branch",
  );
  expect(mock.tx.academy.findUnique).not.toHaveBeenCalled();
  expect(mock.tx.academySource.create).not.toHaveBeenCalled();
  expect(mock.tx.academyMedia.create).not.toHaveBeenCalled();
});
