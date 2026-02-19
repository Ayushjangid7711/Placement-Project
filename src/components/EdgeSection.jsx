import React, { useState } from 'react';
// Import your icons or images here
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'; 

const data = [
  {
    name: 'Indus Valley Partners',
    color: 'border-blue-500',
    logo: 'IVP', // Replace with <img src={...} />
    bg: 'bg-blue-50'
  },
  {
    name: 'Amazon',
    color: 'border-orange-500',
    logo: 'amazon',
    bg: 'bg-orange-50'
  },
  {
    name: 'Infosys',
    color: 'border-green-500',
    logo: 'Infosys',
    bg: 'bg-green-50'
  },
  {
    name: 'Cvent',
    color: 'border-red-600',
    logo: 'cvent',
    bg: 'bg-red-50'
  },
];

const Recruiters = () => {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header with Navigation Style */}
        <div className="flex items-end justify-between mb-12">
          <div className="text-left">
            <h2 className="text-red-700 font-bold uppercase tracking-widest text-sm mb-2">Our Partners</h2>
            <h1 className="text-4xl font-extrabold text-slate-900">
              Top <span className="text-red-700">Recruiters</span>
            </h1>
          </div>
          
          <div className="flex gap-3">
             <button className="p-3 border border-gray-200 rounded-full hover:bg-red-700 hover:text-white transition-all">
                <FaChevronLeft />
             </button>
             <button className="p-3 border border-gray-200 rounded-full hover:bg-red-700 hover:text-white transition-all">
                <FaChevronRight />
             </button>
          </div>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {data.map((company, index) => (
            <div 
              key={index}
              className={`group relative h-64 bg-white rounded-2xl border-b-8 ${company.color} shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col items-center justify-center p-6`}
            >
              {/* Subtle Background Decorative Circle */}
              <div className={`absolute -top-10 -right-10 w-32 h-32 ${company.bg} rounded-full opacity-50 group-hover:scale-150 transition-transform duration-700`}></div>

              {/* Company Logo Placeholder */}
              <div className="z-10 mb-6 bg-white p-4 rounded-xl shadow-inner border border-gray-50 group-hover:scale-110 transition-transform duration-300">
                 {/* This is where your placement7.avif or logos go */}
                 <span className="text-2xl font-black text-slate-300 italic uppercase">
                   {company.logo}
                 </span>
              </div>

              {/* Company Name */}
              <p className="z-10 text-lg font-bold text-slate-700 group-hover:text-red-700 transition-colors">
                {company.name}
              </p>

              {/* View Details Link (Shows on Hover) */}
              <button className="z-10 mt-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all text-xs font-bold text-red-700 uppercase tracking-tighter">
                View Statistics →
              </button>
            </div>
          ))}
        </div>

        {/* Design Option: Footer Link */}
        <div className="mt-16 text-center">
            <button className="px-8 py-3 bg-slate-900 text-white font-bold rounded-full hover:bg-red-700 transition-colors shadow-lg">
                View All 100+ Companies
            </button>
        </div>
      </div>
    </section>
  );
};

export default Recruiters;