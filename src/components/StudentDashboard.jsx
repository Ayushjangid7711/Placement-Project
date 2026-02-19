import React from 'react';
import { 
  User, BookOpen, Briefcase, FileText, CheckCircle2, 
  Clock, Calendar, TrendingUp, LogOut, Search, GraduationCap
} from 'lucide-react';

export default function StudentDashboard() {
  return (
    <div className="min-h-screen bg-[#0f0a0a] text-slate-300 flex">
      {/* Dashboard Sidebar */}
      <aside className="w-20 lg:w-64 bg-[#161111] border-r border-red-900/20 p-6 flex flex-col items-center lg:items-start">
        <div className="flex items-center gap-3 mb-12 px-2">
          <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-900/40">
            <GraduationCap className="text-white" size={24} />
          </div>
          <span className="hidden lg:block text-white font-black tracking-tighter text-xl italic uppercase">StudentHub</span>
        </div>

        <nav className="space-y-4 w-full">
          <SidebarLink icon={<User size={20}/>} label="Profile" active />
          <SidebarLink icon={<Briefcase size={20}/>} label="Applications" />
          <SidebarLink icon={<FileText size={20}/>} label="Resumes" />
          <SidebarLink icon={<Calendar size={20}/>} label="Schedules" />
        </nav>

        <button className="mt-auto flex items-center gap-3 text-slate-500 hover:text-red-500 font-bold px-4 py-3 transition-colors">
          <LogOut size={20} /> <span className="hidden lg:block">Logout</span>
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h2 className="text-3xl font-black text-white tracking-tight">Welcome, Ayush!</h2>
            <p className="text-slate-500 mt-1">MCA 2024-2026 • Enrollment: 01416...</p>
          </div>
          <div className="flex gap-4">
            <div className="bg-red-600/10 border border-red-600/20 px-4 py-2 rounded-xl text-red-500 text-sm font-bold flex items-center gap-2 animate-pulse">
              <TrendingUp size={16}/> Placement: Active
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <StatCard title="Applied Roles" value="14" icon={<Briefcase className="text-red-500"/>} trend="+2 this week" />
          <StatCard title="Interview Calls" value="03" icon={<Clock className="text-amber-500"/>} trend="Next: Tomorrow" />
          <StatCard title="Eligibility" value="98%" icon={<CheckCircle2 className="text-emerald-500"/>} trend="Verified" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main List */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Calendar size={20} className="text-red-600" /> Upcoming Drives
            </h3>
            <div className="bg-[#161111] rounded-[2rem] border border-red-900/10 overflow-hidden shadow-2xl">
              <table className="w-full text-left">
                <thead className="bg-white/[0.02] text-[10px] uppercase font-bold text-slate-500 tracking-widest border-b border-red-900/10">
                  <tr>
                    <th className="px-8 py-5">Company</th>
                    <th className="px-8 py-5">Position</th>
                    <th className="px-8 py-5">Date</th>
                    <th className="px-8 py-5">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-red-900/5">
                  <CompanyRow name="Microsoft" role="SDE Intern" date="15 Feb" />
                  <CompanyRow name="Accenture" role="Associate Dev" date="18 Feb" />
                  <CompanyRow name="TCS Ninja" role="Developer" date="22 Feb" />
                </tbody>
              </table>
            </div>
          </div>

          {/* Profile Sidebar Info */}
          <div className="space-y-6">
             <h3 className="text-xl font-bold text-white">Profile Strength</h3>
             <div className="bg-red-900/5 border border-red-900/20 p-8 rounded-[2rem] text-center">
                <div className="w-32 h-32 border-4 border-red-600 border-t-transparent rounded-full mx-auto flex items-center justify-center mb-4 rotate-12">
                   <span className="text-2xl font-black text-white -rotate-12">85%</span>
                </div>
                <p className="text-sm font-medium text-slate-400">Complete your secondary skills to reach 100%</p>
                <button className="mt-6 w-full bg-white/5 hover:bg-white/10 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all">Update CV</button>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// --- Helper Components ---

function StatCard({ title, value, icon, trend }) {
  return (
    <div className="bg-[#161111] p-8 rounded-[2rem] border border-red-900/10 hover:border-red-600/30 transition-all group">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-[#0f0a0a] rounded-2xl group-hover:scale-110 transition-transform">{icon}</div>
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{trend}</span>
      </div>
      <p className="text-slate-500 text-sm font-medium">{title}</p>
      <h4 className="text-4xl font-black text-white mt-1">{value}</h4>
    </div>
  );
}

function SidebarLink({ icon, label, active }) {
  return (
    <div className={`flex items-center gap-4 px-4 py-4 rounded-2xl font-bold text-sm cursor-pointer transition-all ${
      active ? "bg-red-600 text-white shadow-xl shadow-red-900/40" : "text-slate-500 hover:text-red-500 hover:bg-red-900/5"
    }`}>
      {icon} <span className="hidden lg:block">{label}</span>
    </div>
  );
}

function CompanyRow({ name, role, date }) {
  return (
    <tr className="hover:bg-red-900/5 transition-colors group">
      <td className="px-8 py-6 text-white font-bold">{name}</td>
      <td className="px-8 py-6 text-slate-500 text-sm font-medium">{role}</td>
      <td className="px-8 py-6 text-red-500 text-xs font-bold font-mono uppercase">{date}</td>
      <td className="px-8 py-6">
        <button className="text-[10px] font-black uppercase text-white bg-red-600 px-4 py-2 rounded-lg hover:bg-red-700 transition-all opacity-0 group-hover:opacity-100">Apply</button>
      </td>
    </tr>
  );
}