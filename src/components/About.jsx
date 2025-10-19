import React from 'react';
import { Award, Briefcase, Shield, Users, BookOpen, TrendingUp } from 'lucide-react';

function About() {
  const credentials = [
    {
      icon: Briefcase,
      text: "Technology and business leadership across industries"
    },
    {
      icon: Award,
      text: "16 years in security and compliance consulting roles"
    },
    {
      icon: Users,
      text: "Extensive public and private sector experience"
    },
    {
      icon: Shield,
      text: "Deep specialization in information risk management"
    },
    {
      icon: BookOpen,
      text: "Comprehensive knowledge of regulatory frameworks and standards"
    },
    {
      icon: TrendingUp,
      text: "Contrarian Security thought leadership"
    }
  ];

  return (
    <section id="about" className="py-20 md:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
      
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
          
     
          <div>
            <div className="mb-6">
              <span className="text-orange-600 font-semibold text-sm uppercase tracking-wider">
                Since 1985
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8">
              About Samaritas
            </h2>

            <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
              <p>
                Founded by <span className="font-semibold text-slate-900">Michele Zoerb</span>, Samaritas brings four decades of experience in information security and compliance consulting. Michele has spent 16 years as a senior security and compliance consultant for major public and private sector clients, developing deep knowledge of regulatory frameworks, control implementation, and security program development.
              </p>
              
              <p>
                Our approach combines technical security knowledge with practical business understanding, helping organizations navigate complex regulatory requirements while maintaining focus on business objectives and operational reality.
              </p>
            </div>

       
            <div className="grid grid-cols-2 gap-6 mt-10">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <div className="text-4xl font-bold text-orange-600 mb-2">40+</div>
                <div className="text-slate-700 font-medium">Years Experience</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <div className="text-4xl font-bold text-orange-600 mb-2">16</div>
                <div className="text-slate-700 font-medium">Years Consulting</div>
              </div>
            </div>
          </div>

       
          <div className="relative">
            {/* Decorative Background */}
            <div className="absolute -inset-4 bg-gradient-to-br from-orange-100 to-orange-50 rounded-3xl transform -rotate-2"></div>
            
            {/* Main Card */}
            <div className="relative bg-white p-8 md:p-10 rounded-2xl shadow-xl border-2 border-slate-200">
              <div className="flex items-center mb-8">
                <div className="bg-orange-600 p-3 rounded-xl mr-4">
                  <Award className="text-white" size={28} />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-900">
                  Four Decades of Leadership
                </h3>
              </div>
              
              <ul className="space-y-5">
                {credentials.map((credential, index) => {
                  const Icon = credential.icon;
                  return (
                    <li 
                      key={index} 
                      className="flex items-start group hover:bg-orange-50 p-3 rounded-lg transition-all duration-200 -mx-3"
                    >
                      <div className="bg-orange-100 p-2 rounded-lg mr-4 flex-shrink-0 group-hover:bg-orange-200 transition-colors">
                        <Icon className="text-orange-600" size={20} />
                      </div>
                      <span className="text-slate-700 font-medium leading-relaxed group-hover:text-slate-900">
                        {credential.text}
                      </span>
                    </li>
                  );
                })}
              </ul>

              {/* Bottom Accent */}
              <div className="mt-8 pt-6 border-t border-slate-200">
                <div className="flex items-center justify-center space-x-2 text-orange-600">
                  <span className="text-2xl">✓</span>
                  <span className="font-semibold">Trusted Advisory Partner</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;