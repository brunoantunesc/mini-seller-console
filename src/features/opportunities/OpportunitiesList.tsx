import { useEffect, useState } from "react";
import type { Opportunity } from "../types";

const stageColors: Record<string, string> = {
  "prospecting": "bg-blue-100 text-blue-800",
  "negotiation": "bg-yellow-100 text-yellow-800",
  "closed won": "bg-green-100 text-green-800",
  "closed lost": "bg-red-100 text-red-800",
};

type OpportunitiesListProps = {
  opportunities: Opportunity[];
};

export default function OpportunitiesList({ opportunities }: OpportunitiesListProps) {
  const [loading, setLoading] = useState(true);
  const [displayedOpps, setDisplayedOpps] = useState<Opportunity[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 10;

  const totalPages = Math.ceil(opportunities.length / pageSize);

  useEffect(() => {
    setLoading(true);
    const timeout = setTimeout(() => {
      const start = (currentPage - 1) * pageSize;
      const end = start + pageSize;
      setDisplayedOpps(opportunities.slice(start, end));
      setLoading(false);
    }, 300);

    return () => clearTimeout(timeout);
  }, [opportunities, currentPage]);

  return (
    <div className="w-full mt-8">
    <h2 className="text-2xl font-bold mb-4 text-gray-800">Opportunities</h2>

    <div className="overflow-x-auto w-full">
      <table className="min-w-[600px] sm:min-w-full divide-y divide-gray-200 border rounded-lg shadow-sm">
        <thead className="bg-green-50">
          <tr>
            <th className="px-4 py-2 text-sm font-semibold text-gray-700 text-center">ID</th>
            <th className="px-4 py-2 text-sm font-semibold text-gray-700 text-center">Name</th>
            <th className="px-4 py-2 text-sm font-semibold text-gray-700 text-center">Stage</th>
            <th className="px-4 py-2 text-sm font-semibold text-gray-700 text-center">Amount</th>
            <th className="px-4 py-2 text-sm font-semibold text-gray-700 text-center">Account</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {loading ? (
            <tr>
              <td colSpan={6} className="px-4 py-6 text-center">
                <div className="flex justify-center items-center">
                  <div className="w-8 h-8 border-4 border-green-300 border-t-green-600 rounded-full animate-spin"></div>
                  <span className="ml-2 text-gray-500">Loading...</span>
                </div>
              </td>
            </tr>
          ) : displayedOpps.length > 0 ? (
            displayedOpps.map((opp) => (
              <tr key={opp.id}>
                <td className="px-4 py-2 text-center text-gray-700">{opp.id}</td>
                <td className="px-4 py-2 text-center text-gray-700">{opp.name}</td>
                <td className="px-4 py-2 text-center">
                  <span className={`px-2 py-1 rounded-full text-sm font-semibold capitalize ${stageColors[opp.stage] || "bg-gray-100 text-gray-700"}`}>
                    {opp.stage}
                  </span>
                </td>
                <td className="px-4 py-2 text-center text-gray-700">{opp.amount ?? "-"}</td>
                <td className="px-4 py-2 text-center text-gray-700">{opp.accountName}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6} className="px-4 py-6 text-center text-gray-500 italic">
                No opportunities yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <div className="flex justify-between items-center mt-4">
        <button
          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          disabled={currentPage === 1 || loading}
          className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:opacity-50 cursor-pointer"
        >
          Previous
        </button>

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          disabled={currentPage === totalPages || loading}
          className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300 disabled:opacity-50 cursor-pointer"
        >
          Next
        </button>
      </div>
    </div>
    </div>
  );
}
