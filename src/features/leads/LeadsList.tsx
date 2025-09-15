import { useState, useMemo, useEffect } from "react";
import LeadRow from "./LeadRow";
import type { Lead, LeadStatus } from "../types";
import LeadDetailPanel from "./LeadDetailPanel";

type SortBy = "score_desc" | "score_asc";

const statusColors: Record<LeadStatus, string> = {
  new: "bg-blue-100 text-blue-800",
  contacted: "bg-yellow-100 text-yellow-800",
  qualified: "bg-green-100 text-green-800",
};

type LeadListProps = {
  leads: Lead[];
  onConvert: (lead: Lead) => void;
  onSave: (lead: Lead) => void;
};

export default function LeadsList({ leads, onSave, onConvert }: LeadListProps) {
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const pageSize = 10;
  const [paginatedLeads, setPaginatedLeads] = useState<Lead[]>([]);
  const [loadingPage, setLoadingPage] = useState<boolean>(false);

  const [currentPage, setCurrentPage] = useState<number>(() => {
  if (typeof window !== "undefined") {
    const saved = parseInt(localStorage.getItem("msc_currentPage") || "1", 10);
      return isNaN(saved) ? 1 : saved;
    }
    return 1;
  });
  

  useEffect(() => {
  try {
    localStorage.setItem("msc_currentPage", currentPage.toString());
  } catch {}
  }, [currentPage]);

  const [sortBy, setSortBy] = useState<SortBy>(() => {
    try {
      return (localStorage.getItem("msc_sort") as SortBy) || "score_desc";
    } catch {
      return "score_desc";
    }
  });

  const [search, setSearch] = useState<string>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("msc_search") || "";
    }
    return "";
  });

  useEffect(() => {
    try {
      localStorage.setItem("msc_search", search);
    } catch {}
  }, [search]);

  const [statusFilter, setStatusFilter] = useState<string>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("msc_statusFilter") || "";
      return saved;
    }
    return "";
  });

  useEffect(() => {
  try {
    localStorage.setItem("msc_statusFilter", statusFilter);
  } catch {}
  }, [statusFilter]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, statusFilter]);

  useEffect(() => {
    try {
      localStorage.setItem("msc_sort", sortBy);
    } catch {}
  }, [sortBy]);

  const displayedLeads = useMemo(() => {
    const q = search.trim().toLowerCase();

    let out = leads.filter((lead) => {
      const matchText =
        lead.name.toLowerCase().includes(q) ||
        lead.company.toLowerCase().includes(q);
      const matchStatus = statusFilter ? lead.status === statusFilter : true;
      return matchText && matchStatus;
    });

    out.sort((a, b) => {
      if (sortBy === "score_desc") return b.score - a.score;
      return a.score - b.score;
    });

    return out;
  }, [leads, search, statusFilter, sortBy]);

      
  useEffect(() => {
    setLoadingPage(true);
    const timeout = setTimeout(() => {
      const start = (currentPage - 1) * pageSize;
      const end = start + pageSize;
      setPaginatedLeads(displayedLeads.slice(start, end));
      setLoadingPage(false);
    }, 300);

    return () => clearTimeout(timeout);
  }, [currentPage, displayedLeads]);

  return (
    <div className="w-full">
    <h2 className="text-2xl font-bold mb-4 text-gray-800">Leads</h2>

    <div className="flex flex-col sm:flex-row gap-4 mb-6 text-gray-800">
        <input
            type="text"
            placeholder="Search by name or company"
            className="border border-gray-300 rounded-lg px-4 py-2 flex-1 shadow-sm focus:ring-2 focus:ring-blue-300 focus:outline-none text-gray-800"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
        />

        <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 shadow-sm focus:ring-2 focus:ring-blue-300 focus:outline-none flex-none sm:w-40"
        >
            <option value="">All Status</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="qualified">Qualified</option>
        </select>
    </div>

      <div className="overflow-x-auto w-full">
        <table className="min-w-[600px] sm:min-w-full divide-y divide-gray-200 border rounded-lg shadow-sm">
          <thead className="bg-blue-50">
            <tr>
              <th className="px-4 py-2 text-center text-sm font-semibold text-gray-700">
                ID
              </th>
              <th className="px-4 py-2 text-center text-sm font-semibold text-gray-700">
                Name
              </th>
              <th className="px-4 py-2 text-center text-sm font-semibold text-gray-700">
                Company
              </th>
              <th className="px-4 py-2 text-center text-sm font-semibold text-gray-700">
                Email
              </th>
              <th onClick={() => setSortBy(sortBy === 'score_desc' ? 'score_asc' : 'score_desc')} className="px-4 py-2 text-center text-sm font-semibold text-gray-700 cursor-pointer">
                Score
              </th>
              <th className="px-4 py-2 text-center text-sm font-semibold text-gray-700">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {loadingPage ? (
                <tr>
                  <td colSpan={6} className="px-4 py-6 text-center">
                    <div className="flex justify-center items-center">
                      <div className="w-8 h-8 border-4 border-blue-300 border-t-blue-600 rounded-full animate-spin"></div>
                      <span className="ml-2 text-gray-500">Loading...</span>
                    </div>
                  </td>
                </tr>
              ) : paginatedLeads.length > 0 ? (
              paginatedLeads.map((lead, idx) => (
                <LeadRow
                  key={lead.id}
                  lead={lead}
                  striped={idx % 2 === 0}
                  statusColors={statusColors}
                  onClick={() => setSelectedLead(lead)}
                />
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-gray-500 italic">
                  No leads found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="flex justify-between items-center mt-4">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1 || loadingPage}
            className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:opacity-50 cursor-pointer"
          >
            Previous
          </button>

          <span>
            Page {currentPage} of {Math.ceil(displayedLeads.length / pageSize)}
          </span>

          <button
            onClick={() =>
              setCurrentPage((p) =>
                Math.min(Math.ceil(displayedLeads.length / pageSize), p + 1)
              )
            }
            disabled={currentPage === Math.ceil(displayedLeads.length / pageSize) || loadingPage}
            className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:opacity-50 cursor-pointer"
          >
            Next
          </button>
        </div>

        {selectedLead && (
          <LeadDetailPanel
            lead={selectedLead}
            onClose={() => setSelectedLead(null)}
            onSave={onSave}
            onConvert={onConvert}
          />
        )}
      </div>
    </div>
  );
}
