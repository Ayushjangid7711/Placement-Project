import React, { useState, useEffect } from 'react';
import placement1 from '../assets/placement1.jpg';
import placement2 from '../assets/placement2.jpg';
import placement3 from '../assets/placement3.avif';
import { ChevronLeft, ChevronRight } from 'lucide-react'; // Better icons

// Sub-components
import DirectorMessage from './DirectorMessage';
import WhoWeAre from './WhoWeAre';
import EdgeSection from './EdgeSection';
import Alumni from './Alumni';
import Eligibility from './Eligibility';

export default function Home() {
  const slides = [
    {
      img: placement1,
      title: "Shape Your Future",
      subtitle: "Join the elite 10% of developers getting placed at top tech giants."
    },
    {
      img: placement2,
      title: "World-Class Mentorship",
      subtitle: "Learn directly from industry experts with years of experience."
    },
    {
      img: placement3,
      title: "Proven Track Record",
      subtitle: "Over 500+ alumni working in companies like Google, Meta, and Microsoft."
    }
  ];

  const [index, setIndex] = useState(0);

  // Auto-play logic
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [index]);

  const nextSlide = () => setIndex((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  return (
    <div className="bg-white">
      {/* --- HERO CAROUSEL --- */}
      <section className="relative w-full h-[90vh] overflow-hidden group">
        <div
          className="flex h-full transition-transform duration-1000 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide, i) => (
            <div key={i} className="w-full h-full flex-shrink-0 relative">
              {/* Dark Overlay for Text Readability */}
              <div className="absolute inset-0 bg-black/40 z-10" />
              
              <img
                src={slide.img}
                alt={slide.title}
                className="w-full h-full object-cover"
              />

              {/* Text Content */}
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6">
                <h1 className="text-white text-5xl md:text-7xl font-extrabold mb-4 animate-fade-in-up">
                  {slide.title}
                </h1>
                <p className="text-slate-200 text-lg md:text-xl max-w-2xl mb-8">
                  {slide.subtitle}
                </p>
                <div className="flex gap-4">
                  <button className="bg-red-700 hover:bg-red-800 text-white px-8 py-3 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg">
                    Explore Programs
                  </button>
                  <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-3 rounded-full font-bold transition-all">
                    View Placements
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* NAV BUTTONS (Hidden until hover) */}
        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-30 opacity-0 group-hover:opacity-100 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white p-3 rounded-full transition-all"
        >
          <ChevronLeft size={32} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-30 opacity-0 group-hover:opacity-100 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white p-3 rounded-full transition-all"
        >
          <ChevronRight size={32} />
        </button>

        {/* SLIDE INDICATORS (Dashes) */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-3">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-1.5 transition-all duration-500 rounded-full ${
                index === i ? "w-12 bg-red-600" : "w-6 bg-white/50"
              }`}
            />
          ))}
        </div>
      </section>

      {/* --- CONTENT SECTIONS --- */}
      <div className="space-y-0">
         <DirectorMessage />
         <WhoWeAre />
         <EdgeSection />
         <Alumni />
         <Eligibility />
      </div>
    </div>
  );
}