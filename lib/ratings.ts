export const MIN_RATINGS_TO_DISPLAY = 10;

export function computeSummary(stars: number[]) {
  const count = stars.length;
  const distribution = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } as Record<
    number,
    number
  >;

  for (const starsValue of stars) {
    if (starsValue >= 1 && starsValue <= 5) {
      distribution[starsValue]++;
    }
  }

  const average = count
    ? Math.round((stars.reduce((sum, value) => sum + value, 0) / count) * 10) /
      10
    : 0;

  return {
    average,
    count,
    distribution,
    display: count >= MIN_RATINGS_TO_DISPLAY,
  };
}
