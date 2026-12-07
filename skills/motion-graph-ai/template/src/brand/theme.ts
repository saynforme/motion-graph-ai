// Brand tokens: the ONLY file to edit when starting a new niche (see docs/brand.md).
// Roles, not colours: keep the names, change the hex values. Rules: reference/motion-fundamentals.md.
export const BRAND = {
  name: "Your Brand",
  /** handle shown on the end card when no logo file is present */
  handle: "@yourbrand",
};

export const FONT = "Lato, sans-serif";

export const ILLU = {
  // core identity
  primary: "#1738D5", // "us": main character, main team, main background (60%)
  primaryMid: "#1530B8", // shade of primary for sleeves / sofa sides
  primaryDeep: "#0E237F", // shadows and night backgrounds inside primary scenes
  primarySoft: "#99BCFF", // light tint: info, motion, sweat drops
  mist: "#E8EBF7", // light surfaces
  ink: "#0B1024", // depth, floors, silhouettes, text on light
  paper: "#F8F7F3", // explainer backgrounds, text on dark
  focus: "#D7FF52", // ONE focus point per frame (key word, LED). Never a large area.
  // warm support: the opponent, danger, emotion, light sources
  warm: "#FF6B4A",
  warmShade: "#C94A33",
  light: "#FFC145",
  lightShade: "#D9962A",
  // functional (e.g. a pitch, grass, a table): rename freely for your niche
  field: "#1FA36A",
  fieldShade: "#14794D",
  skin: ["#F2B48C", "#C98A62", "#8D5A3B"] as const,
  skinShade: ["#D9906A", "#A86C48", "#6B4129"] as const,
} as const;
