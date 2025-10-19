import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Scroll detection for navbar background change
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Navigation links
  const navLinks = [
    { href: "#services", label: "Services" },
    { href: "#expertise", label: "Expertise" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* --- Logo --- */}
          <div className="flex flex-col leading-tight">
            <span
              className={`text-2xl font-bold transition-colors duration-300 ${
                scrolled ? "text-slate-900" : "text-white"
              }`}
            >
              Samaritas
            </span>
            <span
              className={`text-xs font-medium transition-colors duration-300 ${
                scrolled ? "text-slate-600" : "text-slate-300"
              }`}
            >
              Advisory Services
            </span>
          </div>

          {/* --- Desktop Navigation --- */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  scrolled
                    ? "text-slate-700 hover:text-orange-600 hover:bg-orange-50"
                    : "text-white hover:text-orange-400 hover:bg-white/10"
                }`}
              >
                {link.label}
              </a>
            ))}

            {/* --- CTA Button --- */}
            <a
              href="#contact"
              className="ml-4 px-6 py-2.5 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition-all duration-200 hover:shadow-lg hover:scale-105"
            >
              Get Guidance
            </a>
          </div>

          {/* --- Mobile Menu Button --- */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              scrolled
                ? "text-slate-900 hover:bg-slate-100"
                : "text-white hover:bg-white/10"
            }`}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* --- Mobile Menu --- */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white border-t border-slate-200 shadow-lg">
          <div className="px-4 py-6 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-3 text-slate-700 font-medium rounded-lg hover:bg-orange-50 hover:text-orange-600 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-3 bg-orange-600 text-white font-semibold rounded-lg text-center hover:bg-orange-700 transition-colors mt-4"
            >
              Get Guidance
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
