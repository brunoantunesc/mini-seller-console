import { useState } from "react";
import { type Lead, type LeadStatus } from "../types";

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

type LeadDetailPanelProps = {
  lead: Lead;
  onClose: () => void;
  onSave: (updatedLead: Lead) => void;
  onConvert: (lead: Lead) => void;
};

export default function LeadDetailPanel({ lead, onClose, onSave, onConvert }: LeadDetailPanelProps) {
    const [email, setEmail] = useState(lead.email);
    const [status, setStatus] = useState(lead.status);
    const [error, setError] = useState<string>("");

  const handleSave = () => {
    if (!isValidEmail(email)) {
      setError("Invalid email format");
      return;
    }

    const updatedLead = { ...lead, email, status };
    onSave(updatedLead);
    onClose();
  };

  return (
    <div 
        className="fixed inset-0 flex justify-end"
        onClick={onClose}
    >
        <div className="bg-white w-full max-w-sm sm:w-96 p-6 relative my-4 rounded-lg shadow-lg" onClick={e => e.stopPropagation()}>
        <h2 className="text-xl font-bold mb-4 text-gray-500">Lead Details</h2>

        <div className="mb-4">
          <label className="block font-semibold mb-1 text-gray-500">Name</label>
          <p className="text-gray-500">{lead.name}</p>
        </div>
        
        <div className="mb-4">
          <label className="block font-semibold mb-1 text-gray-500">Company</label>
          <p className="text-gray-500">{lead.company}</p>
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-1 text-gray-500">Email</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 w-full text-gray-500"
          />
        </div>

        <div className="mb-4 text-gray-500">
          <label className="block font-semibold mb-1 text-gray-500">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as LeadStatus)}
            className="border border-gray-300 rounded-lg px-3 py-2 w-full"
          >
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="qualified">Qualified</option>
          </select>
        </div>

        {error && <p className="text-red-600 mb-2">{error}</p>}

        <button    
            onClick={() => {
                const updatedLead = { ...lead, email, status };
                onConvert(updatedLead);
                onClose();
            }}
            className="mt-4 px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700"
        >
            Convert Lead
        </button>

        <div className="flex mt-10 justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 cursor-pointer"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
