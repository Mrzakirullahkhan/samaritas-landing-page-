import React from 'react';
import { ChevronRight, Cpu, Zap, Target, Shield, Home } from 'lucide-react';

function SamaritasLabs() {
  return (
    <section className="py-20 md:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-orange-100 px-4 py-2 rounded-full mb-6">
            <Cpu className="text-orange-600" size={20} />
            <span className="text-orange-600 font-semibold text-sm">AI Innovation</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Samaritas Labs
          </h2>
          <p className="text-2xl text-orange-600 font-semibold">
            Our AI Innovation Arm
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          
          {/* Description Card */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-slate-200 mb-10">
            <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
              <p>
                Samaritas Labs is our AI research and development division, focused on building <span className="font-semibold text-slate-900">AI-Empowered Knowledge Platforms</span> for knowledge-intensive industries. The Labs applies cutting-edge AI technology to automate and scale the knowledge we have developed through decades of advisory work.
              </p>
              <p>
                Through proprietary multi-tier architectures, Samaritas Labs delivers <span className="font-semibold text-orange-600">70-80% of the benefits of custom AI models</span> at a fraction of the cost, enabling organizations to automate domain knowledge in security, compliance, and regulatory domains.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-slate-200">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">70-80%</div>
                <div className="text-sm text-slate-600 font-medium">AI Benefits</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">40+</div>
                <div className="text-sm text-slate-600 font-medium">Years Knowledge</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">2</div>
                <div className="text-sm text-slate-600 font-medium">Platforms</div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-10">
            
            {/* Cysurety Card */}
            <div className="group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl"></div>
              <div className="absolute inset-0 opacity-10">
                <div 
                  className="absolute inset-0" 
                  style={{
                    backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                    backgroundSize: '30px 30px'
                  }}
                />
              </div>
              
              <div className="relative p-8 text-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:scale-105">
                <div className="bg-white bg-opacity-20 backdrop-blur-sm w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                  <Shield className="text-white" size={28} />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-3">
                  Cysurety
                </h3>
                <p className="text-orange-100 text-lg mb-6">
                  GRC Intelligence Platform
                </p>
                <div className="flex items-center space-x-2 text-sm font-semibold">
                  <span>Explore Cysurety</span>
                  <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>

            {/* MyBrokerIQ Card */}
            <div className="group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl"></div>
              <div className="absolute inset-0 opacity-10">
                <div 
                  className="absolute inset-0" 
                  style={{
                    backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                    backgroundSize: '30px 30px'
                  }}
                />
              </div>
              
              <div className="relative p-8 text-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 group-hover:scale-105">
                <div className="bg-white bg-opacity-20 backdrop-blur-sm w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                  <Home className="text-white" size={28} />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-3">
                  MyBrokerIQ
                </h3>
                <p className="text-slate-300 text-lg mb-6">
                  Real Estate Knowledge Platform
                </p>
                <div className="flex items-center space-x-2 text-sm font-semibold">
                  <span>Explore MyBrokerIQ</span>
                  <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>

          </div>

          {/* Key Features */}
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 text-center">
              <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="text-orange-600" size={24} />
              </div>
              <h4 className="font-bold text-slate-900 mb-2">Cost Effective</h4>
              <p className="text-slate-600 text-sm">Fraction of custom AI model costs</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 text-center">
              <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="text-orange-600" size={24} />
              </div>
              <h4 className="font-bold text-slate-900 mb-2">Domain Expertise</h4>
              <p className="text-slate-600 text-sm">Built on decades of knowledge</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 text-center">
              <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Cpu className="text-orange-600" size={24} />
              </div>
              <h4 className="font-bold text-slate-900 mb-2">Multi-Tier Architecture</h4>
              <p className="text-slate-600 text-sm">Proprietary AI technology</p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <a 
              href="https://samaritaslabs.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition-all duration-200 hover:shadow-xl hover:scale-105 text-lg"
            >
              Learn more about Samaritas Labs
              <ChevronRight className="ml-2" size={20} />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}

export default SamaritasLabs;