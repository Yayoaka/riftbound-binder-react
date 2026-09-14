const RARITY_SLUGS = {
  "Commune": "commune",
  "Peu commune": "peu-commune",
  "Rare": "rare",
  "Épique": "epique",
  "Showcase": "showcase",
};

export function rarityClass(rarity) {
  if (!rarity) return "rarity-default";

  const slug =
    RARITY_SLUGS[rarity] ??
    rarity
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/\s+/g, "-");

  return `rarity-${slug}`;
}
