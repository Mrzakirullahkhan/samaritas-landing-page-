import React from 'react';
import { ExternalLink, BookOpen, Lightbulb, Target } from 'lucide-react';

function ContrarianSecurity() {
  const principles = [
    {
      icon: Target,
      title: "Real-World Experience",
      description: "Insights from decades at the intersection of technical security and business strategy"
    },
    {
      icon: Lightbulb,
      title: "Practical Implementation",
      description: "Navigate the gap between security requirements and practical execution"
    },
    {
      icon: BookOpen,
      title: "True Understanding",
      description: "What regulations actually require, why controls matter, and how to implement effectively"
    }
  ];

  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Featured Card */}
        <div className="relative overflow-hidden rounded-3xl shadow-2xl">
          
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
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
          <div className="relative p-10 md:p-16 text-white">
            
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-orange-600 px-4 py-2 rounded-full mb-8">
              <BookOpen size={20} />
              <span className="font-semibold text-sm">Thought Leadership</span>
            </div>

            {/* Main Content - Centered */}
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl lg:text-6xl font-bold mb-8">
                From the Front Lines: <span className="text-orange-400">Contrarian Security</span>
              </h2>
              
              <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed">
                Our approach to security and compliance is informed by decades of real-world experience at the intersection of technical security and business strategy. Through the Contrarian Security blog, we share insights on navigating the gap between security requirements and practical implementation.
              </p>
              
              <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed">
                We don't believe in checkbox compliance or one-size-fits-all frameworks. We focus on understanding what regulations actually require, why controls matter, and how to implement security programs that work for your specific business context.
              </p>

              {/* CTA Button */}
              <a 
                href="https://contrariansecurity.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-4 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition-all duration-200 hover:shadow-xl hover:scale-105 text-lg"
              >
                Read Contrarian Security Blog
                <ExternalLink className="ml-3" size={20} />
              </a>
            </div>

          </div>
        </div>

        {/* Bottom Principles Cards */}
        <div className="grid md:grid-cols-3 gap-6 -mt-8 relative z-10">
          {principles.map((principle, index) => {
            const Icon = principle.icon;
            return (
              <div 
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg border border-slate-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="text-orange-600" size={24} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {principle.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {principle.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Quote Section */}
        <div className="mt-16 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="text-6xl text-orange-600 mb-4">"</div>
            <blockquote className="text-2xl text-slate-700 font-medium italic leading-relaxed">
              No checkbox compliance. No one-size-fits-all frameworks. Just practical guidance that works for your business context.
            </blockquote>
            <div className="mt-6 pt-6 border-t border-slate-200 inline-block">
              <p className="text-slate-600 font-semibold">The Contrarian Security Philosophy</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default ContrarianSecurity;