// services/leadService.ts
import type { Lead } from "../features/types";
import leadsData from "../features/leads/leads.json";

export function loadLeads(): Lead[] {
  try {
    const saved = localStorage.getItem("msc_leads");
    if (saved) return JSON.parse(saved);
    localStorage.setItem("msc_leads", JSON.stringify(leadsData));
    return leadsData as Lead[];
  } catch {
    return leadsData as Lead[];
  }
}

export function saveLeads(leads: Lead[]): void {
  try {
    localStorage.setItem("msc_leads", JSON.stringify(leads));
  } catch {}
}

export function updateLead(updatedLead: Lead, existing: Lead[]): Lead[] {
  const newLeads = existing.map((l) => (l.id === updatedLead.id ? updatedLead : l));
  saveLeads(newLeads);
  return newLeads;
}

export function removeLead(leadId: number, existing: Lead[]): Lead[] {
  const newLeads = existing.filter((l) => l.id !== leadId);
  saveLeads(newLeads);
  return newLeads;
}
