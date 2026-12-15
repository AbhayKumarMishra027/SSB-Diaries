import { photos } from "./photo-manifest";

export const services = {
  army: {
    name: "Army",
    theme: "Training in the mountains",
    hero: photos.auli,
    focus: [0.51, 0.44],
    atmosphere: [0.64, 0.73, 0.63],
    motion: 0.73,
    archive: [photos.parade, photos["ima-parade"], photos["sudan-block"]],
  },
  air: {
    name: "Air Force",
    theme: "From runway to formation",
    hero: photos.rafale,
    focus: [0.47, 0.5],
    atmosphere: [0.64, 0.74, 0.84],
    motion: 1,
    archive: [photos.trishul, photos.tejas, photos["red-flag"]],
  },
  navy: {
    name: "Navy",
    theme: "Carriers at sea",
    hero: photos.vikrant,
    focus: [0.52, 0.53],
    atmosphere: [0.49, 0.66, 0.79],
    motion: 0.82,
    archive: [photos.vikramaditya, photos.malabar, photos.alize],
  },
} as const;

export type Service = keyof typeof services;
export const serviceOrder = ["army", "air", "navy"] as const;
