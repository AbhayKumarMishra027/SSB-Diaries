export interface Photo {
  id: string;
  collection: string;
  subject: string;
  author: string;
  source: string;
  origin: string;
  licence: { name: string; url: string; terms: string };
  modifications: string;
  variants: readonly { path: string; width: number; height: number }[];
}

const licences = {
  "CC BY 2.0": {
    name: "CC BY 2.0",
    url: "https://creativecommons.org/licenses/by/2.0/",
    terms:
      "Commercial reuse and adaptations allowed with credit, source and licence. No endorsement.",
  },
  "GODL-India": {
    name: "GODL-India",
    url: "https://data.gov.in/sites/default/files/Gazette_Notification_OGDL.pdf",
    terms:
      "Commercial reuse and adaptations allowed with explicit source, provider and licence credit. No endorsement or separate use of excluded insignia.",
  },
  "U.S. public domain": {
    name: "U.S. public domain",
    url: "https://www.dvidshub.net/about/copyright",
    terms:
      "Official U.S. government work, public domain in the United States. Credit and non-endorsement notice are displayed. Review distinct U.S. markings before use in an advertising campaign.",
  },
  "CC BY-SA 4.0": {
    name: "CC BY-SA 4.0",
    url: "https://creativecommons.org/licenses/by-sa/4.0/",
    terms:
      "Commercial reuse and adaptations allowed. Retain credit and disclose changes. The derivative photo files remain CC BY-SA 4.0.",
  },
  "CC0 1.0": {
    name: "CC0 1.0",
    url: "https://creativecommons.org/publicdomain/zero/1.0/",
    terms:
      "Commercial reuse and modification permitted without mandatory credit. Photographer credited voluntarily.",
  },
} as const;

export const photos = {
  parade: {
    id: "parade",
    collection: "army",
    subject: "Parachute Regiment at the 2009 Republic Day Parade",
    author: "B. M. Meena / Press Information Bureau, Government of India",
    source:
      "https://commons.wikimedia.org/wiki/File:Indian_soldiers_at_the_Republic_day_parade.jpg",
    origin: "https://pib.nic.in/newsite/photo.aspx?photoid=21725",
    variants: [
      {
        path: "/images/authentic-defence/army/parade-640.webp",
        width: 640,
        height: 389,
      },
      {
        path: "/images/authentic-defence/army/parade-1400.webp",
        width: 1400,
        height: 851,
      },
    ],
    licence: licences["GODL-India"],
    modifications:
      "Resized and encoded as WebP. Full frame retained for gallery display.",
  },
  auli: {
    id: "auli",
    collection: "army",
    subject: "Indian and U.S. Army opening ceremony at Auli",
    author: "Maj. Ian M. Roth / U.S. Army",
    source:
      "https://commons.wikimedia.org/wiki/File:U_S_%2C_Indian_armies_mark_opening_of_Exercise_Yudh_Abhyas_2026_(9937124).jpg",
    origin: "https://www.dvidshub.net/search?q=260914-A-IR889-2226",
    variants: [
      {
        path: "/images/authentic-defence/army/auli-640.webp",
        width: 640,
        height: 360,
      },
      {
        path: "/images/authentic-defence/army/auli-900.webp",
        width: 900,
        height: 506,
      },
      {
        path: "/images/authentic-defence/army/auli-1400.webp",
        width: 1400,
        height: 788,
      },
    ],
    licence: licences["U.S. public domain"],
    modifications:
      "Resized and encoded as WebP. The hero additionally uses a viewport crop and restrained display grade.",
  },
  "sudan-block": {
    id: "sudan-block",
    collection: "academies",
    subject: "Sudan Block, National Defence Academy",
    author: "Abhinavgarule; levels adjusted on Commons by Begoon",
    source:
      "https://commons.wikimedia.org/wiki/File:National_Defence_Academy_Sudan_Block.jpg",
    origin:
      "https://commons.wikimedia.org/wiki/File:National_Defence_Academy_Sudan_Block.jpg",
    variants: [
      {
        path: "/images/authentic-defence/academies/sudan-block-640.webp",
        width: 640,
        height: 640,
      },
    ],
    licence: licences["CC BY-SA 4.0"],
    modifications:
      "Resized and encoded as WebP. Full frame retained for gallery display.",
  },
  rafale: {
    id: "rafale",
    collection: "air-force",
    subject: "Indian Air Force Rafale RB‑002 at Bordeaux–Mérignac",
    author: "Dylan Agbagni",
    source:
      "https://commons.wikimedia.org/wiki/File:Indian_Air_Force_Rafale.jpg",
    origin: "https://www.flickr.com/photos/dylan33/49519780578/",
    variants: [
      {
        path: "/images/authentic-defence/air-force/rafale-640.webp",
        width: 640,
        height: 426,
      },
      {
        path: "/images/authentic-defence/air-force/rafale-900.webp",
        width: 900,
        height: 600,
      },
      {
        path: "/images/authentic-defence/air-force/rafale-1400.webp",
        width: 1400,
        height: 933,
      },
    ],
    licence: licences["CC0 1.0"],
    modifications:
      "Resized and encoded as WebP. The hero additionally uses a viewport crop and restrained display grade.",
  },
  trishul: {
    id: "trishul",
    collection: "air-force",
    subject: "Indian Air Force Su‑30MKI Trishul formation, Republic Day 2009",
    author:
      "Ministry of Defence / Press Information Bureau, Government of India",
    source:
      "https://commons.wikimedia.org/wiki/File:Su-30_MKI_Trishul_formation.jpg",
    origin: "https://archive.pib.gov.in/archive2/photoright.aspx?phid=21737",
    variants: [
      {
        path: "/images/authentic-defence/air-force/trishul-640.webp",
        width: 640,
        height: 405,
      },
      {
        path: "/images/authentic-defence/air-force/trishul-1400.webp",
        width: 1400,
        height: 886,
      },
    ],
    licence: licences["GODL-India"],
    modifications:
      "Resized and encoded as WebP. Full frame retained for gallery display.",
  },
  tejas: {
    id: "tejas",
    collection: "air-force",
    subject: "HAL Tejas flying at Aero India 2011",
    author: "V. K. Singh / Ministry of Defence, Government of India",
    source:
      "https://commons.wikimedia.org/wiki/File:HAL_Tejas_performing_at_Aero_India_2011.jpg",
    origin: "https://archive.pib.gov.in/archive2/photoright.aspx?phid=33686",
    variants: [
      {
        path: "/images/authentic-defence/air-force/tejas-640.webp",
        width: 640,
        height: 400,
      },
      {
        path: "/images/authentic-defence/air-force/tejas-1400.webp",
        width: 1400,
        height: 875,
      },
    ],
    licence: licences["GODL-India"],
    modifications:
      "Resized and encoded as WebP. Full frame retained for gallery display.",
  },
  vikramaditya: {
    id: "vikramaditya",
    collection: "navy",
    subject: "INS Vikramaditya at sea during Malabar 2020",
    author:
      "Mass Communication Specialist 3rd Class Dalton Reidhead / U.S. Navy",
    source:
      "https://commons.wikimedia.org/wiki/File:INS_Vikramaditya_(R_33)_steams_in_formation_while_participating_in_Malabar_2020_(2).jpg",
    origin: "https://www.navy.mil/Resources/Photo-Gallery/igphoto/2002536987/",
    variants: [
      {
        path: "/images/authentic-defence/navy/vikramaditya-640.webp",
        width: 640,
        height: 281,
      },
      {
        path: "/images/authentic-defence/navy/vikramaditya-1400.webp",
        width: 1400,
        height: 615,
      },
    ],
    licence: licences["U.S. public domain"],
    modifications:
      "Resized and encoded as WebP. Full frame retained for gallery display.",
  },
  vikrant: {
    id: "vikrant",
    collection: "navy",
    subject: "INS Vikrant at Visakhapatnam, 2024",
    author: "Drashokk; denoised on Commons by I.Mahesh",
    source: "https://commons.wikimedia.org/wiki/File:Aircraft_Carrier.jpg",
    origin: "https://commons.wikimedia.org/wiki/File:Aircraft_Carrier.jpg",
    variants: [
      {
        path: "/images/authentic-defence/navy/vikrant-640.webp",
        width: 640,
        height: 427,
      },
      {
        path: "/images/authentic-defence/navy/vikrant-900.webp",
        width: 900,
        height: 600,
      },
      {
        path: "/images/authentic-defence/navy/vikrant-1400.webp",
        width: 1400,
        height: 933,
      },
    ],
    licence: licences["CC BY-SA 4.0"],
    modifications:
      "Resized and encoded as WebP. The hero additionally uses a viewport crop and restrained display grade.",
  },
  alize: {
    id: "alize",
    collection: "navy",
    subject: "An Alizé launches from the original INS Vikrant, 1971",
    author: "Indian Navy; rotation and contrast adjusted on Commons by Esquilo",
    source:
      "https://commons.wikimedia.org/wiki/File:INS_Vikrant_(R11)_launches_an_Alize_aircraft_during_Indo-Pakistani_War_of_1971.jpg",
    origin: "http://indiannavy.nic.in/sites/default/files/8_evol7.jpg",
    variants: [
      {
        path: "/images/authentic-defence/navy/alize-640.webp",
        width: 640,
        height: 456,
      },
      {
        path: "/images/authentic-defence/navy/alize-924.webp",
        width: 924,
        height: 658,
      },
    ],
    licence: licences["GODL-India"],
    modifications:
      "Resized and encoded as WebP. Full frame retained for gallery display.",
  },
  "red-flag": {
    id: "red-flag",
    collection: "air-force",
    subject:
      "Indian Air Force Il‑78 and Su‑30 with U.S. aircraft over the Rockies during Red Flag 2008",
    author:
      "Ministry of Defence / Press Information Bureau, Government of India",
    source:
      "https://commons.wikimedia.org/wiki/File:IAF_IL-78_flying_alongside_F-16_and_F-15_of_USAF_and_Su_30_over_the_Rockies_in_US_during_exercise_Red_Flag_on_20_Aug_08_(US)_21_Aug_08_(India).jpg",
    origin: "https://pib.nic.in/newsite/photo.aspx?photoid=19060",
    variants: [
      {
        path: "/images/authentic-defence/air-force/red-flag-640.webp",
        width: 640,
        height: 427,
      },
      {
        path: "/images/authentic-defence/air-force/red-flag-1050.webp",
        width: 1050,
        height: 700,
      },
    ],
    licence: licences["GODL-India"],
    modifications:
      "Resized and encoded as WebP. Full frame retained for gallery display.",
  },
  "ima-parade": {
    id: "ima-parade",
    collection: "academies",
    subject: "Indian Military Academy passing-out parade at Dehradun, 2015",
    author: "Indian Navy",
    source:
      "https://commons.wikimedia.org/wiki/File:Admiral_RK_Dhowan_reviewing_the_Passing_Out_Parade_at_the_Indian_Military_Academy%2C_Dehradun_01.JPG",
    origin:
      "http://indiannavy.nic.in/news-events/cns-reviewed-passing-out-parade-indian-military-academy-dehradun",
    variants: [
      {
        path: "/images/authentic-defence/academies/ima-2015-640.webp",
        width: 640,
        height: 426,
      },
      {
        path: "/images/authentic-defence/academies/ima-2015-1000.webp",
        width: 1000,
        height: 665,
      },
    ],
    modifications:
      "Resized and encoded as WebP. Full frame retained for gallery display.",
    licence: licences["GODL-India"],
  },
  malabar: {
    id: "malabar",
    collection: "navy",
    subject:
      "Indian, Australian, Japanese and U.S. ships in formation during Malabar 2020",
    author:
      "Mass Communication Specialist 3rd Class Elliot Schaudt / U.S. Navy",
    source:
      "https://commons.wikimedia.org/wiki/File:Ships_from_the_Royal_Australian_Navy%2C_Indian_navy%2C_Japan_Maritime_Self-Defense_Force_and_the_United_States_Navy_participate_in_Malabar_2020.jpg",
    origin: "https://www.flickr.com/photos/usnavy/50613870887/",
    variants: [
      {
        path: "/images/authentic-defence/navy/malabar-640.webp",
        width: 640,
        height: 352,
      },
      {
        path: "/images/authentic-defence/navy/malabar-1400.webp",
        width: 1400,
        height: 769,
      },
    ],
    modifications:
      "Resized and encoded as WebP. Full frame retained for gallery display.",
    licence: licences["CC BY 2.0"],
  },
} as const satisfies Record<string, Photo>;
