import React from 'react';
import { Shield, Target, Search, Building, Map } from 'lucide-react';

function AdvisoryServices() {
  const services = [
    {
      icon: Shield,
      title: "Regulatory & Framework Compliance",
      items: [
        "Regulatory requirement interpretation (HIPAA, GDPR, CCPA, PCI DSS, FedRAMP)",
        "Framework implementation guidance (NIST 800-53, NIST CSF, ISO 27001, SOC 2, CMMC)",
        "Compliance program design and maturity assessment",
        "Audit preparation and remediation support"
      ]
    },
    {
      icon: Target,
      title: "Risk Management & Assessment",
      items: [
        "Enterprise risk assessments",
        "Security risk analysis and treatment",
        "Third-party risk management",
        "Ongoing risk monitoring programs"
      ]
    },
    {
      icon: Search,
      title: "Security Assessments & Analysis",
      items: [
        "Security control assessments",
        "Gap analysis against regulatory and framework requirements",
        "Security program maturity evaluations",
        "Remediation planning and prioritization"
      ]
    },
    {
      icon: Building,
      title: "Security Program Advisory",
      items: [
        "Information security program development",
        "Security governance and policy frameworks",
        "Control selection and implementation guidance",
        "Security architecture review"
      ]
    },
    {
      icon: Map,
      title: "Strategic Planning",
      items: [
        "Incident response planning",
        "Disaster recovery and business continuity planning",
        "Security roadmaps and strategic initiatives",
        "Compliance remediation strategies"
      ]
    }
  ];

  return (
    <section id="services" className="py-20 md:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Advisory Services
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Comprehensive security and compliance guidance tailored to your organization
          </p>
          <div className="w-24 h-1 bg-orange-600 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
            <p className="text-lg text-slate-700 mb-4 max-w-2xl">
              Need guidance on your specific compliance or security challenges?
            </p>
            <a 
              href="#contact"
              className="inline-flex items-center px-8 py-3 bg-orange-600 text-white font-semibold rounded-lg hover:bg-orange-700 transition-all duration-200 hover:shadow-lg hover:scale-105"
            >
              Schedule a Consultation
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}

// Service Card Component
const ServiceCard = ({ service, index }) => {
  const { icon: Icon, title, items } = service;

  return (
    <div 
      className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200 hover:border-orange-300 group"
      style={{
        animationDelay: `${index * 100}ms`
      }}
    >
 
      <div className="bg-gradient-to-br from-orange-500 to-orange-600 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
        <Icon className="text-white" size={28} strokeWidth={2.5} />
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold text-slate-900 mb-6 group-hover:text-orange-600 transition-colors">
        {title}
      </h3>

      {/* Items List */}
      <ul className="space-y-3">
        {items.map((item, idx) => (
          <li key={idx} className="text-slate-600 flex items-start leading-relaxed">
            <span className="text-orange-600 mr-3 mt-1 font-bold flex-shrink-0">•</span>
            <span className="group-hover:text-slate-700 transition-colors">{item}</span>
          </li>
        ))}
      </ul>

      {/* Hover Bottom Accent */}
      <div className="mt-6 pt-6 border-t border-slate-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="flex items-center text-orange-600 font-semibold text-sm">
          <span>Learn More</span>
          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default AdvisoryServices;