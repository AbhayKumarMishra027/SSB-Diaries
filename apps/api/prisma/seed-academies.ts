import { isDeepStrictEqual } from "node:util";
import type { Prisma, PrismaClient } from "../src/generated/prisma/client.js";
import { academies, verifiedFields } from "./academy-data.js";
import type { AcademySeed } from "./academy-data.js";

const developmentBranchId = "br-blue-meadow-bipmx0o5";

function isHttps(value: string): boolean {
  const url = URL.parse(value);
  return url?.protocol === "https:" && !url.username && !url.password;
}

export function validateAcademies(entries: readonly AcademySeed[]): void {
  const slugs = new Set<string>();
  const orders = new Set<number>();
  const ids = new Set<string>();
  for (const entry of entries) {
    if (
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.slug) ||
      slugs.has(entry.slug) ||
      !Number.isInteger(entry.displayOrder) ||
      entry.displayOrder < 1 ||
      orders.has(entry.displayOrder)
    ) {
      throw new Error("Invalid or duplicate academy slug or display order.");
    }
    slugs.add(entry.slug);
    orders.add(entry.displayOrder);
    const covered = new Set(
      entry.sources.flatMap((source) => source.supportedFields),
    );
    if (
      entry.isPublished &&
      (!entry.lastVerifiedAt ||
        !Number.isFinite(entry.lastVerifiedAt.getTime()) ||
        verifiedFields.some(
          (field) => entry[field] !== null && !covered.has(field),
        ) ||
        !entry.services.length ||
        new Set(entry.services).size !== entry.services.length ||
        (entry.officialUrl !== null && !isHttps(entry.officialUrl)))
    ) {
      throw new Error("Published academy lacks verified field coverage.");
    }
    const urls = new Set<string>();
    for (const source of entry.sources) {
      if (
        ids.has(source.id) ||
        urls.has(source.url) ||
        !isHttps(source.url) ||
        !source.title.trim() ||
        !source.publisher.trim() ||
        !source.supportedFields.length ||
        !Number.isFinite(source.lastVerifiedAt.getTime())
      ) {
        throw new Error("Invalid or duplicate academy source.");
      }
      ids.add(source.id);
      urls.add(source.url);
    }
    const paths = new Set<string>();
    for (const media of entry.media) {
      if (
        ids.has(media.id) ||
        paths.has(media.assetPath) ||
        !/^\/images\/authentic-defence\/academies\/[a-z0-9-]+\.webp$/.test(
          media.assetPath,
        ) ||
        ![media.altText, media.attribution, media.license].every((field) =>
          field.trim(),
        ) ||
        !isHttps(media.sourceUrl) ||
        !media.licenseUrl ||
        !isHttps(media.licenseUrl)
      ) {
        throw new Error("Invalid or duplicate academy photograph.");
      }
      ids.add(media.id);
      paths.add(media.assetPath);
    }
  }
}

function needsUpdate<T extends object>(
  stored: T,
  desired: Partial<T>,
): boolean {
  return Object.entries(desired).some(
    ([field, value]) => !isDeepStrictEqual(Reflect.get(stored, field), value),
  );
}

async function writeAcademies(tx: Prisma.TransactionClient) {
  const target = await tx.$queryRaw<{ branchId: string }[]>`
    SELECT setting AS "branchId"
    FROM pg_catalog.pg_settings
    WHERE name = 'neon.branch_id' AND context = 'postmaster'
  `;
  if (target.length !== 1 || target[0]?.branchId !== developmentBranchId) {
    throw new Error(
      "Academy seed requires the designated Neon development branch.",
    );
  }

  const result = { academies: 0, sources: 0, media: 0 };
  for (const { sources, media, ...data } of academies) {
    const stored = await tx.academy.findUnique({ where: { slug: data.slug } });
    let academyId: string;
    if (!stored) {
      academyId = (await tx.academy.create({ data })).id;
      result.academies++;
    } else {
      academyId = stored.id;
      if (needsUpdate(stored, data)) {
        await tx.academy.update({ where: { id: academyId }, data });
        result.academies++;
      }
    }

    for (const source of sources) {
      const where = { id: source.id };
      const existing = await tx.academySource.findUnique({ where });
      if (existing && existing.academyId !== academyId) {
        throw new Error("Academy source identifier is already in use.");
      }
      if (!existing) {
        await tx.academySource.create({ data: { ...source, academyId } });
        result.sources++;
      } else if (needsUpdate(existing, source)) {
        await tx.academySource.update({ where, data: source });
        result.sources++;
      }
    }
    for (const photo of media) {
      const where = { id: photo.id };
      const existing = await tx.academyMedia.findUnique({ where });
      if (existing && existing.academyId !== academyId) {
        throw new Error("Academy media identifier is already in use.");
      }
      if (!existing) {
        await tx.academyMedia.create({ data: { ...photo, academyId } });
        result.media++;
      } else if (needsUpdate(existing, photo)) {
        await tx.academyMedia.update({ where, data: photo });
        result.media++;
      }
    }
  }
  return result;
}

export async function seedAcademies(
  prisma: Pick<PrismaClient, "$transaction">,
) {
  validateAcademies(academies);
  return prisma.$transaction(writeAcademies, {
    isolationLevel: "Serializable",
    timeout: 30_000,
  });
}
