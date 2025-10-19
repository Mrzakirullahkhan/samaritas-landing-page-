import React from 'react';
import { Mail, Phone, ExternalLink, ChevronRight } from 'lucide-react';

function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    products: [
      { name: 'Samaritas Labs', url: 'https://samaritaslabs.com' },
      { name: 'Cysurety', url: 'https://cysurety.com' },
      { name: 'MyBrokerIQ', url: 'https://mybrokeriq.com' }
    ],
    resources: [
      { name: 'Contrarian Security Blog', url: 'https://contrariansecurity.com' }
    ],
    company: [
      { name: 'About', url: '#about' },
      { name: 'Services', url: '#services' },
      { name: 'Expertise', url: '#expertise' },
      { name: 'Contact', url: '#contact' }
    ]
  };

  return (
    <footer className="bg-slate-900 text-white">
      
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        
        {/* Top Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-3xl font-bold mb-2">Samaritas</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Security, Regulatory, and Compliance Advisory Services
              </p>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Authoritative advisory on the interpretation and application of security regulations and compliance frameworks.
            </p>
            <div className="space-y-3">
              <a 
                href="mailto:labs@samaritas.com" 
                className="flex items-center space-x-2 text-slate-400 hover:text-orange-400 transition-colors group"
              >
                <Mail size={16} />
                <span className="text-sm">labs@samaritas.com</span>
              </a>
              <a 
                href="tel:877-607-0607" 
                className="flex items-center space-x-2 text-slate-400 hover:text-orange-400 transition-colors group"
              >
                <Phone size={16} />
                <span className="text-sm">877-607-0607</span>
              </a>
            </div>
          </div>

          {/* Products Column */}
          <div>
            <h4 className="text-lg font-bold mb-6">Products</h4>
            <ul className="space-y-3">
              {footerLinks.products.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.url} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-orange-400 transition-colors flex items-center group"
                  >
                    <ChevronRight size={16} className="mr-1 group-hover:translate-x-1 transition-transform" />
                    <span>{link.name}</span>
                    <ExternalLink size={12} className="ml-2 opacity-50" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h4 className="text-lg font-bold mb-6">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.url} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-orange-400 transition-colors flex items-center group"
                  >
                    <ChevronRight size={16} className="mr-1 group-hover:translate-x-1 transition-transform" />
                    <span>{link.name}</span>
                    <ExternalLink size={12} className="ml-2 opacity-50" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-lg font-bold mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.url} 
                    className="text-slate-400 hover:text-orange-400 transition-colors flex items-center group"
                  >
                    <ChevronRight size={16} className="mr-1 group-hover:translate-x-1 transition-transform" />
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          
          {/* Copyright */}
          <div className="text-slate-400 text-sm">
            © {currentYear} Samaritas. All rights reserved.
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center gap-4 text-slate-400 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
              <span>40 Years Experience</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
              <span>Trusted Advisory</span>
            </div>
          </div>

        </div>

      </div>

      {/* Bottom Accent Bar */}
      <div className="bg-orange-600 h-1"></div>

    </footer>
  );
}

export default Footer;