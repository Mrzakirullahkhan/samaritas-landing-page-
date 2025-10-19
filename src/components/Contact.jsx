import React from 'react';
import { Mail, Phone, MapPin, Clock, ArrowRight } from 'lucide-react';

function Contact() {
  return (
    <section id="contact" className="py-20 md:py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Get Guidance
          </h2>
          <p className="text-xl md:text-2xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
            Ready to navigate your security, regulatory, and compliance challenges with authoritative advisory services?
          </p>
          <div className="w-24 h-1 bg-orange-600 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Main Contact Card */}
        <div className="relative">
          {/* Decorative Background */}
          <div className="absolute -inset-4 bg-gradient-to-br from-orange-100 to-slate-100 rounded-3xl transform rotate-1"></div>
          
          {/* Main Card */}
          <div className="relative bg-slate-50 p-10 md:p-12 rounded-2xl border-2 border-slate-200 shadow-xl">
            
            {/* Contact Methods Grid */}
            <div className="grid md:grid-cols-2 gap-8 mb-10">
              
              {/* Email */}
              <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 hover:shadow-lg hover:border-orange-300 transition-all duration-300 group">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="bg-orange-100 p-3 rounded-xl group-hover:bg-orange-600 transition-colors">
                    <Mail className="text-orange-600 group-hover:text-white transition-colors" size={28} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-600 uppercase tracking-wide">Email Us</div>
                  </div>
                </div>
                <a 
                  href="mailto:labs@samaritas.com" 
                  className="text-2xl font-bold text-slate-900 hover:text-orange-600 transition-colors block"
                >
                  labs@samaritas.com
                </a>
                <p className="text-slate-600 mt-3">We typically respond within 24 hours</p>
              </div>

              {/* Phone */}
              <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 hover:shadow-lg hover:border-orange-300 transition-all duration-300 group">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="bg-orange-100 p-3 rounded-xl group-hover:bg-orange-600 transition-colors">
                    <Phone className="text-orange-600 group-hover:text-white transition-colors" size={28} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-600 uppercase tracking-wide">Call Us</div>
                  </div>
                </div>
                <a 
                  href="tel:877-607-0607" 
                  className="text-2xl font-bold text-slate-900 hover:text-orange-600 transition-colors block"
                >
                  877-607-0607
                </a>
                <p className="text-slate-600 mt-3">Monday - Friday, 9AM - 6PM EST</p>
              </div>

            </div>

            {/* Additional Info */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              
              <div className="flex items-start space-x-3 bg-white p-4 rounded-lg">
                <Clock className="text-orange-600 flex-shrink-0 mt-1" size={20} />
                <div>
                  <div className="font-semibold text-slate-900 mb-1">Business Hours</div>
                  <div className="text-slate-600 text-sm">Monday - Friday: 9:00 AM - 6:00 PM EST</div>
                </div>
              </div>

              <div className="flex items-start space-x-3 bg-white p-4 rounded-lg">
                <MapPin className="text-orange-600 flex-shrink-0 mt-1" size={20} />
                <div>
                  <div className="font-semibold text-slate-900 mb-1">Serving</div>
                  <div className="text-slate-600 text-sm">Organizations nationwide and globally</div>
                </div>
              </div>

            </div>

            {/* CTA Message */}
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-8 rounded-xl text-white text-center">
              <p className="text-lg mb-4">
                Have questions about compliance requirements or need advisory guidance?
              </p>
              <div className="inline-flex items-center space-x-2 text-orange-400 font-semibold">
                <span>Let's discuss your specific needs</span>
                <ArrowRight size={20} />
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Trust Indicators */}
        <div className="mt-12 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-6 text-slate-600">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
              <span className="font-medium">40 Years Experience</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
              <span className="font-medium">Trusted Advisory Partner</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
              <span className="font-medium">Confidential Consultations</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Contact;