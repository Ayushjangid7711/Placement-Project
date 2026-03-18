import React from "react";
import { NavLink, Link } from "react-router-dom"; 
import placement4 from '../assets/placement4.png';

export default function Navbar() {
  const getLinkClass = ({ isActive }) => 
    `transition-all duration-300 font-medium text-sm uppercase tracking-wider py-2 border-b-2 ${
      isActive 
        ? "text-red-700 border-red-700" 
        : "text-gray-600 border-transparent hover:text-red-700 hover:border-red-700"
    }`;

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-4 bg-white shadow-md">
      {/* Logo Container */}
      <div className="flex-shrink-0">
        <img 
          src={placement4}
          alt="Bharati Vidyapeeth Logo"
          className="w-52 h-auto object-contain"
        />
      </div>

      {/* Navigation Links */}
      <div className="flex items-center gap-8">
        <NavLink to="/" className={getLinkClass}>Home</NavLink>
        <NavLink to="/student" className={getLinkClass}>Student Portal</NavLink>
        <NavLink to="/downloads" className={getLinkClass}>Download</NavLink>
        <NavLink to="/companyregistration" className={getLinkClass}>Company Registration</NavLink>
        <NavLink to="/contactus" className={getLinkClass}>Contact Us</NavLink>
      </div>

      {/* 2. Changed from <button> to <Link> for routing */}
      <div className="hidden lg:block">
        <Link 
          to="/login" 
          className="bg-red-700 text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-red-800 transition-all shadow-lg shadow-red-200 active:scale-95 inline-block"
        >
          Login
        </Link>
      </div>
    </nav>
  );
}