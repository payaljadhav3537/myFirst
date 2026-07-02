import { useState } from "react";
import { Filter, Download, ArrowUpDown, ChevronLeft, ChevronRight, Plus, Search } from "lucide-react";
import { Ticket, TicketPriority, TicketStatus } from "../types";

interface TicketQueueViewProps {
  tickets: Ticket[];
  onViewTicket: (ticketId: string) => void;
  onOpenNewTicket: () => void;
  searchQuery: string;
}

export default function TicketQueueView({ tickets, onViewTicket, onOpenNewTicket, searchQuery }: TicketQueueViewProps) {
  // Filter states
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [agentFilter, setAgentFilter] = useState<string>("all");
  const [localSearch, setLocalSearch] = useState<string>("");

  // Pagination states
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 8;

  // Combine filters and search
  const filteredTickets = tickets.filter((ticket) => {
    // Status Filter
    if (statusFilter !== "all" && ticket.status !== statusFilter) return false;

    // Priority Filter
    if (priorityFilter !== "all" && ticket.priority !== priorityFilter) return false;

    // Agent Filter
    if (agentFilter === "me" && ticket.assignedTo !== "Current User (You)") return false;
    if (agentFilter === "unassigned" && ticket.assignedTo !== "Unassigned") return false;

    // Search query matches (checking ID, subject, description, requester, assignee)
    const combinedQuery = (searchQuery || localSearch).toLowerCase().trim();
    if (combinedQuery) {
      const matchSubject = ticket.subject.toLowerCase().includes(combinedQuery);
      const matchId = ticket.id.toLowerCase().includes(combinedQuery);
      const matchDesc = ticket.description.toLowerCase().includes(combinedQuery);
      const matchRequester = ticket.requesterName.toLowerCase().includes(combinedQuery);
      const matchAssignee = ticket.assignedTo.toLowerCase().includes(combinedQuery);
      if (!matchSubject && !matchId && !matchDesc && !matchRequester && !matchAssignee) {
        return false;
      }
    }

    return true;
  });

  // Pagination calculations
  const totalItems = filteredTickets.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTickets = filteredTickets.slice(startIndex, startIndex + itemsPerPage);

  const getPriorityStyle = (priority: TicketPriority) => {
    switch (priority) {
      case "urgent":
        return "bg-red-100 text-red-800 border border-red-200";
      case "high":
        return "bg-red-50 text-red-700 border border-red-100";
      case "medium":
        return "bg-amber-50 text-amber-700 border border-amber-100";
      default:
        return "bg-gray-100 text-gray-700 border border-gray-200";
    }
  };

  const getStatusStyle = (status: TicketStatus) => {
    switch (status) {
      case "open":
        return "bg-blue-50 text-blue-700 border border-blue-200";
      case "pending":
        return "bg-gray-100 text-gray-700 border border-gray-200";
      case "in-progress":
        return "bg-amber-50 text-amber-700 border border-amber-200";
      case "resolved":
        return "bg-green-50 text-green-700 border border-green-200";
      default:
        return "bg-gray-50 text-gray-500";
    }
  };

  const handleExport = () => {
    // Generate a simple CSV mock
    const headers = ["Ticket ID", "Subject", "Requester", "Priority", "Status", "Assigned To", "Updated"];
    const rows = filteredTickets.map(t => [
      `#${t.id}`,
      t.subject,
      t.requesterName,
      t.priority,
      t.status,
      t.assignedTo,
      t.updatedAt
    ]);
    const csvContent = [headers, ...rows].map(e => e.map(val => `"${val}"`).join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `HelpDesk_Tickets_Export_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-white flex flex-col animate-fade-in-up">
      {/* Page Header Area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#1B1B1D]">Ticket Queue</h2>
          <p className="text-sm text-[#45464D] mt-1">Manage, filter, and respond to incoming support requests.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={onOpenNewTicket}
            className="md:hidden bg-[#0051D5] hover:bg-[#003EA8] text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Plus className="w-4 h-4" /> New Ticket
          </button>
        </div>
      </div>

      {/* Filters & Actions Bar */}
      <div className="bg-[#F6F3F5] border border-[#C6C6CD]/40 rounded-xl p-3 mb-6 flex flex-wrap gap-3 items-center shadow-sm select-none">
        
        {/* Local Search input (if no global query is typing) */}
        {!searchQuery && (
          <div className="relative min-w-[200px] flex-grow max-w-xs">
            <Search className="w-4 h-4 text-[#818486] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => {
                setLocalSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search queue..."
              className="w-full h-9 pl-9 pr-4 rounded-lg bg-white border border-[#C6C6CD] text-xs text-[#1B1B1D] focus:outline-none focus:border-[#0051D5]"
            />
          </div>
        )}

        {/* Status Filter */}
        <div className="relative min-w-[140px]">
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full appearance-none bg-white border border-[#C6C6CD] rounded-lg h-9 pl-3 pr-8 text-xs text-[#1B1B1D] focus:border-[#0051D5] outline-none cursor-pointer"
          >
            <option value="all">Status: All</option>
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="pending">Pending</option>
            <option value="resolved">Resolved</option>
          </select>
          <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-[#818486]">
            <ArrowUpDown className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Priority Filter */}
        <div className="relative min-w-[140px]">
          <select
            value={priorityFilter}
            onChange={(e) => {
              setPriorityFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full appearance-none bg-white border border-[#C6C6CD] rounded-lg h-9 pl-3 pr-8 text-xs text-[#1B1B1D] focus:border-[#0051D5] outline-none cursor-pointer"
          >
            <option value="all">Priority: All</option>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-[#818486]">
            <ArrowUpDown className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Agent Filter */}
        <div className="relative min-w-[160px]">
          <select
            value={agentFilter}
            onChange={(e) => {
              setAgentFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full appearance-none bg-white border border-[#C6C6CD] rounded-lg h-9 pl-3 pr-8 text-xs text-[#1B1B1D] focus:border-[#0051D5] outline-none cursor-pointer"
          >
            <option value="all">Agent: Anyone</option>
            <option value="me">Assigned to me</option>
            <option value="unassigned">Unassigned</option>
          </select>
          <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-[#818486]">
            <ArrowUpDown className="w-3.5 h-3.5" />
          </div>
        </div>

        <div className="flex-1"></div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button 
            onClick={handleExport}
            className="border border-[#C6C6CD] text-[#1B1B1D] bg-white hover:bg-[#F6F3F5] text-xs font-semibold rounded-lg h-9 px-3 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Export
          </button>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white border border-[#C6C6CD]/40 rounded-xl overflow-hidden shadow-sm flex-1 flex flex-col justify-between">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#C6C6CD]/40 bg-[#F6F3F5]/60 select-none">
                <th className="text-xs font-semibold uppercase tracking-wider text-[#45464D] py-3 px-5 w-28">
                  Ticket ID
                </th>
                <th className="text-xs font-semibold uppercase tracking-wider text-[#45464D] py-3 px-5">
                  Subject
                </th>
                <th className="text-xs font-semibold uppercase tracking-wider text-[#45464D] py-3 px-5 w-48">
                  Requester
                </th>
                <th className="text-xs font-semibold uppercase tracking-wider text-[#45464D] py-3 px-5 w-32">
                  Priority
                </th>
                <th className="text-xs font-semibold uppercase tracking-wider text-[#45464D] py-3 px-5 w-32">
                  Status
                </th>
                <th className="text-xs font-semibold uppercase tracking-wider text-[#45464D] py-3 px-5 w-44">
                  Assigned To
                </th>
                <th className="text-xs font-semibold uppercase tracking-wider text-[#45464D] py-3 px-5 w-32 text-right">
                  Updated
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#C6C6CD]/25 text-sm text-[#1B1B1D]">
              {paginatedTickets.length > 0 ? (
                paginatedTickets.map((ticket) => (
                  <tr 
                    key={ticket.id} 
                    onClick={() => onViewTicket(ticket.id)}
                    className="hover:bg-[#F6F3F5]/30 transition-colors h-[54px] cursor-pointer"
                  >
                    {/* ID */}
                    <td className="py-3 px-5 font-mono text-xs text-[#818486]">
                      #{ticket.id}
                    </td>
                    {/* Subject */}
                    <td className="py-3 px-5 font-semibold text-[#1B1B1D] max-w-sm truncate">
                      {ticket.subject}
                    </td>
                    {/* Requester */}
                    <td className="py-3 px-5">
                      <div className="flex items-center gap-2">
                        {ticket.requesterAvatar ? (
                          <img 
                            src={ticket.requesterAvatar} 
                            alt={ticket.requesterName} 
                            className="w-6 h-6 rounded-full object-cover border border-[#C6C6CD]/30"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div className="w-6 h-6 rounded-full bg-[#131B2E] text-white flex items-center justify-center font-bold text-[10px]">
                            {ticket.requesterName.split(" ").map(n => n[0]).join("")}
                          </div>
                        )}
                        <span className="truncate max-w-[120px]">{ticket.requesterName}</span>
                      </div>
                    </td>
                    {/* Priority */}
                    <td className="py-3 px-5">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${getPriorityStyle(ticket.priority)}`}>
                        {ticket.priority}
                      </span>
                    </td>
                    {/* Status */}
                    <td className="py-3 px-5">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${getStatusStyle(ticket.status)}`}>
                        {ticket.status}
                      </span>
                    </td>
                    {/* Assigned To */}
                    <td className="py-3 px-5 text-[#45464D] font-medium truncate max-w-[140px]">
                      {ticket.assignedTo}
                    </td>
                    {/* Updated */}
                    <td className="py-3 px-5 text-right text-xs text-[#818486]">
                      {ticket.updatedAt}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-sm text-[#818486] bg-gray-50/30">
                    No tickets found matching current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="border-t border-[#C6C6CD]/40 p-4 flex items-center justify-between bg-[#F6F3F5]/20 select-none">
          <p className="text-xs text-[#45464D]">
            Showing <span className="font-semibold">{totalItems === 0 ? 0 : startIndex + 1}</span> to{" "}
            <span className="font-semibold">{Math.min(startIndex + itemsPerPage, totalItems)}</span> of{" "}
            <span className="font-semibold">{totalItems}</span> tickets
          </p>
          
          <div className="flex gap-1">
            <button 
              onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="w-8 h-8 flex items-center justify-center border border-[#C6C6CD] rounded-lg text-[#818486] hover:bg-[#F6F3F5] disabled:opacity-50 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 flex items-center justify-center border rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  currentPage === page 
                    ? "bg-[#Dbe1ff] text-[#003EA8] border-[#0051d5]" 
                    : "border-[#C6C6CD] text-[#1B1B1D] hover:bg-[#F6F3F5]"
                }`}
              >
                {page}
              </button>
            ))}

            <button 
              onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="w-8 h-8 flex items-center justify-center border border-[#C6C6CD] rounded-lg text-[#818486] hover:bg-[#F6F3F5] disabled:opacity-50 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
