import type {
  Academy,
  AcademyMedia,
  AcademySource,
} from "../src/generated/prisma/client.js";

export const verifiedFields = [
  "name",
  "shortName",
  "location",
  "services",
  "shortDescription",
  "description",
  "history",
  "trainingOverview",
  "establishedYear",
  "officialUrl",
] as const satisfies readonly (keyof Academy)[];

type VerifiedField = (typeof verifiedFields)[number];
type Source = Omit<
  AcademySource,
  "academyId" | "createdAt" | "updatedAt" | "supportedFields"
> & {
  supportedFields: VerifiedField[];
};
type Media = Omit<AcademyMedia, "academyId" | "createdAt" | "updatedAt">;
export type AcademySeed = Omit<Academy, "id" | "createdAt" | "updatedAt"> & {
  sources: Source[];
  media: Media[];
};

const verified = new Date("2026-12-15");
const ministry = "Ministry of Defence, Press Information Bureau";
const navy = "Indian Navy";
const ndaWebsite = "https://nda.nic.in/";
const afaWebsite = "https://careerairforce.gov.in/afa";
const inaWebsite = "https://indiannavy.gov.in/content/indian-naval-academy-0";

function source(
  id: string,
  publisher: string,
  title: string,
  url: string,
  supportedFields: VerifiedField[],
): Source {
  return {
    id,
    publisher,
    title,
    url,
    supportedFields,
    lastVerifiedAt: verified,
  };
}

export const academies: AcademySeed[] = [
  {
    name: "National Defence Academy",
    shortName: "NDA",
    slug: "national-defence-academy",
    location: "Khadakwasla, Pune, Maharashtra",
    services: ["ARMY", "NAVY", "AIR_FORCE"],
    establishedYear: null,
    shortDescription:
      "Army, Navy and Air Force cadets begin their training together at Khadakwasla.",
    description:
      "At Khadakwasla near Pune, the National Defence Academy brings cadets from all three services into a shared academic and military programme before they continue training with their respective services.",
    history:
      "The academy traces its origins to the Joint Services Wing, which began training in Dehradun in January 1949. The Khadakwasla campus was formally inaugurated in January 1955.",
    trainingOverview:
      "Cadets spend three years combining academic study with military and physical training. They then continue to their respective service academies for the next stage of training.",
    officialUrl: ndaWebsite,
    isPublished: true,
    displayOrder: 1,
    lastVerifiedAt: verified,
    sources: [
      source(
        "8536f1d2-c9ae-4cbf-96f7-c64efcda21a1",
        ministry,
        "Chiefs of the Army, Navy & Air Force visit National Defence Academy, Khadakwasla",
        "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1747873&lang=2&reg=48",
        [
          "name",
          "shortName",
          "location",
          "services",
          "shortDescription",
          "description",
          "history",
        ],
      ),
      source(
        "8536f1d2-c9ae-4cbf-96f7-c64efcda21a2",
        "National Defence Academy",
        "Joining instructions for Indian cadets, 153rd course",
        "https://nda.nic.in/docs/JOINING%20INSTRUCTION%20INDIAN%20CADETS%20153%20COURSE%20FINAL.pdf",
        [
          "name",
          "shortName",
          "location",
          "services",
          "description",
          "officialUrl",
        ],
      ),
      source(
        "8536f1d2-c9ae-4cbf-96f7-c64efcda21a3",
        ministry,
        "138th Course of National Defence Academy passes out on 30 May 2020",
        "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1628035&lang=2&reg=48",
        ["trainingOverview", "description"],
      ),
      source(
        "8536f1d2-c9ae-4cbf-96f7-c64efcda21a4",
        ministry,
        "Passing Out Parade of the 150th Course of the National Defence Academy",
        "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2263108&lang=2&reg=3",
        ["trainingOverview", "description"],
      ),
    ],
    media: [
      {
        id: "ac276bbb-2985-43b8-9ecb-a559e916d010",
        assetPath: "/images/authentic-defence/academies/sudan-block-640.webp",
        altText:
          "The dome and front façade of Sudan Block, seen from its landscaped forecourt.",
        caption: "Sudan Block at the National Defence Academy, Khadakwasla.",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:National_Defence_Academy_Sudan_Block.jpg",
        attribution:
          "Abhinavgarule; levels adjusted on Commons by Begoon; resized and encoded as WebP for SSB Diaries.",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        displayOrder: 1,
      },
    ],
  },
  {
    name: "Indian Military Academy",
    shortName: "IMA",
    slug: "indian-military-academy",
    location: "Dehradun, Uttarakhand",
    services: ["ARMY"],
    establishedYear: 1932,
    shortDescription:
      "Officer cadets prepare for commissions in the Indian Army at Dehradun.",
    description:
      "The Indian Military Academy in Dehradun trains officer cadets for the Indian Army. The academy also trains cadets from partner countries.",
    history:
      "The academy opened in 1932. Its first intake became known as the Pioneers. Chetwode Hall takes its name from the chairman of the committee that recommended establishing the academy in Dehradun.",
    trainingOverview:
      "The academy delivers pre-commission training for several routes into the Army, including regular and technical courses. Cadets mark completion with a passing-out parade.",
    officialUrl: null,
    isPublished: true,
    displayOrder: 2,
    lastVerifiedAt: verified,
    sources: [
      source(
        "8536f1d2-c9ae-4cbf-96f7-c64efcda21b1",
        "Indo-Tibetan Border Police",
        "Indian Military Academy",
        "https://www.itbpolice.nic.in/Home/DownloadPressRelease/2113#page=99",
        ["name", "shortName", "location", "establishedYear", "history"],
      ),
      source(
        "8536f1d2-c9ae-4cbf-96f7-c64efcda21b2",
        ministry,
        "Chief of the Army Staff reviews 157th Passing Out Parade at Indian Military Academy",
        "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2203550&lang=2&reg=48",
        [
          "name",
          "shortName",
          "location",
          "services",
          "shortDescription",
          "description",
          "trainingOverview",
        ],
      ),
    ],
    media: [
      {
        id: "ac276bbb-2985-43b8-9ecb-a559e916d020",
        assetPath: "/images/authentic-defence/academies/ima-2015-1000.webp",
        altText:
          "Admiral R. K. Dhowan reviews cadets at the Indian Military Academy passing-out parade.",
        caption:
          "Passing-out parade at the Indian Military Academy, Dehradun, June 2015.",
        sourceUrl:
          "https://commons.wikimedia.org/wiki/File:Admiral_RK_Dhowan_reviewing_the_Passing_Out_Parade_at_the_Indian_Military_Academy,_Dehradun_01.JPG",
        attribution:
          "Indian Navy, Government of India; resized and encoded as WebP for SSB Diaries.",
        license: "GODL-India",
        licenseUrl:
          "https://data.gov.in/sites/default/files/Gazette_Notification_OGDL.pdf",
        displayOrder: 1,
      },
    ],
  },
  {
    name: "Air Force Academy",
    shortName: "AFA",
    slug: "air-force-academy",
    location: "Dundigal, near Hyderabad, Telangana",
    services: ["AIR_FORCE"],
    establishedYear: 1971,
    shortDescription:
      "Future Indian Air Force officers train for flying and ground-duty roles at Dundigal.",
    description:
      "The Air Force Academy at Dundigal brings together officer trainees for the Indian Air Force’s flying and ground-duty branches.",
    history:
      "The academy was inaugurated at Dundigal in January 1971 as part of the expansion of the Air Force’s training infrastructure.",
    trainingOverview:
      "Trainees follow programmes for flying or for technical and non-technical ground duties. Alongside branch preparation, the academy develops service conduct through drill, sport and classroom work.",
    officialUrl: afaWebsite,
    isPublished: true,
    displayOrder: 3,
    lastVerifiedAt: verified,
    sources: [
      source(
        "8536f1d2-c9ae-4cbf-96f7-c64efcda21c1",
        "Indian Air Force",
        "Air Force Academy",
        afaWebsite,
        [
          "name",
          "shortName",
          "location",
          "services",
          "shortDescription",
          "description",
          "trainingOverview",
          "officialUrl",
        ],
      ),
      source(
        "8536f1d2-c9ae-4cbf-96f7-c64efcda21c2",
        ministry,
        "Indian Air Force 92nd Raising Day",
        "https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=153257&lang=1&reg=3",
        ["establishedYear", "history"],
      ),
      source(
        "8536f1d2-c9ae-4cbf-96f7-c64efcda21c3",
        ministry,
        "Raksha Mantri reviews Combined Graduation Parade of 217 Course at Air Force Academy, Dundigal",
        "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2272390&lang=1&reg=48",
        [
          "name",
          "shortName",
          "location",
          "services",
          "shortDescription",
          "description",
          "trainingOverview",
        ],
      ),
    ],
    media: [],
  },
  {
    name: "Officers Training Academy, Chennai",
    shortName: "OTA",
    slug: "officers-training-academy-chennai",
    location: "Chennai, Tamil Nadu",
    services: ["ARMY"],
    establishedYear: 1963,
    shortDescription:
      "Chennai’s Officers Training Academy prepares cadets for Short Service Commission in the Indian Army.",
    description:
      "The Chennai Officers Training Academy trains cadets for Short Service Commission in the Indian Army, including men and women.",
    history:
      "The institution opened as the Officers Training School in 1963 to prepare officers for emergency commissions. It began training cadets for Short Service Commission in 1965 and took its present name in 1988.",
    trainingOverview:
      "Cadets undertake military and physical preparation before commissioning. Technical and non-technical entry routes are represented in the academy’s pre-commission training.",
    officialUrl: null,
    isPublished: true,
    displayOrder: 4,
    lastVerifiedAt: verified,
    sources: [
      source(
        "8536f1d2-c9ae-4cbf-96f7-c64efcda21d1",
        "Ministry of Defence",
        "Annual Report 2007–08, Chapter 10: Training",
        "https://www.desw.gov.in/sites/default/files/AR-eng-2008.pdf#page=136",
        [
          "name",
          "shortName",
          "location",
          "services",
          "establishedYear",
          "shortDescription",
          "description",
          "history",
          "trainingOverview",
        ],
      ),
      source(
        "8536f1d2-c9ae-4cbf-96f7-c64efcda21d2",
        "Press Information Bureau, Chennai",
        "Combined Display at Officers Training Academy (OTA), Chennai",
        "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1871554&lang=2&reg=48",
        ["name", "shortName", "location", "trainingOverview", "description"],
      ),
    ],
    media: [],
  },
  {
    name: "Indian Naval Academy",
    shortName: "INA",
    slug: "indian-naval-academy",
    location: "Ezhimala, Kannur district, Kerala",
    services: ["NAVY"],
    establishedYear: 1969,
    shortDescription:
      "Future naval officers begin their training at Ezhimala on Kerala’s coast.",
    description:
      "The Indian Naval Academy at Ezhimala provides initial training for officers of the Indian Navy. Its permanent campus is in Kerala’s Kannur district.",
    history:
      "The Naval Academy began at a temporary site in Kochi in 1969 and moved to INS Mandovi in Goa in 1986. Its permanent campus at Ezhimala was inaugurated in January 2009.",
    trainingOverview:
      "The academy combines academic study with professional and physical development. Naval officer cadets follow entry-specific routes, including a B.Tech course.",
    officialUrl: inaWebsite,
    isPublished: true,
    displayOrder: 5,
    lastVerifiedAt: verified,
    sources: [
      source(
        "8536f1d2-c9ae-4cbf-96f7-c64efcda21e1",
        ministry,
        "President’s Colour Awarded to Indian Naval Academy",
        "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1592354&lang=2&reg=48",
        [
          "name",
          "shortName",
          "location",
          "services",
          "establishedYear",
          "history",
          "description",
        ],
      ),
      source(
        "8536f1d2-c9ae-4cbf-96f7-c64efcda21e2",
        ministry,
        "Prime Minister Inaugurates Indian Naval Academy",
        "https://www.pib.gov.in/newsite/erelcontent.aspx?lang=2&reg=3&relid=46467",
        ["location", "shortDescription", "description", "trainingOverview"],
      ),
      source(
        "8536f1d2-c9ae-4cbf-96f7-c64efcda21e3",
        navy,
        "Indian Naval Academy",
        inaWebsite,
        ["name", "officialUrl"],
      ),
      source(
        "8536f1d2-c9ae-4cbf-96f7-c64efcda21e4",
        navy,
        "Autumn Term 2025 – Passing Out Parade",
        "https://indiannavy.gov.in/content/autumn-term-2025-passing-out-parade",
        ["trainingOverview"],
      ),
    ],
    media: [],
  },
];
