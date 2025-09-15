import './App.css'
import { useEffect, useState } from "react";
import { loadOpportunities, convertLeadToOpportunity, saveOpportunities } from "./services/opportunityService";
import { loadLeads, updateLead, removeLead, saveLeads } from "./services/leadService";
import type { Lead, Opportunity } from "./features/types";
import LeadsList from "./features/leads/LeadsList";
import OpportunitiesList from './features/opportunities/OpportunitiesList';
import "./index.css";
import { simulateServerConvert } from './utils/simulateServerConvert';

function App() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    setOpportunities(loadOpportunities());
    setLeads(loadLeads());
  }, []);

  const handleSaveLead = (updatedLead: Lead) => {
    setLeads((prev) => updateLead(updatedLead, prev));
  };
  
  useEffect(() => {
      if (!errorMessage) return;
      const timer = setTimeout(() => setErrorMessage(null), 3000);
      return () => clearTimeout(timer);
    }, [errorMessage]);


  const handleConvertLead = (lead: Lead) => {
    const previousLeads = [...leads];
    const previousOpportunities = [...opportunities];
    
        
    setOpportunities((prev) => convertLeadToOpportunity(lead, prev));
    setLeads((prev) => removeLead(lead.id, prev));

    simulateServerConvert()
    .then(() => {
    })
    .catch(() => {
      setLeads(previousLeads);
      saveLeads(previousLeads);
      setOpportunities(previousOpportunities);
      saveOpportunities(previousOpportunities);
      setErrorMessage("Failed to convert lead. Changes reverted.");
    });
  };


  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow p-4">
        <h1 className="text-2xl font-bold text-gray-800">Mini Seller Console</h1>
      </header>

      <main className="p-4 w-full">
        <div className="max-w-screen-xl mx-auto">
          <LeadsList leads={leads} onConvert={handleConvertLead} onSave={handleSaveLead} />
          <OpportunitiesList opportunities={opportunities} />
        </div>

      {errorMessage && (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-6 py-3 rounded shadow-lg animate-fade-in-out">
          {errorMessage}
        </div>
      )}
      </main>
    </div>
  );
}

export default App

