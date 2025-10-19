import React from 'react';
import { ChevronRight, Shield, Award, Users } from 'lucide-react';

function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-slate-900" />

      {/* Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side - Main Content */}
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="mb-6 inline-block animate-fade-in">
              <span className="bg-orange-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                Security, Regulatory, and Compliance Advisory Services
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Authoritative Advisory on{' '}
              <span className="text-orange-500">Security & Compliance</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl md:text-2xl text-slate-300 mb-10 leading-relaxed">
              Expert guidance on the interpretation and application of security regulations, compliance requirements, and risk management frameworks.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a 
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition-all duration-200 hover:shadow-xl hover:scale-105 text-lg"
              >
                Get Guidance
                <ChevronRight className="ml-2" size={20} />
              </a>
              <a 
                href="#services"
                className="inline-flex items-center justify-center px-8 py-4 bg-white bg-opacity-10 backdrop-blur-sm border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:bg-opacity-20 transition-all duration-200 text-lg"
              >
                Our Services
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 pt-8 border-t border-slate-700">
              <div className="flex items-center space-x-2">
                <Award className="text-orange-500" size={24} />
                <span className="text-slate-300 font-medium">40 Years Experience</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="text-orange-500" size={24} />
                <span className="text-slate-300 font-medium">Multi-Framework Expert</span>
              </div>
              <div className="flex items-center space-x-2">
                <Users className="text-orange-500" size={24} />
                <span className="text-slate-300 font-medium">Public & Private Sectors</span>
              </div>
            </div>
          </div>

          {/* Right Side - Feature Cards */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-2 gap-6">
              
              {/* Card 1 */}
              <div className="bg-white bg-opacity-10 backdrop-blur-md p-6 rounded-xl border border-white border-opacity-20 hover:bg-opacity-15 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                <div className="bg-orange-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="text-white" size={24} />
                </div>
                <h3 className="text-lg font-bold mb-2">Regulatory Compliance</h3>
                <p className="text-slate-300 text-sm">HIPAA, GDPR, PCI DSS, FedRAMP guidance</p>
              </div>

              {/* Card 2 */}
              <div className="bg-white bg-opacity-10 backdrop-blur-md p-6 rounded-xl border border-white border-opacity-20 hover:bg-opacity-15 transition-all duration-300 hover:scale-105 hover:shadow-2xl mt-8">
                <div className="bg-orange-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold mb-2">Framework Implementation</h3>
                <p className="text-slate-300 text-sm">NIST, ISO 27001, SOC 2, CMMC</p>
              </div>

              {/* Card 3 */}
              <div className="bg-white bg-opacity-10 backdrop-blur-md p-6 rounded-xl border border-white border-opacity-20 hover:bg-opacity-15 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                <div className="bg-orange-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold mb-2">Risk Management</h3>
                <p className="text-slate-300 text-sm">Enterprise risk assessments & analysis</p>
              </div>

              {/* Card 4 */}
              <div className="bg-white bg-opacity-10 backdrop-blur-md p-6 rounded-xl border border-white border-opacity-20 hover:bg-opacity-15 transition-all duration-300 hover:scale-105 hover:shadow-2xl mt-8">
                <div className="bg-orange-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold mb-2">Program Advisory</h3>
                <p className="text-slate-300 text-sm">Security program development & governance</p>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Bottom Wave Decoration */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg className="w-full h-16 md:h-24 fill-white" viewBox="0 0 1440 120" preserveAspectRatio="none">
          <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
        </svg>
      </div>
    </section>
  );
}

export default Hero;