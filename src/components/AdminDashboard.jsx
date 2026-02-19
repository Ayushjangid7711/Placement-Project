import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; 
import { 
  LayoutDashboard, Building, MessageSquare, LogOut, 
  Settings, Search, Filter, MoreHorizontal, Eye,
  ShieldAlert, ChevronRight 
} from "lucide-react";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("registrations");
  const navigate = useNavigate();

  const handleLogout = () => {
   
    navigate("/"); 
  };

  return (
    <div className="min-h-screen bg-[#0f0a0a] flex text-slate-300 selection:bg-red-500/30">
      {/* Sidebar */}
      <aside className="w-72 border-r border-red-900/20 bg-[#161111] p-6 flex flex-col justify-between sticky top-0 h-screen">
        <div>
          <div className="flex items-center gap-3 mb-10 px-2">
            <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-900/40">
              <ShieldAlert className="text-white" size={24} />
            </div>
            <h1 className="text-white font-black italic tracking-tighter text-xl uppercase">Admin Core</h1>
          </div>

          <nav className="space-y-2">
            <NavBtn active={activeTab === "dash"} icon={<LayoutDashboard size={20}/>} label="Dashboard" onClick={() => setActiveTab("dashboard")} />
            <NavBtn active={activeTab === "registrations"} icon={<Building size={20}/>} label="Companies" onClick={() => setActiveTab("registrations")} />
            <NavBtn active={activeTab === "messages"} icon={<MessageSquare size={20}/>} label="Inquiries" onClick={() => setActiveTab("messages")} />
            <NavBtn active={activeTab === "settings"} icon={<Settings size={20}/>} label="Settings" onClick={() => setActiveTab("settings")} />
          </nav>
        </div>

        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 text-slate-500 hover:text-red-500 font-bold px-4 py-3 transition-all hover:bg-red-500/5 rounded-xl group"
        >
          <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" /> Logout
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-10 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div className="animate-in fade-in slide-in-from-left-4 duration-500">
            <div className="flex items-center gap-2 text-red-500 text-xs font-bold uppercase tracking-[0.2em] mb-1">
              Management Portal <ChevronRight size={12} />
            </div>
            <h2 className="text-4xl font-black text-white capitalize tracking-tight">{activeTab}</h2>
          </div>
          
          <div className="flex items-center gap-4 bg-[#1a1414] p-2 pr-5 rounded-2xl border border-red-900/10 shadow-xl">
            <div className="w-10 h-10 bg-gradient-to-tr from-red-600 to-red-400 rounded-xl shadow-inner" />
            <div>
              <p className="text-white text-xs font-bold leading-none">Ayush Jangid</p>
              <p className="text-red-500 text-[10px] font-bold tracking-widest uppercase mt-1">Superuser</p>
            </div>
          </div>
        </header>

        {/* Data Management Section */}
        <div className="bg-[#161111] rounded-[2rem] border border-red-900/10 overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-500">
          {/* Table Header / Controls */}
          <div className="p-6 border-b border-red-900/10 flex justify-between bg-white/[0.02]">
            <div className="relative group max-w-sm w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-red-500 transition-colors" size={16} />
              <input 
                className="w-full bg-[#0f0a0a] border border-slate-800 rounded-xl pl-12 pr-4 py-3 text-sm text-white focus:border-red-600 focus:ring-4 focus:ring-red-600/5 outline-none transition-all" 
                placeholder={`Search ${activeTab}...`} 
              />
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 bg-[#1a1414] text-slate-300 px-5 py-2.5 rounded-xl text-xs font-bold border border-red-900/20 hover:bg-red-600 hover:text-white transition-all">
                <Filter size={14} /> Filters
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-slate-500 text-[10px] font-bold uppercase tracking-widest border-b border-red-900/10 bg-white/[0.01]">
                  <th className="px-8 py-5">Source / Org</th>
                  <th className="px-8 py-5">Primary Contact</th>
                  <th className="px-8 py-5">Date Received</th>
                  <th className="px-8 py-5">Status</th>
                  <th className="px-8 py-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-red-900/5">
                {activeTab === "registrations" ? (
                  <>
                    <AdminRow name="Google Cloud" hr="Sarah Parker" date="12 Feb 2026" status="Pending" />
                    <AdminRow name="Adobe Systems" hr="James Miller" date="10 Feb 2026" status="Approved" />
                    <AdminRow name="Netflix Inc" hr="Diana Rose" date="09 Feb 2026" status="Pending" />
                    <AdminRow name="IVP" hr="Amit Rana" date="31 July 2025" status="Pending" />
                  </>
                ) : (
                  <>
                    <AdminRow name="Support Request" hr="Rahul Sharma" date="11 Feb 2026" status="Urgent" />
                    <AdminRow name="Partnership Info" hr="Anita Desai" date="08 Feb 2026" status="Read" />
                    <AdminRow name="Technical Issue" hr="Harsh Goel" date="21 Oct 2025" status="Urgent" />
                  </>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}



function NavBtn({ icon, label, active, onClick }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl font-bold text-sm transition-all duration-300 ${
        active 
        ? "bg-red-600 text-white shadow-lg shadow-red-900/40 translate-x-1" 
        : "text-slate-500 hover:bg-red-900/10 hover:text-red-400"
      }`}
    >
      <span className={active ? "animate-pulse" : ""}>{icon}</span>
      {label}
    </button>
  );
}

function AdminRow({ name, hr, date, status }) {
  return (
    <tr className="group hover:bg-red-600/[0.02] transition-colors">
      <td className="px-8 py-6">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-[#1a1414] rounded-xl flex items-center justify-center font-black text-sm text-red-500 border border-red-900/20 group-hover:border-red-600/50 transition-all shadow-lg">
            {name[0]}
          </div>
          <span className="text-white font-bold tracking-tight">{name}</span>
        </div>
      </td>
      <td className="px-8 py-6">
        <p className="text-slate-200 text-sm font-semibold leading-none">{hr}</p>
        <p className="text-slate-600 text-[11px] mt-1 italic">Verified Official</p>
      </td>
      <td className="px-8 py-6 text-slate-500 text-xs font-mono">{date}</td>
      <td className="px-8 py-6">
        <span className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-tighter border ${
          status === "Approved" || status === "Read" 
          ? "bg-emerald-500/5 text-emerald-500 border-emerald-500/20" 
          : "bg-red-500/5 text-red-500 border-red-500/20"
        }`}>
          {status}
        </span>
      </td>
      <td className="px-8 py-6 text-right">
        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button title="View Details" className="p-2 text-slate-500 hover:text-white hover:bg-slate-800 rounded-lg transition-all"><Eye size={18} /></button>
          <button title="Options" className="p-2 text-slate-500 hover:text-red-500 hover:bg-red-500/5 rounded-lg transition-all"><MoreHorizontal size={18} /></button>
        </div>
      </td>
    </tr>
  );
}