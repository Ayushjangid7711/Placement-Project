import React from 'react';
import { FaLinkedin, FaQuoteLeft } from 'react-icons/fa'; 
import placement8 from '../assets/placement8.jpg';
import placement9 from '../assets/placement9.jpg';
import placement10 from '../assets/placement10.jpeg';
import placement11 from '../assets/placement11.jpeg';

const alumniData = [
  {
    name: "Rahul Sharma",
    role: "Software Engineer",
    company: "Google",
    year: "2021",
    image: placement8,
    description: "Contributing to scalable backend systems and mentoring junior developers at Google's Mountain View HQ."
  },
  {
    name: "Arjun Jain",
    role: "Data Scientist",
    company: "Wipro",
    year: "2020",
    image: placement8,
    description: "Leveraging machine learning models to improve supply chain efficiency and predictive maintenance."
  },
  {
    name: "Ekta Gupta",
    role: "Cloud Architect",
    company: "Microsoft",
    year: "2022",
    image: placement9,
    description: "Designing resilient cloud-native architectures and optimizing Azure infrastructure for global enterprises."
  },
  {
    name: "Aman Gupta",
    role: "Full Stack Developer",
    company: "Meta",
    year: "2022",
    image: placement10,
    description: "Building immersive user interfaces and high-performance APIs for next-generation social platforms."
  },
  {
    name: "Siddharth Malhotra",
    role: "Cybersecurity Analyst",
    company: "IBM",
    year: "2021",
    image: placement11,
    description: "Implementing robust security protocols and conducting threat intelligence to protect enterprise data."
  },
  {
    name: "Ananya Reddy",
    role: "Product Manager",
    company: "Amazon",
    year: "2019",
    image: placement8,
    description: "Defining product roadmaps and leading cross-functional teams to launch customer-centric features."
  },
  {
    name: "Vikram Singh",
    role: "DevOps Engineer",
    company: "Netflix",
    year: "2020",
    image: placement9,
    description: "Automating CI/CD pipelines and managing containerized deployments for seamless global streaming."
  },
  {
    name: "Megha Kapoor",
    role: "UI/UX Designer",
    company: "Adobe",
    year: "2023",
    image: placement10,
    description: "Creating intuitive design systems and enhancing user engagement through research-driven interfaces."
  }
];
const Alumni = () => {
  return (
    <section className="bg-slate-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-red-700 font-bold uppercase tracking-widest text-sm mb-2">Success Stories</h2>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">
            Our <span className="text-red-700">Alumni</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Our graduates are making an impact at the world's most innovative companies.
          </p>
          <div className="w-24 h-1 bg-red-700 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {alumniData.map((alumni, index) => (
            <div 
              key={index} 
              className="group bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 relative overflow-hidden"
            >
              {/* Subtle Decorative Background */}
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <FaQuoteLeft size={40} />
              </div>

              {/* Profile Image with Ring Effect */}
              <div className="relative mb-6 mx-auto w-32 h-32">
                <div className="absolute inset-0 bg-gradient-to-tr from-red-700 to-red-400 rounded-full animate-pulse group-hover:animate-none opacity-20 group-hover:opacity-100 transition-opacity"></div>
                <img 
                  src={alumni.image || 'https://via.placeholder.com/150'} 
                  alt={alumni.name} 
                  className="relative w-full h-full object-cover rounded-full border-4 border-white shadow-lg group-hover:scale-105 transition-transform duration-300" 
                />
              </div>

              {/* Information */}
              <div className="text-center">
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-red-700 transition-colors">
                  {alumni.name}
                </h3>
                <p className="text-red-600 font-semibold text-sm mb-1 uppercase tracking-tighter">
                  {alumni.role}
                </p>
                <div className="inline-block px-3 py-1 bg-slate-100 rounded-full text-xs font-bold text-slate-600 mb-4">
                  {alumni.company}
                </div>
                
                <p className="text-gray-500 text-sm leading-relaxed mb-6 italic">
                  "{alumni.description}"
                </p>

                {/* Card Footer */}
                <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400">Batch of {alumni.year}</span>
                  <a href="#" className="text-slate-300 hover:text-[#0077b5] transition-colors">
                    <FaLinkedin size={20} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <button className="bg-slate-900 text-white px-8 py-3 rounded-full font-bold hover:bg-red-700 transition-all shadow-lg hover:shadow-red-200">
            Connect with Alumni
          </button>
        </div>
      </div>
    </section>
  );
};

export default Alumni;