import React from 'react';
import { FileText, TrendingUp } from 'lucide-react';

function Expertise() {
  const frameworks = [
    "NIST 800-53", "NIST CSF", "ISO 27001", "SOC 2", "PCI DSS",
    "HIPAA", "GDPR", "CMMC", "FedRAMP", "CCPA"
  ];

  const industries = [
    "Financial Services",
    "Healthcare & Life Sciences",
    "Government & Public Sector",
    "Technology & SaaS",
    "Insurance",
    "Real Estate",
    "Professional Services",
    "Manufacturing"
  ];

  return (
    <section id="expertise" className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Frameworks & Industries
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Deep expertise across regulatory frameworks and industry sectors
          </p>
          <div className="w-24 h-1 bg-orange-600 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Two Column Grid */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 mb-16">
          
          {/* Frameworks & Standards */}
          <div>
            <div className="flex items-center mb-8">
              <div className="bg-orange-100 p-3 rounded-xl mr-4">
                <FileText className="text-orange-600" size={28} />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-slate-900">
                Frameworks & Standards
              </h3>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {frameworks.map((framework, index) => (
                <span 
                  key={index} 
                  className="bg-slate-100 text-slate-700 px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-orange-100 hover:text-orange-700 transition-all cursor-default shadow-sm hover:shadow-md hover:scale-105 duration-200"
                >
                  {framework}
                </span>
              ))}
            </div>
          </div>

          {/* Industries Served */}
          <div>
            <div className="flex items-center mb-8">
              <div className="bg-orange-100 p-3 rounded-xl mr-4">
                <TrendingUp className="text-orange-600" size={28} />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-slate-900">
                Industries Served
              </h3>
            </div>
            
            <ul className="grid grid-cols-1 gap-4">
              {industries.map((industry, index) => (
                <li 
                  key={index} 
                  className="text-slate-700 flex items-center text-lg hover:text-orange-600 transition-colors group"
                >
                  <span className="text-orange-600 mr-3 font-bold text-xl group-hover:translate-x-1 transition-transform">→</span>
                  <span className="font-medium">{industry}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Experience Statement Card */}
        <div className="relative overflow-hidden">
          {/* Decorative Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-2xl"></div>
          <div className="absolute inset-0 opacity-10">
            <div 
              className="absolute inset-0" 
              style={{
                backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                backgroundSize: '40px 40px'
              }}
            />
          </div>

          {/* Content */}
          <div className="relative p-10 md:p-12 rounded-2xl shadow-xl text-center">
            <div className="max-w-4xl mx-auto">
              <div className="inline-block mb-6">
                <span className="bg-orange-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  40 Years of Excellence
                </span>
              </div>
              <p className="text-xl md:text-2xl text-white leading-relaxed font-medium">
                <span className="text-orange-400 font-bold">40 years of experience</span> in information security and compliance, with deep specialization in regulatory frameworks, control implementation, and security program development across multiple industries and sectors.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Expertise;