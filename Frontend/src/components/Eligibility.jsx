import React from 'react';
import { 
  FaGraduationCap, FaExclamationTriangle, FaCode, 
  FaCalendarAlt, FaUserCheck, FaUserSlash 
} from 'react-icons/fa'; // Install react-icons for a professional touch

const eligibilityData = [
  {
    title: "Minimum CGPA",
    value: "7.0 / 10",
    description: "Students must have a minimum CGPA of 6.5 to be eligible.",
    icon: <FaGraduationCap className="text-red-700 text-2xl" />
  },
  {
    title: "Active Backlogs",
    value: "No",
    description: "Students should not have any active backlogs.",
    icon: <FaExclamationTriangle className="text-red-700 text-2xl" />
  },
  {
    title: "Eligible Branches",
    value: "CSE, IT, ECE, MCA",
    description: "Only students from listed branches are allowed.",
    icon: <FaCode className="text-red-700 text-2xl" />
  },
  {
    title: "Passing Year",
    value: "2022 - 2026",
    description: "Final year students graduating in 2026 are eligible.",
    icon: <FaCalendarAlt className="text-red-700 text-2xl" />
  },
  {
    title: "Attendance",
    value: "75%",
    description: "Minimum attendance requirement is 75%.",
    icon: <FaUserCheck className="text-red-700 text-2xl" />
  },
  {
    title: "Age Limit",
    value: "No Limit",
    description: "There is no age restriction for placements.",
    icon: <FaUserSlash className="text-red-700 text-2xl" />
  }
];

const Eligibility = () => {
  return (
    <section className="bg-gray-50 py-16 px-6 min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Placement Eligibility <span className="text-red-700">Criteria</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Review the requirements below to ensure your profile meets the standards for the current recruitment drive.
          </p>
          <div className="w-24 h-1 bg-red-700 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {eligibilityData.map((item, index) => (
            <div 
              key={index} 
              className="group bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-red-50 rounded-lg group-hover:bg-red-700 transition-colors duration-300">
                  {/* Icon color changes on hover */}
                  {React.cloneElement(item.icon, { 
                    className: "text-red-700 group-hover:text-white text-2xl transition-colors" 
                  })}
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Requirement</span>
              </div>
              
              <h3 className="text-gray-500 font-semibold text-sm uppercase tracking-wider">
                {item.title}
              </h3>
              
              <h2 className="text-2xl font-bold text-gray-900 mt-2 mb-3">
                {item.value}
              </h2>
              
              <p className="text-gray-600 text-sm leading-relaxed border-t border-gray-50 pt-4">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Eligibility;