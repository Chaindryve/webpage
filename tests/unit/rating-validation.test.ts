import { describe, expect, it } from "vitest";
import { ratingSchema } from "../../lib/validation";

const validRating = {
  stars: 5,
  consent: true,
};

describe("ratingSchema", () => {
  it("accepts valid input", () => {
    expect(ratingSchema.parse(validRating)).toMatchObject({
      stars: 5,
      consent: true,
      publicConsent: false,
    });
  });

  it("rejects missing consent", () => {
    expect(ratingSchema.safeParse({ stars: 5 }).success).toBe(false);
  });

  it("rejects invalid star values", () => {
    expect(ratingSchema.safeParse({ ...validRating, stars: 6 }).success).toBe(
      false,
    );
  });

  it("rejects text over configured limits", () => {
    expect(
      ratingSchema.safeParse({
        ...validRating,
        comment: "x".repeat(1001),
      }).success,
    ).toBe(false);
  });

  it("rejects a filled honeypot", () => {
    expect(
      ratingSchema.safeParse({
        ...validRating,
        website: "spam",
      }).success,
    ).toBe(false);
  });
});
