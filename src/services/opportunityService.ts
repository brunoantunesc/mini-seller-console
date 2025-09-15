import type { Lead, Opportunity } from "../features/types";

export function loadOpportunities(): Opportunity[] {
  try {
    const saved = localStorage.getItem("msc_opportunities");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function saveOpportunities(opportunities: Opportunity[]): void {
  try {
    localStorage.setItem("msc_opportunities", JSON.stringify(opportunities));
  } catch {}
}

export function convertLeadToOpportunity(
  lead: Lead,
  existing: Opportunity[]
): Opportunity[] {
  const newOpp: Opportunity = {
    id: existing.length + 1,
    name: lead.name,
    stage: "prospecting",
    accountName: lead.company,
    amount: undefined,
  };

  const updated = [...existing, newOpp];
  saveOpportunities(updated);
  return updated;
}
