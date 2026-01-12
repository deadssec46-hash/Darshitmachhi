
import React from 'react';
import { CheckCircle2, HelpCircle } from 'lucide-react';
import { SERVICES } from '../constants';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  return (
    <div className="space-y-24 pb-24">
      {/* Page Header */}
      <section className="bg-sky-50 py-24 text-center px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">Comprehensive Dental Services</h1>
          <p className="text-xl text-slate-600">State-of-the-art care for every stage of your oral health journey.</p>
        </div>
      </section>

      {/* Services List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
        {SERVICES.map((service, index) => (
          <div key={service.id} id={service.id} className={`flex flex-col lg:items-center gap-16 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
            <div className="flex-1 space-y-8">
              <div className="space-y-4">
                <span className="text-sky-600 font-bold uppercase tracking-widest text-sm">Our Expertise</span>
                <h2 className="text-4xl font-bold text-slate-900">{service.title}</h2>
                <p className="text-lg text-slate-600 leading-relaxed">{service.description}</p>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="text-sky-500" size={24} />
                  Key Benefits
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.benefits.map((b, i) => (
                    <li key={i} className="flex items-center space-x-2 text-slate-600">
                      <div className="w-1.5 h-1.5 bg-sky-400 rounded-full" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2 mb-4">
                  <HelpCircle className="text-sky-500" size={24} />
                  What to Expect
                </h3>
                <p className="text-slate-600 italic">"{service.expectation}"</p>
              </div>

              <Link to="/contact" className="inline-block px-10 py-4 bg-sky-600 text-white rounded-full font-bold shadow-lg shadow-sky-100 hover:bg-sky-700 transition-all">
                Schedule {service.title}
              </Link>
            </div>
            
            <div className="flex-1 relative">
              <div className="absolute inset-0 bg-sky-200 rounded-[3rem] rotate-2 -z-10" />
              <img src={service.imageUrl} alt={service.title} className="rounded-[3rem] shadow-2xl object-cover aspect-square w-full" />
            </div>
          </div>
        ))}
      </section>

      {/* FAQ Callout */}
      <section className="max-w-5xl mx-auto px-4 text-center">
        <div className="bg-slate-900 text-white p-16 rounded-[3rem]">
          <h2 className="text-4xl font-bold mb-6">Have Questions?</h2>
          <p className="text-xl text-slate-400 mb-10">We're here to help you understand every part of your treatment plan.</p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link to="/contact" className="px-8 py-4 bg-white text-slate-900 rounded-full font-bold hover:bg-slate-100 transition-all">Contact Us</Link>
            <a href="tel:8183613889" className="px-8 py-4 bg-sky-600 text-white rounded-full font-bold hover:bg-sky-500 transition-all">Call (818) 361-3889</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
