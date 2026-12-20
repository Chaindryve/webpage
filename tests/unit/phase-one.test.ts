import { describe, expect, it } from "vitest";
import { BUSINESS } from "../../config/business";
import { STORE_LINKS } from "../../config/links";

describe("Phase 1 configuration", () => {
  it("defines the store link shape", () => {
    expect(STORE_LINKS).toHaveProperty("appStore");
    expect(STORE_LINKS).toHaveProperty("googlePlay");
  });

  it("defines the business details shape", () => {
    expect(BUSINESS).toHaveProperty("legalName");
    expect(BUSINESS).toHaveProperty("privacyEmail");
  });
});
