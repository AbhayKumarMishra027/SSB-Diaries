import {
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
} from "@nestjs/common";
import type {
  AcademyDetail,
  AcademyMedia,
  AcademySummary,
} from "@ssb-diaries/types";
import { AcademiesRepository } from "./academies.repository.js";
import type { AcademySummaryRow } from "./academies.repository.js";

function identity({
  name,
  shortName,
  slug,
  location,
  services,
  shortDescription,
  displayOrder,
}: AcademySummaryRow) {
  return {
    name,
    shortName,
    slug,
    location,
    services,
    shortDescription,
    displayOrder,
  };
}

function isPublicLink(value: string): boolean {
  const url = URL.parse(value);
  return url?.protocol === "https:" && !url.username && !url.password;
}

function mapMedia(row: AcademyMedia): AcademyMedia {
  const {
    assetPath,
    altText,
    caption,
    sourceUrl,
    attribution,
    license,
    licenseUrl,
    displayOrder,
  } = row;
  return {
    assetPath,
    altText,
    caption,
    sourceUrl,
    attribution,
    license,
    licenseUrl,
    displayOrder,
  };
}

function isEligibleMedia(row: AcademyMedia): boolean {
  return (
    /^\/images\/(?:[a-z0-9-]+\/)*[a-z0-9-]+\.webp$/.test(row.assetPath) &&
    [row.altText, row.attribution, row.license].every((field) =>
      field.trim(),
    ) &&
    isPublicLink(row.sourceUrl) &&
    (row.licenseUrl === null || isPublicLink(row.licenseUrl))
  );
}

function databaseUnavailable(): never {
  throw new ServiceUnavailableException("Database unavailable");
}

@Injectable()
export class AcademiesService {
  constructor(private readonly repository: AcademiesRepository) {}

  async list(): Promise<AcademySummary[]> {
    const rows = await this.repository
      .listPublished()
      .catch(databaseUnavailable);
    return rows.map((row) => {
      const cover = row.media.find(isEligibleMedia);
      return { ...identity(row), coverMedia: cover ? mapMedia(cover) : null };
    });
  }

  async get(slug: string): Promise<AcademyDetail> {
    const row = await this.repository
      .findPublished(slug)
      .catch(databaseUnavailable);
    if (!row) throw new NotFoundException("Academy not found");

    return {
      ...identity(row),
      establishedYear: row.establishedYear,
      description: row.description,
      history: row.history,
      trainingOverview: row.trainingOverview,
      officialUrl:
        row.officialUrl && isPublicLink(row.officialUrl)
          ? row.officialUrl
          : null,
      media: row.media.filter(isEligibleMedia).map(mapMedia),
      sources: row.sources
        .filter(({ url }) => isPublicLink(url))
        .map(({ title, publisher, url, supportedFields, lastVerifiedAt }) => ({
          title,
          publisher,
          url,
          supportedFields,
          lastVerifiedAt: lastVerifiedAt.toISOString(),
        })),
      lastVerifiedAt: row.lastVerifiedAt?.toISOString() ?? null,
    };
  }
}
