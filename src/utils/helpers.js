export const getPlantStageByXP = (xp) => {
  if (xp < 100) return { stage: "SEED", emoji: "🌱" };
  if (xp < 300) return { stage: "SPROUT", emoji: "🌿" };
  if (xp < 700) return { stage: "BLOOMING", emoji: "🌷" };
  if (xp < 1500) return { stage: "FLOWERING", emoji: "🌸" };
  return { stage: "FULL_BLOOM", emoji: "🌻" };
};

export const calculateLevel = (xp) => Math.floor(xp / 100) + 1;