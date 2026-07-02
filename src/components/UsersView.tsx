import React, { useState } from "react";
import { Search, UserPlus, Info, Trash2, X, Shield, Users, UserX, ToggleLeft, ToggleRight } from "lucide-react";
import { User } from "../types";

interface UsersViewProps {
  users: User[];
  onAddUser: (user: Omit<User, "id" | "lastActive">) => void;
  onDeactivateUser: (userId: string) => void;
  onActivateUser: (userId: string) => void;
}

export default function UsersView({ users, onAddUser, onDeactivateUser, onActivateUser }: UsersViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form states
  const [fullName, setFullName] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [role, setRole] = useState<User["role"]>("Employee");

  // Filter users based on query
  const filteredUsers = users.filter((u) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
  });

  // Computing stats dynamically (combining our small list with larger realistic offset)
  const totalOffset = 120;
  const adminCount = users.filter(u => u.role === "Admin").length;
  const inactiveCount = users.filter(u => u.status === "Inactive").length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !emailAddress) return;

    onAddUser({
      name: fullName,
      email: emailAddress,
      role,
      status: "Active"
    });

    // Reset and close
    setFullName("");
    setEmailAddress("");
    setRole("Employee");
    setIsModalOpen(false);
  };

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-white flex flex-col animate-fade-in-up">
      {/* Header & Main Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-[#1B1B1D]">Team Members</h2>
          <p className="text-sm text-[#45464D] mt-1">Manage your organization's users, roles, and access permissions.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Search bar */}
          <div className="relative flex-grow sm:w-64">
            <Search className="w-4 h-4 text-[#818486] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or email..."
              className="w-full h-9 pl-9 pr-4 rounded-lg bg-white border border-[#C6C6CD] text-xs text-[#1B1B1D] focus:outline-none focus:border-[#0051D5]"
            />
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="h-9 px-4 bg-[#0051D5] hover:bg-[#003EA8] text-white rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-sm transition-all whitespace-nowrap active:scale-95"
          >
            <UserPlus className="w-4 h-4" />
            Add User
          </button>
        </div>
      </div>

      {/* Bento Grid Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 select-none">
        {/* Total Users */}
        <div className="bg-[#F6F3F5] border border-[#C6C6CD]/40 rounded-xl p-5 shadow-sm relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-blue-500/5 rounded-full blur-xl group-hover:bg-blue-500/10 transition-colors"></div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-[#0051D5]">
              <Users className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-semibold text-[#45464D] uppercase tracking-wider">Total Users</h3>
          </div>
          <p className="text-3xl font-bold text-[#1B1B1D]">{totalOffset + users.length}</p>
        </div>

        {/* Admins */}
        <div className="bg-[#F6F3F5] border border-[#C6C6CD]/40 rounded-xl p-5 shadow-sm relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-amber-500/5 rounded-full blur-xl group-hover:bg-amber-500/10 transition-colors"></div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
              <Shield className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-semibold text-[#45464D] uppercase tracking-wider">Admins</h3>
          </div>
          <p className="text-3xl font-bold text-[#1B1B1D]">{5 + adminCount}</p>
        </div>

        {/* Inactive */}
        <div className="bg-[#F6F3F5] border border-[#C6C6CD]/40 rounded-xl p-5 shadow-sm relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-red-500/5 rounded-full blur-xl group-hover:bg-red-500/10 transition-colors"></div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-600">
              <UserX className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-semibold text-[#45464D] uppercase tracking-wider">Inactive</h3>
          </div>
          <p className="text-3xl font-bold text-[#1B1B1D]">{inactiveCount}</p>
        </div>
      </div>

      {/* Users Data Table */}
      <div className="bg-white border border-[#C6C6CD]/40 rounded-xl overflow-hidden shadow-sm flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F6F3F5]/60 border-b border-[#C6C6CD]/40 select-none">
                <th className="text-xs font-semibold uppercase tracking-wider text-[#45464D] py-3 px-5">
                  User
                </th>
                <th className="text-xs font-semibold uppercase tracking-wider text-[#45464D] py-3 px-5 w-44">
                  Role
                </th>
                <th className="text-xs font-semibold uppercase tracking-wider text-[#45464D] py-3 px-5 w-44">
                  Status
                </th>
                <th className="text-xs font-semibold uppercase tracking-wider text-[#45464D] py-3 px-5 w-44">
                  Last Active
                </th>
                <th className="text-xs font-semibold uppercase tracking-wider text-[#45464D] py-3 px-5 w-40 text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#C6C6CD]/25 text-sm text-[#1B1B1D]">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="h-14 hover:bg-[#F6F3F5]/20 transition-colors group">
                  {/* User info */}
                  <td className="py-2 px-5">
                    <div className="flex items-center gap-3">
                      {u.avatarUrl ? (
                        <img
                          src={u.avatarUrl}
                          alt={u.name}
                          className="w-8 h-8 rounded-full object-cover border border-[#C6C6CD]/30"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs">
                          {u.name.split(" ").map(n => n[0]).join("")}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className={`font-semibold leading-tight ${u.status === "Inactive" ? "text-gray-400 line-through" : "text-[#1B1B1D]"}`}>
                          {u.name}
                        </p>
                        <p className="text-xs text-[#818486] font-mono mt-0.5">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  
                  {/* Role */}
                  <td className="py-2 px-5 font-medium">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold ${
                      u.role === "Admin" 
                        ? "bg-purple-50 text-purple-700" 
                        : u.role === "Agent" 
                        ? "bg-blue-50 text-blue-700" 
                        : "bg-gray-100 text-gray-700"
                    }`}>
                      {u.role}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="py-2 px-5 select-none">
                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold ${
                      u.status === "Active"
                        ? "bg-green-50 text-green-700"
                        : "bg-gray-100 text-gray-500"
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${u.status === "Active" ? "bg-green-600" : "bg-gray-400"}`} />
                      {u.status}
                    </span>
                  </td>

                  {/* Last Active */}
                  <td className="py-2 px-5 text-xs font-mono text-[#818486]">
                    {u.lastActive}
                  </td>

                  {/* Actions */}
                  <td className="py-2 px-5 text-right">
                    <div className="flex items-center justify-end gap-1 select-none">
                      {u.status === "Active" ? (
                        <button
                          onClick={() => onDeactivateUser(u.id)}
                          title="Deactivate Member"
                          className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                        >
                          <ToggleRight className="w-5 h-5" />
                        </button>
                      ) : (
                        <button
                          onClick={() => onActivateUser(u.id)}
                          title="Activate Member"
                          className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors cursor-pointer"
                        >
                          <ToggleLeft className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add User Modal Dialog Popup */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-[#1B1B1D]/20 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-xl shadow-[0px_10px_25px_-5px_rgba(0,0,0,0.15)] border border-[#C6C6CD]/40 overflow-hidden transform scale-100 transition-all">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-[#C6C6CD]/40 flex justify-between items-center bg-[#F6F3F5]">
              <h3 className="font-bold text-lg text-[#1B1B1D]">Add New User</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-[#818486] hover:text-[#1B1B1D] p-1 rounded-md hover:bg-gray-200 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit}>
              <div className="p-6 flex flex-col gap-4">
                {/* Full Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-[#1B1B1D]">Full Name</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Jane Doe"
                    className="h-10 px-3 rounded-lg border border-[#C6C6CD] focus:border-[#0051D5] focus:ring-2 focus:ring-[#0051D5]/20 bg-[#F6F3F5]/30 text-sm outline-none transition-all"
                  />
                </div>

                {/* Email Address */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-[#1B1B1D]">Email Address</label>
                  <input
                    type="email"
                    required
                    value={emailAddress}
                    onChange={(e) => setEmailAddress(e.target.value)}
                    placeholder="jane@enterprise.com"
                    className="h-10 px-3 rounded-lg border border-[#C6C6CD] focus:border-[#0051D5] focus:ring-2 focus:ring-[#0051D5]/20 bg-[#F6F3F5]/30 text-sm outline-none transition-all"
                  />
                </div>

                {/* Role dropdown */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-[#1B1B1D]">Role</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as User["role"])}
                    className="w-full h-10 px-3 rounded-lg border border-[#C6C6CD] focus:border-[#0051D5] focus:ring-2 focus:ring-[#0051D5]/20 bg-white text-sm outline-none transition-all cursor-pointer"
                  >
                    <option value="Employee">Employee</option>
                    <option value="Agent">Agent</option>
                    <option value="Admin">Admin</option>
                  </select>
                </div>

                {/* Helper Card */}
                <div className="mt-2 p-3 bg-[#0051D5]/5 border border-[#0051D5]/10 rounded-lg flex gap-3 items-start select-none">
                  <Info className="w-5 h-5 text-[#0051D5] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#45464D] leading-relaxed">
                    An invitation email will be sent automatically. The user will be required to set up their password upon first login.
                  </p>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="px-6 py-4 border-t border-[#C6C6CD]/40 bg-[#F6F3F5] flex justify-end gap-3 select-none">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="h-10 px-4 rounded-lg text-xs font-semibold text-[#45464D] hover:bg-gray-200 transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-10 px-5 bg-[#0051D5] hover:bg-[#003EA8] text-white rounded-lg text-xs font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
                >
                  Send Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
