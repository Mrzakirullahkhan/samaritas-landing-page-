import React from 'react';
import { CheckCircle2, AlertCircle, FileText } from 'lucide-react';

function WhatWeDo() {
  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            What We Do
          </h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto rounded-full"></div>
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          
          {/* Left Side - Problem Statement */}
          <div className="space-y-6">
            {/* Problem Points */}
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <AlertCircle className="text-orange-600 flex-shrink-0 mt-1" size={24} />
                <p className="text-lg text-slate-700 leading-relaxed">
                  Organizations face increasingly complex security and regulatory requirements.
                </p>
              </div>
              
              <div className="flex items-start space-x-3">
                <FileText className="text-orange-600 flex-shrink-0 mt-1" size={24} />
                <p className="text-lg text-slate-700 leading-relaxed">
                  <span className="font-semibold text-slate-900">Regulations are dense.</span> Frameworks are technical. Compliance obligations are unclear.
                </p>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t-2 border-slate-200 my-8"></div>

            {/* Solution Statement */}
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="text-green-600 flex-shrink-0 mt-1" size={24} />
                <p className="text-lg text-slate-700 leading-relaxed">
                  We provide advisory services to help you understand what regulations require, how to interpret controls, and how to implement compliance programs that actually work for your business.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - Approach Card */}
          <div className="relative">
            {/* Decorative Background Element */}
            <div className="absolute -inset-4 bg-gradient-to-br from-orange-100 to-orange-50 rounded-3xl transform rotate-1"></div>
            
            {/* Main Card */}
            <div className="relative bg-gradient-to-br from-slate-50 to-slate-100 p-8 md:p-10 rounded-2xl border-2 border-slate-200 shadow-lg">
              {/* Icon/Badge */}
              <div className="inline-flex items-center justify-center w-14 h-14 bg-orange-600 rounded-xl mb-6 shadow-lg">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>

              {/* Heading */}
              <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-4">
                Our Approach
              </h3>

              {/* Content */}
              <p className="text-lg text-slate-800 leading-relaxed font-medium">
                We don't do checkbox compliance. Our advisory approach focuses on understanding your business context, interpreting requirements in practical terms, and providing guidance that balances regulatory obligations with operational reality.
              </p>

              {/* Bottom Accent */}
              <div className="mt-6 pt-6 border-t border-slate-300">
                <div className="flex items-center space-x-2 text-orange-600">
                  <span className="font-semibold">No Checkbox Compliance</span>
                  <span className="text-2xl">→</span>
                  <span className="font-semibold">Practical Guidance</span>
                </div>
              </div>
            </div>

            {/* Decorative Dots */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 opacity-20">
              <div className="grid grid-cols-4 gap-2">
                {[...Array(16)].map((_, i) => (
                  <div key={i} className="w-2 h-2 bg-orange-600 rounded-full"></div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Stats/Trust Bar */}
        <div className="mt-16 pt-12 border-t border-slate-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            
            <div className="space-y-2">
              <div className="text-4xl font-bold text-orange-600">40+</div>
              <div className="text-slate-700 font-medium">Years of Experience</div>
            </div>

            <div className="space-y-2">
              <div className="text-4xl font-bold text-orange-600">10+</div>
              <div className="text-slate-700 font-medium">Framework Expertise</div>
            </div>

            <div className="space-y-2">
              <div className="text-4xl font-bold text-orange-600">8</div>
              <div className="text-slate-700 font-medium">Industries Served</div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default WhatWeDo;