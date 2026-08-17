export const PLAN_IDS = ["STARTER", "GROWTH", "SCALE"] as const;

export type PlanId = (typeof PLAN_IDS)[number];

/**
 * Catalog prices. Never invent a fourth price.
 * Cents only — format at the edge with formatUsd.
 */
export const PLAN_PRICE_CENTS: Record<PlanId, number> = {
  STARTER: 4900,
  GROWTH: 9900,
  SCALE: 24900,
};

export const PLAN_LABEL: Record<PlanId, string> = {
  STARTER: "Starter",
  GROWTH: "Growth",
  SCALE: "Scale",
};

export function isPlanId(value: string): value is PlanId {
  return (PLAN_IDS as readonly string[]).includes(value);
}

export function planPriceCents(plan: string): number {
  if (!isPlanId(plan)) {
    throw new Error(`Unknown plan "${plan}". Catalog is ${catalogSummary()}.`);
  }
  return PLAN_PRICE_CENTS[plan];
}

/** "Starter $49, Growth $99, Scale $249" — copy that quotes prices reads this, never literals. */
export function catalogSummary(): string {
  return PLAN_IDS.map((id) => `${PLAN_LABEL[id]} $${PLAN_PRICE_CENTS[id] / 100}`).join(", ");
}

export function planLabel(plan: string): string {
  if (!isPlanId(plan)) {
    throw new Error(`Unknown plan "${plan}".`);
  }
  return PLAN_LABEL[plan];
}
