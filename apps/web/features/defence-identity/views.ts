export const views = {
  army: {
    name: "Army",
    place: "The parade ground",
    description: "First light on a ceremonial ground and the academy gates.",
    poster: "/images/defence-identity/parade-ground.webp",
  },
  air: {
    name: "Air Force",
    place: "The training airfield",
    description:
      "An unmarked trainer beside a runway, with a formation overhead.",
    poster: "/images/defence-identity/training-airfield.webp",
  },
  navy: {
    name: "Navy",
    place: "The training harbour",
    description: "A training vessel alongside a stone quay at first light.",
    poster: "/images/defence-identity/training-harbour.webp",
  },
} as const;

export type ServiceView = keyof typeof views;
export const serviceViews = ["army", "air", "navy"] as const;
