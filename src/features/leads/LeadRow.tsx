import type { Lead, LeadStatus } from "../types";

interface LeadRowProps {
  lead: Lead;
  striped?: boolean;
  statusColors?: Record<LeadStatus, string>;
  onClick: () => void;
}

export default function LeadRow({
  lead,
  striped,
  statusColors,
  onClick
}: LeadRowProps) {
  return (
    <tr
      onClick={onClick}
      className={`cursor-pointer transition-colors duration-200 ${
        striped ? "bg-gray-50" : "bg-white"
      } hover:bg-blue-50`}
    >
      <td className="px-4 py-3 truncate max-w-[150px] text-gray-800">{lead.id}</td>
      <td className="px-4 py-3 truncate max-w-[150px] text-gray-800">{lead.name}</td>
      <td className="px-4 py-3 truncate max-w-[150px] text-gray-800">{lead.company}</td>
      <td className="px-4 py-3 truncate max-w-[200px] text-gray-800">{lead.email}</td>
      <td className="px-4 py-3 font-semibold text-gray-700 whitespace-nowrap">
        {lead.score}
      </td>
      <td className="px-4 py-3">
        <span
          className={`inline-block px-2 py-1 rounded-full text-xs font-medium capitalize ${
            statusColors ? statusColors[lead.status] : "bg-gray-200 text-gray-800"
          }`}
        >
          {lead.status}
        </span>
      </td>
    </tr>
  );
}
