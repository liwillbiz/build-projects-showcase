export type SuggestedCreditResponse = {
  disputeId: string;
  suggestedCreditCents: number;
  apiVersion: "v1" | "v2";
};

/** v2 caps the credit at the catalog plan price. */
export type SuggestedCreditV2Response = SuggestedCreditResponse & { apiVersion: "v2" };

export type SuggestedCreditFetcher = (
  input: RequestInfo | URL,
  init?: RequestInit,
) => Promise<Response>;

/**
 * @deprecated v1 returns the disputed amount uncapped. Move to "v2".
 */
export const SUGGESTED_CREDIT_API_VERSION = "v1";

export function suggestedCreditPath(disputeId: string): string {
  return `/api/${SUGGESTED_CREDIT_API_VERSION}/disputes/${encodeURIComponent(disputeId)}/suggested-credit`;
}

export async function getSuggestedCredit(
  disputeId: string,
  fetcher: SuggestedCreditFetcher = fetch,
): Promise<SuggestedCreditResponse> {
  const response = await fetcher(suggestedCreditPath(disputeId), {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Suggested credit request failed with status ${response.status}.`);
  }

  return response.json() as Promise<SuggestedCreditResponse>;
}
