import { describe, expect, it } from "vitest";
import { computeSummary, MIN_RATINGS_TO_DISPLAY } from "../../lib/ratings";

describe("computeSummary", () => {
  it("computes an average, distribution, and display threshold", () => {
    expect(computeSummary([5, 4, 4, 3])).toEqual({
      average: 4,
      count: 4,
      distribution: { 1: 0, 2: 0, 3: 1, 4: 2, 5: 1 },
      display: false,
    });
  });

  it("returns an empty summary", () => {
    expect(computeSummary([])).toEqual({
      average: 0,
      count: 0,
      distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
      display: false,
    });
  });

  it("rounds averages to one decimal place", () => {
    expect(computeSummary([5, 4, 4, 4, 3]).average).toBe(4);
  });

  it("displays only when the minimum threshold is reached", () => {
    const stars = Array.from({ length: MIN_RATINGS_TO_DISPLAY }, () => 5);
    expect(computeSummary(stars).display).toBe(true);
  });
});
