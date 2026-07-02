import React, { useState } from "react";
import { 
  LayoutDashboard, 
  Ticket, 
  Users, 
  BarChart3, 
  Settings, 
  HelpCircle, 
  LogOut, 
  Plus,
  Search,
  Bell,
  Menu,
  X
} from "lucide-react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenNewTicket: () => void;
  globalSearchQuery: string;
  setGlobalSearchQuery: (query: string) => void;
}

export default function Navbar({ 
  activeTab, 
  setActiveTab, 
  onOpenNewTicket,
  globalSearchQuery,
  setGlobalSearchQuery
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "tickets", label: "Ticket Queue", icon: Ticket },
    { id: "users", label: "Users", icon: Users },
    { id: "reports", label: "Reports", icon: BarChart3 },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const handleLogout = () => {
    alert("Logging out of Enterprise Support Admin Portal...");
  };

  return (
    <nav className="bg-[#131B2E] text-white border-b border-[#1E293B] sticky top-0 z-50 select-none shadow-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        {/* Left Side: Brand Logo and Title */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 rounded bg-[#0051D5] text-white flex items-center justify-center font-bold text-base shadow-sm">
            EP
          </div>
          <div className="hidden sm:block">
            <h1 className="font-bold text-sm tracking-tight leading-tight">
              Enterprise Support
            </h1>
            <p className="text-[10px] text-gray-400 font-medium">Admin Portal</p>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden md:block w-px h-6 bg-slate-700/60 shrink-0"></div>

        {/* Center: Main Navigation Tabs */}
        <div className="hidden md:flex items-center gap-1 shrink-0">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id || (item.id === "tickets" && activeTab === "ticket-details");
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`relative flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#1E293B] text-white"
                    : "text-gray-300 hover:text-white hover:bg-[#1E293B]/60"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-[#38BDF8]" : "text-gray-400"}`} />
                <span>{item.label}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#38BDF8] rounded-full" />
                )}
              </button>
            );
          })}
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-xs md:max-w-sm relative mx-2 shrink min-w-0">
          <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={globalSearchQuery}
            onChange={(e) => setGlobalSearchQuery(e.target.value)}
            placeholder="Search tickets, customers..."
            className="w-full h-8 pl-8 pr-3 rounded-full bg-slate-800 border border-slate-700 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-[#38BDF8] focus:ring-1 focus:ring-[#38BDF8]/40 transition-all font-sans"
          />
        </div>

        {/* Right Side: CTA, Utility Icons, User Profile */}
        <div className="flex items-center gap-3 shrink-0">
          {/* New Ticket Button */}
          <button 
            onClick={onOpenNewTicket}
            className="hidden sm:flex bg-[#0051D5] hover:bg-[#003EA8] text-white rounded-lg h-8 px-3.5 text-xs font-bold items-center justify-center gap-1.5 transition-all shadow-sm active:scale-95 cursor-pointer shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Ticket</span>
          </button>

          <div className="hidden sm:block w-px h-5 bg-slate-700/60"></div>

          {/* Notifications */}
          <button className="relative p-1.5 text-gray-300 hover:text-white hover:bg-slate-800 rounded-lg transition-all cursor-pointer">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
          </button>

          {/* Help Center */}
          <button 
            onClick={() => setActiveTab("help")}
            className={`p-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === "help" ? "text-white bg-slate-800" : "text-gray-300 hover:text-white hover:bg-slate-800"
            }`}
            title="Help Center"
          >
            <HelpCircle className="w-4 h-4" />
          </button>

          {/* Logout */}
          <button 
            onClick={handleLogout}
            className="p-1.5 text-gray-300 hover:text-red-400 hover:bg-slate-800 rounded-lg transition-all cursor-pointer"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>

          {/* Profile Avatar */}
          <div className="w-7 h-7 rounded-full overflow-hidden border border-slate-700 cursor-pointer hover:ring-2 hover:ring-[#38BDF8] transition-all shrink-0">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150"
              alt="User profile"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 text-gray-300 hover:text-white hover:bg-slate-800 rounded-lg transition-all cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-800 bg-[#131B2E] px-4 py-3 space-y-2 flex flex-col shadow-inner animate-fade-in">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id || (item.id === "tickets" && activeTab === "ticket-details");
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-semibold w-full transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#0051D5] text-white"
                    : "text-gray-300 hover:text-white hover:bg-slate-800"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="h-px bg-slate-800 my-2"></div>

          {/* New Ticket Button for Mobile */}
          <button 
            onClick={() => {
              onOpenNewTicket();
              setMobileMenuOpen(false);
            }}
            className="flex w-full bg-[#0051D5] hover:bg-[#003EA8] text-white rounded-lg h-9 text-xs font-bold items-center justify-center gap-1.5 transition-all shadow-sm active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Ticket</span>
          </button>
        </div>
      )}
    </nav>
  );
}
