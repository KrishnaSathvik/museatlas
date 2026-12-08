// Only states supported by the guide's existing source review.
export type AvailabilityBadge = "Open weights" | "Preview" | "US only";
export const productAvailability: Record<string, AvailabilityBadge | undefined> = {
  wonder: "Preview",
  glimmer: "Open weights",
  "spark-open": "Open weights",
  video: "Preview",
  charm: "US only",
};
export const useCaseAvailability: Record<string, "Announced" | undefined> = {};
