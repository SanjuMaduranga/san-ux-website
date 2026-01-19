import { useState } from "react";
import { Link } from "react-router-dom";

import { PrimaryButton } from "../components/buttons";

const navLinks = [
  { name: "Home", href: "/" },
  { 
    name: "Services", 
    href: "/services",
    subMenu: [
      { name: "Web Development", href: "/services/web" },
      { name: "UI/UX Design", href: "/services/uiux" },
      { name: "AI Related", href: "/services/ai" },
      { name: "Graphic Design", href: "/services/graphic" },
    ]
  },
  { name: "AI Tools", href: "/ai" },
  { name: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-darkbg/90 backdrop-blur-md shadow-lg">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center h-20 relative">
        
        {/* Logo */}
        <a href="/" className="block">
         <img src="/assets/logo0.png" alt="San UX Logo" className="h-10 w-auto" /> 
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center space-x-6 absolute left-1/2 transform -translate-x-1/2">
          {navLinks.map((link) => (
            <div key={link.name} className="relative">
              {!link.subMenu ? (
                <a
                  href={link.href}
                  className="text-sm font-body text-white hover:text-blue-400 transition-colors duration-200 px-2 py-1"
                >
                  {link.name}
                </a>
              ) : (
                <>
                  {/* Services Button  */}
                  <button
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                    className="text-sm font-body text-white hover:text-blue-400 px-3 py-1 flex items-center gap-1 transition-colors duration-200"
                  >
                    Services
                    <svg
                      className="w-3 h-3 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>

                  {/* Dropdown */}
                  {servicesOpen && (
                    <div
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-darkbg/95 rounded-xl shadow-2xl py-3"
                    >
                      {link.subMenu.map((sub) => (
                        <a
                          key={sub.name}
                          href={sub.href}
                          className="block px-4 py-2.5 text-sm text-white hover:text-blue-400 hover:bg-gray-800/50 transition-all duration-200"
                        >
                          {sub.name}
                        </a>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}
        </nav>

        {/* Get Started Button - Always Right */}
        <div className="ml-auto">
          <PrimaryButton to="/contact">
            Get Started
          </PrimaryButton>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center ml-4">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white hover:text-blue-400 p-1"
          >
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8h16M4 16h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-darkbg/95 backdrop-blur-lg shadow-xl">
          <nav className="flex flex-col space-y-3 px-6 py-8">
            {navLinks.map((link) => (
              <div key={link.name} className="flex flex-col">
                {!link.subMenu ? (
                  <a
                    href={link.href}
                    className="text-sm font-body text-white hover:text-blue-400 py-2 px-2 transition-colors duration-200"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </a>
                ) : (
                  <>
                    <button
                      onClick={() => setServicesOpen(!servicesOpen)}
                      className="text-sm font-body text-white flex justify-between items-center hover:text-blue-400 py-2 px-2 transition-colors duration-200"
                    >
                      Services
                      <svg
                        className={`w-4 h-4 transform ${servicesOpen ? "rotate-180" : ""} transition-transform duration-200`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {servicesOpen && (
                      <div className="flex flex-col pl-6 space-y-2 mt-2 bg-gray-800/30 rounded-lg py-2">
                        {link.subMenu.map((sub) => (
                          <a
                            key={sub.name}
                            href={sub.href}
                            className="text-sm text-white hover:text-blue-400 py-1 transition-colors duration-200"
                            onClick={() => setIsOpen(false)}
                          >
                            {sub.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;