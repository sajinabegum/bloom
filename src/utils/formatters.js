export const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
};

export const formatXP = (xp) => {
  return xp >= 1000 ? `${(xp / 1000).toFixed(1)}k` : xp;
};