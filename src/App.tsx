import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import DashboardView from "./components/DashboardView";
import TicketQueueView from "./components/TicketQueueView";
import UsersView from "./components/UsersView";
import TicketDetailsView from "./components/TicketDetailsView";
import { initialTickets, initialUsers, initialActivities } from "./initialData";
import { Ticket, User, Activity, Message } from "./types";
import { 
  BarChart3, 
  Settings as SettingsIcon, 
  Plus, 
  X, 
  Info, 
  ShieldCheck, 
  Cpu, 
  Sliders, 
  Users as UsersIcon, 
  Clock, 
  TrendingUp, 
  CheckCircle2, 
  AlertTriangle 
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [globalSearchQuery, setGlobalSearchQuery] = useState("");

  // System states
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets);
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [activities, setActivities] = useState<Activity[]>(initialActivities);

  // New Ticket Modal State
  const [isNewTicketOpen, setIsNewTicketOpen] = useState(false);
  const [newSubject, setNewSubject] = useState("");
  const [newRequesterName, setNewRequesterName] = useState("");
  const [newRequesterEmail, setNewRequesterEmail] = useState("");
  const [newPriority, setNewPriority] = useState<"low" | "medium" | "high" | "urgent">("medium");
  const [newDescription, setNewDescription] = useState("");

  // Update URL hash / query structure or sync state (optional, let's keep it robust in state)
  const handleViewTicket = (ticketId: string) => {
    setSelectedTicketId(ticketId);
    setActiveTab("ticket-details");
  };

  const handleBackToTickets = () => {
    setSelectedTicketId(null);
    setActiveTab("tickets");
  };

  // Callback to add a new user from the Team Members view
  const handleAddUser = (newUser: Omit<User, "id" | "lastActive">) => {
    const id = `usr${users.length + 1}`;
    const userWithId: User = {
      ...newUser,
      id,
      lastActive: "Just now",
    };
    setUsers([userWithId, ...users]);
  };

  // Callbacks to deactivate/activate users
  const handleDeactivateUser = (userId: string) => {
    setUsers(users.map(u => u.id === userId ? { ...u, status: "Inactive" as const } : u));
  };

  const handleActivateUser = (userId: string) => {
    setUsers(users.map(u => u.id === userId ? { ...u, status: "Active" as const } : u));
  };

  // Callback to update properties (status, priority, assignee) in the Ticket Details sidebar
  const handleUpdateTicketProperties = (ticketId: string, updates: Partial<Ticket>) => {
    setTickets(tickets.map(t => {
      if (t.id === ticketId) {
        return {
          ...t,
          ...updates,
          updatedAt: "Just now"
        };
      }
      return t;
    }));

    // Append an activity item
    const ticket = tickets.find(t => t.id === ticketId);
    if (ticket) {
      const typeStr = updates.status ? "resolve" : updates.assignedTo ? "assignment" : "escalation";
      const actionStr = updates.status 
        ? `updated status to ${updates.status}` 
        : updates.assignedTo 
        ? `assigned to ${updates.assignedTo}` 
        : `escalated ticket priority`;

      const newAct: Activity = {
        id: `act${activities.length + 1}`,
        user: "You",
        action: actionStr,
        ticketId: `#${ticketId}`,
        timestamp: "Just now",
        type: typeStr as any
      };
      setActivities([newAct, ...activities]);
    }
  };

  // Callback to send a message (Public or Internal) in a ticket conversation thread
  const handleSendMessage = (ticketId: string, content: string, isInternal: boolean) => {
    const newMessage: Message = {
      id: `msg_${Date.now()}`,
      sender: "agent",
      senderName: "You",
      timestamp: "Today at " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      content,
      isInternal
    };

    setTickets(tickets.map(t => {
      if (t.id === ticketId) {
        return {
          ...t,
          thread: [...t.thread, newMessage],
          updatedAt: "Just now"
        };
      }
      return t;
    }));

    // Record activity for comments
    const newAct: Activity = {
      id: `act${activities.length + 1}`,
      user: "You",
      action: isInternal ? "added an internal note on" : "replied to",
      ticketId: `#${ticketId}`,
      details: content.length > 60 ? `${content.substring(0, 60)}...` : content,
      timestamp: "Just now",
      type: "comment"
    };
    setActivities([newAct, ...activities]);
  };

  // Handle creating a new ticket from the popup modal
  const handleCreateNewTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubject || !newRequesterName || !newRequesterEmail || !newDescription) return;

    // Create unique sequential ID
    const maxId = Math.max(...tickets.map(t => parseInt(t.id, 10)));
    const newId = (maxId + 1).toString();

    const newTicket: Ticket = {
      id: newId,
      subject: newSubject,
      description: newDescription,
      requesterName: newRequesterName,
      requesterEmail: newRequesterEmail,
      priority: newPriority,
      status: "open",
      assignedTo: "Unassigned",
      updatedAt: "Just now",
      createdAt: "Just now",
      attachments: [],
      thread: [
        {
          id: `msg_init_${Date.now()}`,
          sender: "customer",
          senderName: newRequesterName,
          timestamp: "Just now",
          content: newDescription
        }
      ]
    };

    setTickets([newTicket, ...tickets]);

    // Record creation activity
    const newAct: Activity = {
      id: `act${activities.length + 1}`,
      user: newRequesterName,
      action: "opened a new ticket",
      ticketId: `#${newId}`,
      timestamp: "Just now",
      type: "comment"
    };
    setActivities([newAct, ...activities]);

    // Reset and close
    setNewSubject("");
    setNewRequesterName("");
    setNewRequesterEmail("");
    setNewPriority("medium");
    setNewDescription("");
    setIsNewTicketOpen(false);

    // Prompt user with confirmation toast
    alert(`Ticket #${newId} has been created successfully!`);
    handleViewTicket(newId);
  };

  const selectedTicket = tickets.find(t => t.id === selectedTicketId);

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-[#FAF9FB] font-sans antialiased">
      {/* Top Navigation Bar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenNewTicket={() => setIsNewTicketOpen(true)} 
        globalSearchQuery={globalSearchQuery}
        setGlobalSearchQuery={setGlobalSearchQuery}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Content Tabs Switch */}
        <div className="flex-1 overflow-hidden flex flex-col">
          {activeTab === "dashboard" && (
            <DashboardView 
              tickets={tickets} 
              activities={activities} 
              onViewTicket={handleViewTicket} 
              setActiveTab={setActiveTab}
            />
          )}

          {activeTab === "tickets" && (
            <TicketQueueView 
              tickets={tickets} 
              onViewTicket={handleViewTicket} 
              onOpenNewTicket={() => setIsNewTicketOpen(true)} 
              searchQuery={globalSearchQuery}
            />
          )}

          {activeTab === "users" && (
            <UsersView 
              users={users} 
              onAddUser={handleAddUser} 
              onDeactivateUser={handleDeactivateUser} 
              onActivateUser={handleActivateUser}
            />
          )}

          {activeTab === "ticket-details" && selectedTicket && (
            <TicketDetailsView 
              ticket={selectedTicket} 
              onBack={handleBackToTickets} 
              onUpdateTicketProperties={handleUpdateTicketProperties} 
              onSendMessage={handleSendMessage}
            />
          )}

          {/* REPORTS SUB-VIEW */}
          {activeTab === "reports" && (
            <div className="flex-1 overflow-y-auto p-8 bg-white animate-fade-in-up">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-[#1B1B1D]">Performance Analytics</h2>
                <p className="text-sm text-[#45464D] mt-1">Real-time charts, metrics, and KPI indicators of customer support operations.</p>
              </div>

              {/* Stats highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-8">
                <div className="bg-[#F6F3F5] border border-[#C6C6CD]/40 rounded-xl p-5 shadow-sm">
                  <div className="flex justify-between mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#45464D]">Avg. Resolution Time</span>
                    <Clock className="w-4 h-4 text-emerald-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1B1B1D]">2.4 Hours</h3>
                  <p className="text-xs text-green-600 mt-1 flex items-center gap-0.5 font-semibold">
                    <TrendingUp className="w-3 h-3" /> -14% from last week
                  </p>
                </div>

                <div className="bg-[#F6F3F5] border border-[#C6C6CD]/40 rounded-xl p-5 shadow-sm">
                  <div className="flex justify-between mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#45464D]">First Response Time</span>
                    <Clock className="w-4 h-4 text-[#0051d5]" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1B1B1D]">18 Mins</h3>
                  <p className="text-xs text-green-600 mt-1 flex items-center gap-0.5 font-semibold">
                    <TrendingUp className="w-3 h-3" /> -3% from yesterday
                  </p>
                </div>

                <div className="bg-[#F6F3F5] border border-[#C6C6CD]/40 rounded-xl p-5 shadow-sm">
                  <div className="flex justify-between mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#45464D]">SLA Compliance</span>
                    <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1B1B1D]">98.7%</h3>
                  <p className="text-xs text-[#45464D] mt-1 font-medium">Goal: &gt;95.0%</p>
                </div>

                <div className="bg-[#F6F3F5] border border-[#C6C6CD]/40 rounded-xl p-5 shadow-sm">
                  <div className="flex justify-between mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#45464D]">Critical Violations</span>
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-red-600">0</h3>
                  <p className="text-xs text-green-600 mt-1 font-semibold">All clear</p>
                </div>
              </div>

              {/* Performance placeholder mockup */}
              <div className="bg-white border border-[#C6C6CD]/40 rounded-xl p-8 flex flex-col items-center justify-center text-center shadow-sm py-16">
                <BarChart3 className="w-16 h-16 text-[#0051d5]/30 mb-4 animate-pulse" />
                <h3 className="text-lg font-bold text-[#1B1B1D]">Advanced Performance Charts</h3>
                <p className="text-sm text-[#45464D] max-w-md mt-2">
                  Detailed support agent efficiency reports, weekly customer feedback CSAT trends, and API webhook latency dashboards are compiled in real-time.
                </p>
                <div className="mt-6 flex gap-3">
                  <button className="h-9 px-4 rounded-lg bg-[#0051D5] text-white text-xs font-bold cursor-pointer hover:bg-[#003EA8]">
                    Download Executive Report
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* SETTINGS SUB-VIEW */}
          {activeTab === "settings" && (
            <div className="flex-1 overflow-y-auto p-8 bg-white animate-fade-in-up">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-[#1B1B1D]">Settings & Integrations</h2>
                <p className="text-sm text-[#45464D] mt-1">Configure workspace rules, API integrations, and Gemini smart draft features.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* General Settings */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="bg-white border border-[#C6C6CD]/40 rounded-xl p-6 shadow-sm">
                    <h3 className="text-sm font-bold text-[#1B1B1D] uppercase tracking-wider mb-4 flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-[#0051d5]" /> General Workspace Rules
                    </h3>
                    <div className="space-y-4 text-sm text-[#1B1B1D]">
                      <div className="flex justify-between items-center py-2 border-b border-gray-100">
                        <div>
                          <p className="font-semibold">Auto-Assign Tickets</p>
                          <p className="text-xs text-[#45464D] mt-0.5">Round-robin assign unassigned tickets to available support agents.</p>
                        </div>
                        <input type="checkbox" defaultChecked className="text-[#0051d5] focus:ring-[#0051d5] h-4 w-4 rounded" />
                      </div>
                      <div className="flex justify-between items-center py-2 border-b border-gray-100">
                        <div>
                          <p className="font-semibold">Enable SLA Escalation Warns</p>
                          <p className="text-xs text-[#45464D] mt-0.5">Ping administrators when ticket response time exceeds 2 hours.</p>
                        </div>
                        <input type="checkbox" defaultChecked className="text-[#0051d5] focus:ring-[#0051d5] h-4 w-4 rounded" />
                      </div>
                      <div className="flex justify-between items-center py-2">
                        <div>
                          <p className="font-semibold">AI Auto-Reply Drafts</p>
                          <p className="text-xs text-[#45464D] mt-0.5">Prefill reply input boxes with Gemini AI generated draft options.</p>
                        </div>
                        <input type="checkbox" defaultChecked className="text-[#0051d5] focus:ring-[#0051d5] h-4 w-4 rounded" />
                      </div>
                    </div>
                  </div>

                  {/* API keys & AI logic info */}
                  <div className="bg-white border border-[#C6C6CD]/40 rounded-xl p-6 shadow-sm">
                    <h3 className="text-sm font-bold text-[#1B1B1D] uppercase tracking-wider mb-4 flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-[#0051d5]" /> AI Model Administration
                    </h3>
                    <div className="space-y-4 text-xs text-[#45464D]">
                      <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg flex gap-3 items-start text-blue-900 leading-relaxed">
                        <Cpu className="w-5 h-5 text-[#0051d5] shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold">Active LLM: gemini-3.5-flash</p>
                          <p className="mt-1">
                            This application is configured with server-side AI integrations using the official @google/genai SDK.
                            Drafts generated directly analyze customer inquiries and historical correspondence to write appropriate responses.
                          </p>
                        </div>
                      </div>
                      <p>
                        API credentials are secure and loaded server-side. No client keys are exposed.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Sidebar Info */}
                <div className="lg:col-span-1 space-y-6">
                  <div className="bg-[#F6F3F5] border border-[#C6C6CD]/40 rounded-xl p-5 shadow-sm select-none">
                    <h3 className="text-xs font-bold text-[#1B1B1D] uppercase tracking-wider mb-3">System Information</h3>
                    <div className="space-y-2 text-xs text-[#45464D]">
                      <div className="flex justify-between">
                        <span>Workspace Status</span>
                        <span className="text-green-600 font-bold">ONLINE</span>
                      </div>
                      <div className="flex justify-between">
                        <span>API Server</span>
                        <span className="font-mono">Express / Port 3000</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Vite Build Mode</span>
                        <span className="font-mono">Production ready</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Global New Ticket Modal Popup */}
      {isNewTicketOpen && (
        <div className="fixed inset-0 bg-[#1B1B1D]/20 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-xl shadow-[0px_10px_25px_-5px_rgba(0,0,0,0.15)] border border-[#C6C6CD]/40 overflow-hidden transform scale-100 transition-all">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-[#C6C6CD]/40 flex justify-between items-center bg-[#F6F3F5] select-none">
              <h3 className="font-bold text-lg text-[#1B1B1D]">Create New Ticket</h3>
              <button
                onClick={() => setIsNewTicketOpen(false)}
                className="text-[#818486] hover:text-[#1B1B1D] p-1 rounded-md hover:bg-gray-200 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleCreateNewTicketSubmit}>
              <div className="p-6 flex flex-col gap-4 overflow-y-auto max-h-[480px] custom-scrollbar">
                
                {/* Subject / Title */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-[#1B1B1D]">Subject / Issue Title</label>
                  <input
                    type="text"
                    required
                    value={newSubject}
                    onChange={(e) => setNewSubject(e.target.value)}
                    placeholder="e.g. Cannot access billing settings"
                    className="h-10 px-3 rounded-lg border border-[#C6C6CD] focus:border-[#0051D5] focus:ring-2 focus:ring-[#0051D5]/20 bg-[#F6F3F5]/30 text-sm outline-none transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Requester Name */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-[#1B1B1D]">Requester Full Name</label>
                    <input
                      type="text"
                      required
                      value={newRequesterName}
                      onChange={(e) => setNewRequesterName(e.target.value)}
                      placeholder="Jane Doe"
                      className="h-10 px-3 rounded-lg border border-[#C6C6CD] focus:border-[#0051D5] focus:ring-2 focus:ring-[#0051D5]/20 bg-[#F6F3F5]/30 text-sm outline-none transition-all"
                    />
                  </div>

                  {/* Requester Email */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-[#1B1B1D]">Requester Email</label>
                    <input
                      type="email"
                      required
                      value={newRequesterEmail}
                      onChange={(e) => setNewRequesterEmail(e.target.value)}
                      placeholder="jane@acme.com"
                      className="h-10 px-3 rounded-lg border border-[#C6C6CD] focus:border-[#0051D5] focus:ring-2 focus:ring-[#0051D5]/20 bg-[#F6F3F5]/30 text-sm outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Priority Selection */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-[#1B1B1D] select-none">Priority</label>
                  <div className="flex gap-2">
                    {["low", "medium", "high", "urgent"].map((p) => (
                      <button
                        type="button"
                        key={p}
                        onClick={() => setNewPriority(p as any)}
                        className={`flex-1 h-9 rounded-lg border text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors select-none ${
                          newPriority === p 
                            ? "bg-[#Dbe1ff] text-[#003EA8] border-[#0051d5]" 
                            : "border-[#C6C6CD] text-[#1B1B1D] bg-white hover:bg-[#F6F3F5]"
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Description / First Message */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-[#1B1B1D]">Description of the Problem</label>
                  <textarea
                    required
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    placeholder="Provide a detailed description of the customer's request..."
                    className="p-3 rounded-lg border border-[#C6C6CD] focus:border-[#0051D5] focus:ring-2 focus:ring-[#0051D5]/20 bg-[#F6F3F5]/30 text-sm outline-none h-28 resize-none transition-all"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="px-6 py-4 border-t border-[#C6C6CD]/40 bg-[#F6F3F5] flex justify-end gap-3 select-none">
                <button
                  type="button"
                  onClick={() => setIsNewTicketOpen(false)}
                  className="h-10 px-4 rounded-lg text-xs font-semibold text-[#45464D] hover:bg-gray-200 transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-10 px-5 bg-[#0051D5] hover:bg-[#003EA8] text-white rounded-lg text-xs font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
                >
                  Create Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
