import React, { useState } from 'react';
import { Building2, Mail, Globe, ArrowRight, ShieldCheck, Trophy, Rocket } from 'lucide-react';

export default function RedPortal() {
  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="flex min-h-screen bg-[#fffafa]">
      {/* --- LEFT SIDE: THE BRAND PANEL --- */}
      <div className="hidden lg:flex w-[40%] bg-[#991b1b] p-16 flex-col justify-between text-white relative overflow-hidden">
        {/* Abstract Background Decoration */}
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="90" cy="10" r="40" fill="white" />
            <circle cx="10" cy="90" r="30" fill="white" />
          </svg>
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <div className="bg-white p-2 rounded-xl shadow-lg shadow-red-950/20">
              <Rocket className="text-red-700" size={24} />
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase italic">RedPulse</span>
          </div>

          <h1 className="text-5xl font-extrabold leading-[1.1] mb-8">
            Empower your <br />
            <span className="text-red-200">Engineering Team.</span>
          </h1>
          
          <div className="space-y-8">
            <Feature icon={<Trophy />} title="Elite Talent" desc="Access top 1% of vetted student developers." />
            <Feature icon={<ShieldCheck />} title="Verified Profiles" desc="Every candidate is pre-screened for skills." />
          </div>
        </div>

        <div className="relative z-10 pt-10 border-t border-red-500/30">
          <p className="text-red-100 text-sm font-medium">
            Join 200+ companies hiring this season.
          </p>
        </div>
      </div>

      {/* --- RIGHT SIDE: THE FORM PANEL --- */}
      <div className="w-full lg:w-[60%] flex items-center justify-center p-8 md:p-24">
        <div className="max-w-xl w-full">
          <div className="mb-10">
            <h2 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">Register Organization</h2>
            <p className="text-slate-500 font-medium">Please provide your official business details below.</p>
          </div>

          <form className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-red-600 uppercase tracking-widest border-b border-red-100 pb-2">Business Identity</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Company Name" name="companyName" onChange={handleChange} />
                <Input label="Industry" name="industry" onChange={handleChange} />
              </div>
              <Input label="Website" icon={<Globe size={18}/>} placeholder="https://..." />
            </div>

            <div className="space-y-4 pt-4">
              <h3 className="text-xs font-bold text-red-600 uppercase tracking-widest border-b border-red-100 pb-2">HR Representative</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Full Name" name="hrName" />
                <Input label="Direct Email" type="email" icon={<Mail size={18}/>} />
              </div>
            </div>

            <button className="w-full bg-red-600 hover:bg-red-700 active:scale-[0.98] text-white py-4 rounded-2xl font-bold mt-8 shadow-2xl shadow-red-200 flex items-center justify-center gap-3 transition-all">
              Complete Registration <ArrowRight size={20} />
            </button>
          </form>

          <p className="text-center mt-8 text-sm text-slate-400">
            Already have an account? <span className="text-red-600 font-bold cursor-pointer hover:underline">Sign In</span>
          </p>
        </div>
      </div>
    </div>
  );
}

// --- Internal Helper Components ---

function Feature({ icon, title, desc }) {
  return (
    <div className="flex gap-4">
      <div className="text-red-300 pt-1">{icon}</div>
      <div>
        <h4 className="font-bold text-lg text-white">{title}</h4>
        <p className="text-red-100/70 text-sm">{desc}</p>
      </div>
    </div>
  );
}

function Input({ label, icon, ...props }) {
  return (
    <div className="space-y-1.5">
      <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider ml-1">{label}</label>
      <div className="relative group">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-red-600 transition-colors">
            {icon}
          </div>
        )}
        <input 
          {...props} 
          className={`w-full bg-slate-50 border border-slate-100 rounded-2xl ${icon ? 'pl-11' : 'pl-5'} pr-5 py-3.5 focus:bg-white focus:ring-4 focus:ring-red-600/5 focus:border-red-600 outline-none transition-all font-medium placeholder:text-slate-300`} 
        />
      </div>
    </div>
  );
}