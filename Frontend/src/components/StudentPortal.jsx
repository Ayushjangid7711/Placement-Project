import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Lock, Mail, GraduationCap, ArrowRight } from "lucide-react";

export default function StudentPortal() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      navigate("/student-dashboard"); 
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f0a0a] p-4 relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-red-900/10 blur-[120px] rounded-full" />
      
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-red-600 rounded-[2rem] shadow-2xl shadow-red-900/40 mb-6 rotate-3 hover:rotate-0 transition-transform duration-500">
            <GraduationCap className="text-white" size={40} />
          </div>
          <h1 className="text-4xl font-black text-white tracking-tighter italic uppercase">Student Hub</h1>
          <p className="text-slate-500 mt-2 font-medium">Access your placement profile & records</p>
        </div>

        <div className="bg-[#161111] p-10 rounded-[2.5rem] shadow-2xl border border-red-900/20">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1 mb-2 block">Student Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-red-500 transition-colors" size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#0f0a0a] border border-slate-800 rounded-2xl pl-12 pr-4 py-4 text-white outline-none focus:border-red-600 transition-all placeholder:text-slate-700"
                  placeholder="enrollment@bvicam.in"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1 mb-2 block">Security Pass</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-red-500 transition-colors" size={18} />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#0f0a0a] border border-slate-800 rounded-2xl pl-12 pr-12 py-4 text-white outline-none focus:border-red-600 transition-all placeholder:text-slate-700"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 hover:text-red-500 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-2xl font-bold shadow-xl shadow-red-900/20 transition-all flex items-center justify-center gap-2 active:scale-95 group"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>Sign into Dashboard <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-800/50 flex flex-col items-center gap-4">
             <button className="text-xs font-bold text-slate-500 hover:text-red-500 transition-colors uppercase tracking-widest">Forgot Password?</button>
             <p className="text-[11px] text-slate-600">Secure Student Access • BVICAM Placement Cell</p>
          </div>
        </div>
      </div>
    </div>
  );
}