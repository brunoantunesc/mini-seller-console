export type LeadStatus = "new" | "contacted" | "qualified";
export type OpportunityStage = "prospecting" | "proposal" | "won" | "lost";


export interface Lead {
  id: number;
  name: string;
  company: string;
  email: string;
  source: string;
  score: number;
  status: LeadStatus;
}

export interface Opportunity {
  id: number;
  name: string;
  stage: OpportunityStage;
  amount?: number;
  accountName: string;
}