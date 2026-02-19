import React from 'react';
import { Mail, User, MapPin, Globe, Github, Linkedin, ExternalLink, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0f0a0a] text-slate-400 py-16 px-6 border-t border-red-900/30">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Section 1: Branding & Creator */}
        <div className="space-y-6">
          <div>
            <h3 className="text-white text-xl font-bold mb-6 flex items-center gap-2">
              <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center shadow-lg shadow-red-900/20">
                <Globe size={18} className="text-white" />
              </div>
              Developer Profile
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 group cursor-pointer">
                <div className="p-2 bg-red-950/30 rounded-full group-hover:bg-red-600 transition-all duration-300">
                  <User size={16} className="text-red-500 group-hover:text-white" />
                </div>
                <div>
                  <p className="font-bold text-slate-100 leading-none">Ayush Jangid</p>
                  <p className="text-xs text-red-500/80 mt-1 uppercase tracking-widest font-semibold">Full Stack Developer</p>
                </div>
              </div>

              <a href="mailto:ayush@email.com" className="flex items-center gap-3 hover:text-red-400 transition-colors group">
                <Mail size={18} className="text-red-900 group-hover:text-red-500 transition-colors" />
                <span className="text-sm">ayush@email.com</span>
              </a>
            </div>
          </div>
          
          <div className="flex gap-4 pt-2">
            <button className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl hover:bg-red-600 hover:border-red-600 hover:text-white transition-all hover:-translate-y-1 shadow-xl">
              <Github size={20} />
            </button>
            <button className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl hover:bg-red-700 hover:border-red-700 hover:text-white transition-all hover:-translate-y-1 shadow-xl">
              <Linkedin size={20} />
            </button>
          </div>
        </div>

        {/* Section 2: Navigation Links */}
        <div>
          <h3 className="text-white text-lg font-bold mb-6 flex items-center gap-2">
            <span className="w-1 h-5 bg-red-600 rounded-full"></span>
            Quick Navigation
          </h3>
          <ul className="space-y-3">
            {['Home', 'Alumni Success', 'Student Portal', 'Placement Cell', 'Privacy Policy'].map((item) => (
              <li key={item}>
                <a href="#" className="hover:text-red-500 flex items-center gap-2 group transition-all text-sm">
                  <ChevronRight size={14} className="text-red-900 group-hover:text-red-600 transition-colors" />
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Section 3: Map Section */}
        <div className="space-y-4">
          <h3 className="text-white text-lg font-bold flex items-center gap-2">
            <MapPin size={20} className="text-red-600" />
            Our Location
          </h3>
          <div className="rounded-2xl overflow-hidden border border-red-900/20 shadow-2xl h-48 group relative">
            {/* Subtle Red Overlay */}
            <div className="absolute inset-0 bg-red-950/10 group-hover:bg-transparent transition-colors z-10 pointer-events-none"></div>
            <iframe
              title="Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.95712165243!2d77.1002381763137!3d28.675988582766336!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d0391d8e1291b%3A0xe10433a017b2b8e3!2sBharati%20Vidyapeeth's%20Institute%20of%20Computer%20Applications%20and%20Management%20(BVICAM)!5e0!3m2!1sen!2sin!4v1700000000000"
              className="w-full h-full grayscale invert-[0.9] hue-rotate-[330deg] opacity-70 group-hover:opacity-100 transition-all duration-500"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
          <div className="flex justify-between items-start mt-2">
            <p className="text-xs text-slate-500 leading-relaxed">
              Paschim Vihar,<br />New Delhi - 110063
            </p>
            <a href="#" className="text-red-500 hover:text-red-400 text-xs font-bold flex items-center gap-1 transition-colors uppercase tracking-tighter">
              Directions <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-red-900/20 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-500">
        <p className="flex items-center gap-1.5">
          © 2026 All Rights Reserved. Built with <Heart size={14} className="text-red-600 fill-red-600 animate-pulse" /> by Ayush.
        </p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-red-500 transition-colors uppercase tracking-widest">Terms</a>
          <a href="#" className="hover:text-red-500 transition-colors uppercase tracking-widest">Support</a>
        </div>
      </div>
    </footer>
  );
};

// Helper for the list icons
const ChevronRight = ({ size, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m9 18 6-6-6-6"/></svg>
);

export default Footer;