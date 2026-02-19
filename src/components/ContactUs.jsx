import React, { useState } from "react";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Clock, 
  MessageSquare,
  User,
  AtSign,
  HelpCircle
} from "lucide-react";

function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API Delay
    setTimeout(() => {
      console.log("Contact Form Data:", formData);
      alert("Your message has been sent successfully!");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0f0a0a] flex items-center justify-center p-4 md:p-10 font-sans">
      <div className="max-w-6xl w-full bg-[#161111] rounded-[2rem] shadow-2xl border border-red-900/20 overflow-hidden grid grid-cols-1 lg:grid-cols-5">
        
        {/* --- LEFT SIDE: THE INFO PANEL (40%) --- */}
        <div className="lg:col-span-2 bg-red-900 p-8 md:p-12 text-white flex flex-col justify-between relative">
          {/* Abstract background glow */}
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-red-600/20 to-transparent pointer-events-none" />
          
          <div className="relative z-10">
            <h2 className="text-4xl font-black tracking-tight mb-4 uppercase italic">Reach Out</h2>
            <p className="text-red-100/80 font-medium mb-12">
              Our Placement & Training Cell is here to bridge the gap between talent and opportunity.
            </p>

            <div className="space-y-8">
              <ContactDetail 
                icon={<MapPin className="text-red-200" />} 
                title="Location" 
                content="Placement Cell, BVICAM, New Delhi" 
              />
              <ContactDetail 
                icon={<Phone className="text-red-200" />} 
                title="Call Us" 
                content="+91 98765 56763" 
              />
              <ContactDetail 
                icon={<Mail className="text-red-200" />} 
                title="Official Email" 
                content="mca@bvicam.ac.in" 
              />
            </div>
          </div>

          <div className="relative z-10 mt-12 pt-8 border-t border-red-400/30">
            <div className="flex items-center gap-3 text-red-100">
              <Clock size={18} />
              <span className="text-sm font-medium italic">Available: Mon — Fri (9AM - 5PM)</span>
            </div>
          </div>
        </div>

        {/* --- RIGHT SIDE: THE FORM PANEL (60%) --- */}
        <div className="lg:col-span-3 p-8 md:p-14 bg-[#161111]">
          <div className="mb-10">
            <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
              <MessageSquare className="text-red-600" /> Send a Message
            </h3>
            <div className="h-1 w-12 bg-red-600 rounded-full"></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InteractiveInput 
                label="Full Name" 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                icon={<User size={18}/>}
              />
              <InteractiveInput 
                label="Email Address" 
                name="email" 
                type="email"
                value={formData.email} 
                onChange={handleChange} 
                icon={<AtSign size={18}/>}
              />
            </div>

            <InteractiveInput 
              label="Subject" 
              name="subject" 
              value={formData.subject} 
              onChange={handleChange} 
              icon={<HelpCircle size={18}/>}
            />

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">Message</label>
              <textarea
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="How can we help you?"
                className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl p-4 text-slate-100 outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600 transition-all resize-none placeholder:text-slate-600"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-red-600 hover:bg-red-700 active:scale-[0.98] text-white py-4 rounded-2xl font-bold shadow-xl shadow-red-900/20 transition-all flex items-center justify-center gap-3 group"
            >
              {isSubmitting ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Send Message 
                  <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// --- Sub-Components ---

function ContactDetail({ icon, title, content }) {
  return (
    <div className="flex gap-4 group">
      <div className="p-3 bg-red-800/50 rounded-xl group-hover:bg-white group-hover:text-red-600 transition-all duration-300">
        {icon}
      </div>
      <div>
        <h4 className="text-xs font-bold text-red-200 uppercase tracking-widest">{title}</h4>
        <p className="text-lg font-medium text-white leading-snug">{content}</p>
      </div>
    </div>
  );
}

function InteractiveInput({ label, icon, ...props }) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">{label}</label>
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-red-500 transition-colors">
          {icon}
        </div>
        <input
          {...props}
          required
          className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl pl-11 pr-4 py-3.5 text-slate-100 outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600 transition-all placeholder:text-slate-700"
        />
      </div>
    </div>
  );
}

export default ContactUs;