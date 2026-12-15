import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../database/prisma.service.js";
import type { Prisma } from "../../generated/prisma/client.js";

const identity = {
  name: true,
  shortName: true,
  slug: true,
  location: true,
  services: true,
  shortDescription: true,
  displayOrder: true,
} satisfies Prisma.AcademySelect;

const media = {
  where: { assetPath: { startsWith: "/images/", endsWith: ".webp" } },
  orderBy: [{ displayOrder: "asc" }, { id: "asc" }],
  select: {
    assetPath: true,
    altText: true,
    caption: true,
    sourceUrl: true,
    attribution: true,
    license: true,
    licenseUrl: true,
    displayOrder: true,
  },
} satisfies Prisma.Academy$mediaArgs;

const summary = { ...identity, media } satisfies Prisma.AcademySelect;
const detail = {
  ...summary,
  establishedYear: true,
  description: true,
  history: true,
  trainingOverview: true,
  officialUrl: true,
  lastVerifiedAt: true,
  sources: {
    orderBy: [{ title: "asc" }, { id: "asc" }],
    select: {
      title: true,
      publisher: true,
      url: true,
      supportedFields: true,
      lastVerifiedAt: true,
    },
  },
} satisfies Prisma.AcademySelect;

export type AcademySummaryRow = Prisma.AcademyGetPayload<{
  select: typeof summary;
}>;

@Injectable()
export class AcademiesRepository {
  constructor(private readonly prisma: PrismaService) {}

  listPublished() {
    return this.prisma.academy.findMany({
      where: { isPublished: true },
      orderBy: [{ displayOrder: "asc" }, { id: "asc" }],
      select: summary,
    });
  }

  findPublished(slug: string) {
    return this.prisma.academy.findUnique({
      where: { slug, isPublished: true },
      select: detail,
    });
  }
}
