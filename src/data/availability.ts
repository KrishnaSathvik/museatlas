export type AvailabilityBadge = "Free to download" | "Preview" | "US only";
export const productAvailability: Record<string, AvailabilityBadge | undefined> = {
  wonder: "Preview",
  glimmer: "Free to download",
  "spark-open": "Free to download",
  charm: "US only",
};
