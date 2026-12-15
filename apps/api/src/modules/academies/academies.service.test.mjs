import { expect, test, vi } from "vitest";
import { AcademiesService } from "../../../dist/modules/academies/academies.service.js";

const photo = {
  assetPath: "/images/authentic-defence/academies/sudan-block-640.webp",
  altText: "Sudan Block seen from its forecourt.",
  caption: null,
  sourceUrl:
    "https://commons.wikimedia.org/wiki/File:National_Defence_Academy_Sudan_Block.jpg",
  attribution: "Abhinavgarule; levels adjusted by Begoon",
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  displayOrder: 2,
};
const academy = {
  id: "internal-academy-id",
  name: "National Defence Academy",
  shortName: "NDA",
  slug: "national-defence-academy",
  location: "Khadakwasla, Pune, Maharashtra",
  services: ["ARMY", "NAVY", "AIR_FORCE"],
  shortDescription: "Cadets train together.",
  displayOrder: 1,
  isPublished: true,
  establishedYear: null,
  description: "A joint training academy.",
  history: "The campus was inaugurated in 1955.",
  trainingOverview: "Training combines academics and military preparation.",
  officialUrl: null,
  lastVerifiedAt: null,
  updatedAt: new Date(),
  media: [],
  sources: [],
};

test("cover is the first eligible media record and includes its public credit", async () => {
  const repository = {
    listPublished: vi.fn().mockResolvedValue([
      {
        ...academy,
        media: [
          { ...photo, assetPath: "/images/../secret.webp", displayOrder: 0 },
          { ...photo, attribution: " ", displayOrder: 1 },
          { ...photo, id: "internal-media-id" },
          { ...photo, assetPath: "/images/another.webp", displayOrder: 3 },
        ],
      },
    ]),
  };
  const [summary] = await new AcademiesService(repository).list();
  expect(summary.coverMedia).toEqual(photo);
  expect(summary).not.toHaveProperty("id");
  expect(summary).not.toHaveProperty("isPublished");
  expect(summary).not.toHaveProperty("media");
  expect(summary).not.toHaveProperty("description");
});

test("detail omits unsafe paths and reference URLs while mapping public attribution and provenance", async () => {
  const source = {
    title: "Academy history",
    publisher: "Ministry of Defence",
    url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1747873",
    supportedFields: ["history"],
    lastVerifiedAt: new Date("2026-12-15"),
  };
  const repository = {
    findPublished: vi.fn().mockResolvedValue({
      ...academy,
      officialUrl: "javascript:alert(1)",
      media: [
        { ...photo, assetPath: "//elsewhere.example/photo.webp" },
        { ...photo, assetPath: "/images/%2e%2e/photo.webp" },
        { ...photo, licenseUrl: "https://user:private@example.com/license" },
        { ...photo, id: "internal-media-id", createdAt: new Date() },
        {
          ...photo,
          assetPath: "/images/other.webp",
          displayOrder: 3,
          licenseUrl: null,
        },
      ],
      sources: [
        { ...source, id: "internal-source-id", updatedAt: new Date() },
        { ...source, url: "data:text/plain,unsafe" },
      ],
    }),
  };
  const detail = await new AcademiesService(repository).get(academy.slug);
  expect(detail.media).toEqual([
    photo,
    {
      ...photo,
      assetPath: "/images/other.webp",
      displayOrder: 3,
      licenseUrl: null,
    },
  ]);
  expect(detail.sources).toEqual([
    { ...source, lastVerifiedAt: "2026-12-15T00:00:00.000Z" },
  ]);
  expect(detail).toMatchObject({
    officialUrl: null,
    establishedYear: null,
    lastVerifiedAt: null,
  });
  expect(detail).not.toHaveProperty("id");
  expect(detail).not.toHaveProperty("updatedAt");
});

test("a gallery with no published academies returns an empty array", async () => {
  const service = new AcademiesService({
    listPublished: vi.fn().mockResolvedValue([]),
  });
  await expect(service.list()).resolves.toEqual([]);
});
