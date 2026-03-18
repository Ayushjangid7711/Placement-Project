import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Assumes you use react-router
import { Lock, User, LogIn, ShieldAlert } from "lucide-react";

export default function AdminLogin() {
  const [credentials, setCredentials] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Simple logic: Redirect to /admin on submit
    if (credentials.username === "admin" && credentials.password === "admin123") {
      navigate("/admin");
    } else {
      setError("Invalid Administrative Credentials");
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0a0a] flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/10 blur-[120px] rounded-full" />
      </div>

      <div className="w-full max-w-md relative">
        <div className="bg-[#161111]/80 backdrop-blur-xl border border-red-900/30 p-10 rounded-[2.5rem] shadow-2xl">
          <div className="text-center mb-10">
            <div className="inline-flex p-4 bg-red-600/10 rounded-2xl mb-4 border border-red-600/20">
              <Lock className="text-red-600" size={32} />
            </div>
            <h2 className="text-3xl font-black text-white tracking-tight">Admin Access</h2>
            <p className="text-slate-500 text-sm mt-2 font-medium">System Management Portal</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Identity</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-red-500 transition-colors" size={18} />
                <input 
                  type="text" 
                  className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl pl-12 pr-4 py-4 text-white outline-none focus:border-red-600 transition-all font-medium" 
                  placeholder="Username"
                  onChange={(e) => setCredentials({...credentials, username: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Passkey</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-red-500 transition-colors" size={18} />
                <input 
                  type="password" 
                  className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl pl-12 pr-4 py-4 text-white outline-none focus:border-red-600 transition-all font-medium" 
                  placeholder="••••••••"
                  onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-500 text-xs font-bold animate-pulse bg-red-500/5 p-3 rounded-lg border border-red-500/20">
                <ShieldAlert size={14} /> {error}
              </div>
            )}

            <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-2xl font-bold shadow-xl shadow-red-900/20 flex items-center justify-center gap-2 transition-all active:scale-95 group">
              Authenticate <LogIn size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}