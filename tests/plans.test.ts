import { describe, expect, it } from "vitest";
import { PLAN_PRICE_CENTS, catalogSummary, planLabel, planPriceCents } from "@/lib/plans";

describe("plan catalog", () => {
  it("exposes only the three catalog prices", () => {
    expect(PLAN_PRICE_CENTS).toEqual({
      STARTER: 4900,
      GROWTH: 9900,
      SCALE: 24900,
    });
  });

  it("labels plans without mentioning a made-up tier", () => {
    expect(planLabel("STARTER")).toBe("Starter");
    expect(planPriceCents("GROWTH")).toBe(9900);
  });

  it("refuses unknown plans instead of inventing a price", () => {
    expect(() => planPriceCents("ENTERPRISE")).toThrow(/Unknown plan/);
  });

  it("builds price copy from the catalog", () => {
    expect(catalogSummary()).toBe("Starter $49, Growth $99, Scale $249");
  });
});
