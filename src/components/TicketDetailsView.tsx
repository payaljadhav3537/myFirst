import { useState } from "react";
import { 
  ArrowLeft, 
  Sparkles, 
  Send, 
  Paperclip, 
  Bold, 
  Italic, 
  List, 
  EyeOff, 
  User, 
  Building, 
  Mail, 
  FileText, 
  Download, 
  Plus,
  Lock,
  ChevronDown
} from "lucide-react";
import { Ticket, TicketStatus, TicketPriority } from "../types";

interface TicketDetailsViewProps {
  ticket: Ticket;
  onBack: () => void;
  onUpdateTicketProperties: (ticketId: string, updates: Partial<Ticket>) => void;
  onSendMessage: (ticketId: string, content: string, isInternal: boolean) => void;
}

export default function TicketDetailsView({ 
  ticket, 
  onBack, 
  onUpdateTicketProperties, 
  onSendMessage 
}: TicketDetailsViewProps) {
  const [replyType, setReplyType] = useState<"public" | "internal">("public");
  const [replyText, setReplyText] = useState("");
  const [isAiDrafting, setIsAiDrafting] = useState(false);
  const [activeTabFilter, setActiveTabFilter] = useState<"all" | "replies" | "notes">("all");

  const handleSend = () => {
    if (!replyText.trim()) return;
    onSendMessage(ticket.id, replyText, replyType === "internal");
    setReplyText("");
  };

  // Triggers real backend call to generate a Gemini draft!
  const handleAiDraft = async () => {
    setIsAiDrafting(true);
    try {
      const response = await fetch("/api/ai-draft", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ticketSubject: ticket.subject,
          ticketDescription: ticket.description,
          thread: ticket.thread,
        }),
      });
      const data = await response.json();
      if (data.draft) {
        setReplyText(data.draft);
      }
    } catch (error) {
      console.error("Failed to generate AI Draft:", error);
    } finally {
      setIsAiDrafting(false);
    }
  };

  const handleEscalate = () => {
    onUpdateTicketProperties(ticket.id, { priority: "urgent" });
    alert("Ticket escalated to URGENT priority!");
  };

  const handleCloseTicket = () => {
    onUpdateTicketProperties(ticket.id, { status: "resolved" });
    alert("Ticket marked as RESOLVED.");
  };

  // Filter threads based on tab selection
  const filteredThread = ticket.thread.filter((msg) => {
    if (activeTabFilter === "replies") return !msg.isInternal;
    if (activeTabFilter === "notes") return !!msg.isInternal;
    return true; // "all"
  });

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-white flex flex-col h-full animate-fade-in-up">
      {/* Top Navbar Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 rounded-full hover:bg-[#F6F3F5] transition-colors text-[#45464D] flex items-center justify-center border border-[#C6C6CD] bg-white cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-[#1B1B1D] flex items-center gap-3">
              {ticket.subject}
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                ticket.priority === "urgent" || ticket.priority === "high"
                  ? "bg-red-100 text-red-800 border border-red-200"
                  : ticket.priority === "medium"
                  ? "bg-amber-100 text-amber-800 border border-amber-200"
                  : "bg-gray-100 text-gray-700"
              }`}>
                {ticket.priority}
              </span>
            </h1>
            <p className="text-xs text-[#818486] mt-1 font-sans">
              Ticket #{ticket.id} • Created {ticket.createdAt} via Email
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={handleEscalate}
            className="h-9 px-4 rounded-lg border border-[#C6C6CD] text-[#1B1B1D] font-semibold text-xs hover:bg-[#F6F3F5] transition-colors bg-white cursor-pointer active:scale-95"
          >
            Escalate
          </button>
          <button 
            onClick={handleCloseTicket}
            className="h-9 px-4 rounded-lg bg-[#1B1B1D] hover:bg-[#303032] text-white font-semibold text-xs transition-colors cursor-pointer active:scale-95"
          >
            Close Ticket
          </button>
        </div>
      </header>

      {/* Two Column Workspace Layout */}
      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0">
        
        {/* Left Column: Messages Thread & Editor */}
        <section className="flex-1 flex flex-col border border-[#C6C6CD]/40 rounded-xl overflow-hidden shadow-sm bg-[#F6F3F5]/10">
          
          {/* Thread Filter controls */}
          <div className="px-5 py-3 border-b border-[#C6C6CD]/40 bg-[#F6F3F5]/30 flex justify-between items-center select-none">
            <div className="flex gap-1">
              <button 
                onClick={() => setActiveTabFilter("all")}
                className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                  activeTabFilter === "all" ? "bg-[#0051d5] text-white" : "text-[#45464D] hover:bg-[#F6F3F5]"
                }`}
              >
                All Activity
              </button>
              <button 
                onClick={() => setActiveTabFilter("replies")}
                className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                  activeTabFilter === "replies" ? "bg-[#0051d5] text-white" : "text-[#45464D] hover:bg-[#F6F3F5]"
                }`}
              >
                Replies
              </button>
              <button 
                onClick={() => setActiveTabFilter("notes")}
                className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                  activeTabFilter === "notes" ? "bg-[#0051d5] text-white" : "text-[#45464D] hover:bg-[#F6F3F5]"
                }`}
              >
                Notes
              </button>
            </div>
          </div>

          {/* Conversation Thread Messages */}
          <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-6 max-h-[420px] custom-scrollbar">
            {filteredThread.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex gap-3 max-w-[85%] ${
                  msg.sender === "agent" || msg.sender === "bot" ? "ml-auto flex-row-reverse" : ""
                }`}
              >
                {/* Avatar */}
                {msg.senderAvatar ? (
                  <img 
                    src={msg.senderAvatar} 
                    alt={msg.senderName} 
                    className="w-9 h-9 rounded-full object-cover border border-[#C6C6CD]/30 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border border-[#C6C6CD]/20 text-xs font-bold font-mono ${
                    msg.sender === "bot" 
                      ? "bg-slate-300 text-slate-800" 
                      : msg.sender === "agent" 
                      ? "bg-[#Dbe1ff] text-[#003EA8]" 
                      : "bg-[#131B2E] text-white"
                  }`}>
                    {msg.senderName.split(" ").map(n => n[0]).join("")}
                  </div>
                )}

                <div className={`flex flex-col gap-1 ${
                  msg.sender === "agent" || msg.sender === "bot" ? "items-end" : ""
                }`}>
                  <div className={`flex items-baseline gap-2 ${
                    msg.sender === "agent" || msg.sender === "bot" ? "flex-row-reverse" : ""
                  }`}>
                    <span className="text-xs font-semibold text-[#1B1B1D]">{msg.senderName}</span>
                    <span className="text-[10px] text-[#818486] font-mono">{msg.timestamp}</span>
                  </div>

                  {/* Message Bubble Content */}
                  <div className={`p-4 rounded-xl text-sm leading-relaxed whitespace-pre-wrap shadow-sm border ${
                    msg.isInternal 
                      ? "bg-[#fffde7] border-[#fbc02d] text-amber-900 rounded-tr-none" 
                      : msg.sender === "agent"
                      ? "bg-[#0051d5] text-white border-transparent rounded-tr-none"
                      : "bg-white border-[#C6C6CD]/40 text-[#1B1B1D] rounded-tl-none"
                  }`}>
                    {msg.isInternal && (
                      <div className="flex items-center gap-1.5 mb-2 text-[#f57f17] text-xs font-semibold select-none">
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>Internal Note</span>
                      </div>
                    )}
                    <p>{msg.content}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Message Reply Composer Editor */}
          <div className="p-5 border-t border-[#C6C6CD]/40 bg-white">
            <div className="flex items-center gap-4 mb-3 select-none">
              <label className="flex items-center gap-1.5 cursor-pointer text-xs font-semibold text-[#1B1B1D]">
                <input 
                  type="radio" 
                  checked={replyType === "public"} 
                  onChange={() => setReplyType("public")}
                  className="text-[#0051d5] focus:ring-[#0051d5]"
                />
                <span>Public Reply</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer text-xs font-semibold text-[#45464D]">
                <input 
                  type="radio" 
                  checked={replyType === "internal"} 
                  onChange={() => setReplyType("internal")}
                  className="text-amber-600 focus:ring-amber-500"
                />
                <span className="flex items-center gap-1">
                  <Lock className="w-3 h-3 text-amber-500" /> Internal Note
                </span>
              </label>
            </div>

            <div className="border border-[#C6C6CD] rounded-lg focus-within:border-[#0051D5] focus-within:ring-2 focus-within:ring-[#0051D5]/20 transition-all overflow-hidden bg-white">
              {/* Rich text format bar placeholder */}
              <div className="flex items-center gap-1.5 p-2 border-b border-[#C6C6CD]/40 bg-[#F6F3F5]/30 select-none">
                <button className="p-1 hover:bg-gray-100 rounded text-[#45464D] cursor-pointer"><Bold className="w-4 h-4" /></button>
                <button className="p-1 hover:bg-gray-100 rounded text-[#45464D] cursor-pointer"><Italic className="w-4 h-4" /></button>
                <button className="p-1 hover:bg-gray-100 rounded text-[#45464D] cursor-pointer"><List className="w-4 h-4" /></button>
                <div className="w-px h-4 bg-[#C6C6CD]/40 mx-1"></div>
                <button className="p-1 hover:bg-gray-100 rounded text-[#45464D] cursor-pointer"><Paperclip className="w-4 h-4" /></button>
              </div>

              {/* Composition Field */}
              <textarea 
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder={replyType === "internal" ? "Type an internal note (only visible to team members)..." : "Type your reply to the customer here..."}
                className="w-full p-3 font-sans text-sm bg-transparent border-none focus:ring-0 resize-none h-24 outline-none text-[#1B1B1D]"
              />
            </div>

            {/* Bottom Actions of Composer */}
            <div className="flex justify-between items-center mt-3 select-none">
              <button 
                type="button"
                onClick={handleAiDraft}
                disabled={isAiDrafting}
                className="text-xs font-semibold text-[#0051D5] hover:text-[#003EA8] flex items-center gap-1 cursor-pointer disabled:opacity-50"
              >
                <Sparkles className={`w-3.5 h-3.5 text-[#0051D5] ${isAiDrafting ? "animate-spin" : ""}`} />
                {isAiDrafting ? "Drafting Response..." : "AI Draft Reply"}
              </button>

              <button 
                onClick={handleSend}
                disabled={!replyText.trim()}
                className="h-9 px-5 rounded-lg bg-[#0051D5] hover:bg-[#003EA8] text-white text-xs font-bold transition-all shadow-sm flex items-center gap-2 cursor-pointer disabled:opacity-50 active:scale-95"
              >
                <span>Send</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* Right Sidebar: Properties & Meta info */}
        <aside className="w-full lg:w-[320px] flex flex-col gap-6 shrink-0">
          
          {/* Properties Select Card */}
          <div className="bg-white border border-[#C6C6CD]/40 rounded-xl p-5 shadow-sm">
            <h3 className="text-xs font-bold text-[#1B1B1D] uppercase tracking-wider mb-4 border-b border-[#C6C6CD]/40 pb-2 select-none">
              Properties
            </h3>
            <div className="flex flex-col gap-4">
              {/* Status */}
              <div>
                <label className="block text-[10px] font-bold text-[#45464D] uppercase tracking-wider mb-1">Status</label>
                <div className="relative">
                  <select 
                    value={ticket.status}
                    onChange={(e) => onUpdateTicketProperties(ticket.id, { status: e.target.value as TicketStatus })}
                    className="w-full h-9 rounded-lg border border-[#C6C6CD] bg-white text-xs text-[#1B1B1D] focus:border-[#0051D5] outline-none cursor-pointer pr-8 appearance-none pl-2.5 font-medium"
                  >
                    <option value="open">Open</option>
                    <option value="in-progress">In Progress</option>
                    <option value="pending">Pending</option>
                    <option value="resolved">Resolved</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#818486] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Priority */}
              <div>
                <label className="block text-[10px] font-bold text-[#45464D] uppercase tracking-wider mb-1">Priority</label>
                <div className="relative">
                  <select 
                    value={ticket.priority}
                    onChange={(e) => onUpdateTicketProperties(ticket.id, { priority: e.target.value as TicketPriority })}
                    className="w-full h-9 rounded-lg border border-[#C6C6CD] bg-white text-xs text-[#1B1B1D] focus:border-[#0051D5] outline-none cursor-pointer pr-8 appearance-none pl-2.5 font-medium"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#818486] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Assignee */}
              <div>
                <label className="block text-[10px] font-bold text-[#45464D] uppercase tracking-wider mb-1">Assignee</label>
                <div className="relative">
                  <select 
                    value={ticket.assignedTo}
                    onChange={(e) => onUpdateTicketProperties(ticket.id, { assignedTo: e.target.value })}
                    className="w-full h-9 rounded-lg border border-[#C6C6CD] bg-white text-xs text-[#1B1B1D] focus:border-[#0051D5] outline-none cursor-pointer pr-8 appearance-none pl-2.5 font-medium"
                  >
                    <option value="Unassigned">Unassigned</option>
                    <option value="Current User (You)">Current User (You)</option>
                    <option value="Sarah Smith">Sarah Smith</option>
                    <option value="Design Team">Design Team</option>
                    <option value="Engineering Core">Engineering Core</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-[#818486] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Requester User Card */}
          <div className="bg-white border border-[#C6C6CD]/40 rounded-xl p-5 shadow-sm">
            <h3 className="text-xs font-bold text-[#1B1B1D] uppercase tracking-wider mb-4 border-b border-[#C6C6CD]/40 pb-2 select-none">
              Requester
            </h3>
            <div className="flex items-center gap-3 mb-4 select-none">
              {ticket.requesterAvatar ? (
                <img 
                  src={ticket.requesterAvatar} 
                  alt={ticket.requesterName} 
                  className="w-12 h-12 rounded-full object-cover border border-[#C6C6CD]/30"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-[#131B2E] text-white flex items-center justify-center font-bold text-sm">
                  {ticket.requesterName.split(" ").map(n => n[0]).join("")}
                </div>
              )}
              <div className="min-w-0">
                <div className="text-sm font-bold text-[#1B1B1D] leading-tight truncate">{ticket.requesterName}</div>
                <div className="text-xs text-[#818486] truncate mt-0.5">{ticket.requesterCompany || "Independent"}</div>
              </div>
            </div>
            
            <div className="flex flex-col gap-2.5 text-xs text-[#1B1B1D]">
              <div className="flex justify-between items-center">
                <span className="text-[#818486] flex items-center gap-1 select-none"><Mail className="w-3.5 h-3.5" /> Email</span>
                <a className="text-[#0051D5] hover:underline truncate max-w-[150px]" href={`mailto:${ticket.requesterEmail}`}>{ticket.requesterEmail}</a>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#818486] flex items-center gap-1 select-none"><Building className="w-3.5 h-3.5" /> Plan</span>
                <span className="font-semibold">{ticket.requesterPlan || "Standard"}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#818486] flex items-center gap-1 select-none"><FileText className="w-3.5 h-3.5" /> Past Tickets</span>
                <span className="font-semibold text-gray-700">{ticket.requesterPastTickets || 0}</span>
              </div>
            </div>
          </div>

          {/* Attachments Card */}
          <div className="bg-white border border-[#C6C6CD]/40 rounded-xl p-5 shadow-sm">
            <h3 className="text-xs font-bold text-[#1B1B1D] uppercase tracking-wider mb-4 border-b border-[#C6C6CD]/40 pb-2 flex justify-between items-center select-none">
              <span>Attachments</span>
              <button className="text-[#0051D5] hover:bg-blue-50 rounded p-1 cursor-pointer">
                <Plus className="w-4 h-4" />
              </button>
            </h3>
            <div className="flex flex-col gap-2">
              {ticket.attachments && ticket.attachments.length > 0 ? (
                ticket.attachments.map((file, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-center gap-3 p-2.5 rounded-lg border border-[#C6C6CD]/30 hover:bg-[#F6F3F5]/30 cursor-pointer transition-colors"
                  >
                    <FileText className="w-5 h-5 text-red-600 flex-shrink-0" />
                    <div className="flex-1 overflow-hidden">
                      <div className="text-xs font-bold truncate text-[#1B1B1D]">{file.name}</div>
                      <div className="text-[10px] text-[#818486] font-mono mt-0.5">{file.size}</div>
                    </div>
                    <button className="text-[#818486] hover:text-[#1B1B1D] p-1 rounded hover:bg-gray-100 transition-colors cursor-pointer">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-xs text-[#818486] italic text-center py-4 select-none">
                  No attachments on this ticket
                </div>
              )}
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
}
