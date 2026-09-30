export type ParticipationIntent = "business" | "investor" | "advisor";
export type ActingContext = "nile" | "personal" | "abc" | "advisor";

export type ProductView =
  | "cash-now" | "cash-ahead" | "strategic-outlook" | "revenue-leakage" | "recovery-plan" | "scenarios"
  | "actions" | "outcomes" | "data-health" | "business-profile" | "connections" | "members" | "advisors" | "advisor-home"
  | "investor-home" | "marketplace" | "market-business-profile" | "market-business-opportunity" | "market-investor-profile" | "market-investor-mandate"
  | "market-person-profile" | "market-saved" | "market-inbox" | "market-room" | "manage-opportunities" | "manage-mandates";

export type FocusFlow = null | "business-setup" | "investor-setup" | "advisor-setup" | "action-prepare" | "action-approve" | "action-execute"
  | "share-snapshot" | "publish-business-profile" | "connect-source" | "send-proposal" | "respond-mandate" | "create-opportunity" | "create-mandate";
