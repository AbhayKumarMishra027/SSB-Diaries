export type ServiceBranch = "ARMY" | "NAVY" | "AIR_FORCE";

export interface AcademyMedia {
  assetPath: string;
  altText: string;
  caption: string | null;
  sourceUrl: string;
  attribution: string;
  license: string;
  licenseUrl: string | null;
  displayOrder: number;
}

export interface AcademySource {
  title: string;
  publisher: string;
  url: string;
  supportedFields: string[];
  lastVerifiedAt: string;
}

interface AcademyIdentity {
  name: string;
  shortName: string;
  slug: string;
  location: string;
  services: ServiceBranch[];
  shortDescription: string;
  displayOrder: number;
}

export interface AcademySummary extends AcademyIdentity {
  coverMedia: AcademyMedia | null;
}

export interface AcademyDetail extends AcademyIdentity {
  establishedYear: number | null;
  description: string;
  history: string;
  trainingOverview: string;
  officialUrl: string | null;
  media: AcademyMedia[];
  sources: AcademySource[];
  lastVerifiedAt: string | null;
}
