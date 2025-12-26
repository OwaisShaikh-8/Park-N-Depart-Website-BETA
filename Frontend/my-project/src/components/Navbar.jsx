import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import navlogo from "../assets/images/navlogo.png";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";

const Navbar = () => {
    const location = useLocation();

  // Conditional class
  const navbarClass = location.pathname === "/" 
    ? "bg-transparent" 
    : "bg-[#F38030]"; // change 500 to your shade

  const [open, setOpen] = useState(false);

  const navLinks = [
    { label: "FAQ", href: "faq", },
    { label: "BLOG", href: "blogs", },
    { label: "Contact Us", href: "contact-us", }
  ];

  return (
    <nav  className={`w-full ${navbarClass} flex justify-center fixed py-[20px] z-50 px-4`}>
      <div className="relative w-full max-w-[920px]">
        <div className="w-full bg-white rounded-full border border-gray-200 px-4 md:px-6 py-3 md:py-4 flex items-center justify-between shadow-sm">

          {/* Logo */}
          <Link to={"/"} className="flex items-center">
            <img src={navlogo} alt="Logo" className="w-[120px] h-auto" />
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.label} className="flex items-center">
                <Link 
                  to={link.href} 
                  className="text-[14px] font-normal leading-none tracking-normal hover:text-gray-500 transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-1 flex items-center" 
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        <div
          className={`absolute top-[calc(100%+8px)] left-0 right-0 w-full bg-white rounded-2xl shadow-lg md:hidden overflow-hidden transition-all duration-300 ${
            open ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <ul className="px-6 py-4 space-y-4">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a 
                  href={link.href} 
                  className="block text-[14px] font-normal hover:text-gray-500 transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;