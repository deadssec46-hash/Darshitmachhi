
import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Award, Heart, Sparkles, ChevronRight, Star, Clock, Phone } from 'lucide-react';
import { SERVICES, TESTIMONIALS, DR_PETROSYAN } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-slate-50">
      <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-50 to-transparent z-10" />
        <img 
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200" 
          alt="Dental Professional"
          className="h-full w-full object-cover"
        />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 pt-12">
        <div className="max-w-2xl">
          <div className="inline-flex items-center space-x-2 bg-sky-50 text-sky-600 px-4 py-1 rounded-full text-sm font-semibold mb-6">
            <ShieldCheck size={16} />
            <span>Trusted San Fernando Family Dentist</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-[1.1] mb-6">
            Best Family & <span className="text-sky-600">Cosmetic Dentist</span> in San Fernando, CA
          </h1>
          <p className="text-xl text-slate-600 mb-8 leading-relaxed">
            Personalized, gentle dental care for healthy, confident smiles. Discover the difference of patient-first dentistry with Dr. Arman Petrosyan.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/contact" className="px-8 py-4 bg-sky-600 text-white rounded-full font-bold text-lg hover:bg-sky-700 transition-all shadow-xl shadow-sky-100 flex items-center justify-center space-x-2">
              <span>Book Appointment</span>
              <ChevronRight size={20} />
            </Link>
            <a href="tel:8183613889" className="px-8 py-4 bg-white text-slate-700 border-2 border-slate-200 rounded-full font-bold text-lg hover:border-sky-600 hover:text-sky-600 transition-all flex items-center justify-center space-x-2">
              <Phone size={20} />
              <span>(818) 361-3889</span>
            </a>
          </div>
          
          <div className="mt-12 flex items-center space-x-8">
            <div className="flex -space-x-3">
              {[1,2,3,4].map(i => (
                <img key={i} src={`https://picsum.photos/seed/${i}/100/100`} className="w-12 h-12 rounded-full border-4 border-white shadow-sm" />
              ))}
              <div className="w-12 h-12 rounded-full border-4 border-white bg-sky-100 flex items-center justify-center text-sky-600 font-bold text-sm">+500</div>
            </div>
            <div>
              <div className="flex text-amber-400 mb-0.5">
                {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-slate-500 text-sm font-medium">Over 500+ happy patients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Home: React.FC = () => {
  return (
    <div className="space-y-24">
      <Hero />

      {/* Trust Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 bg-white p-12 rounded-[2.5rem] shadow-sm border border-slate-100">
          {[
            { label: 'Experience', val: '20+ Yrs', icon: Award },
            { label: 'Happy Smiles', val: '15k+', icon: Heart },
            { label: 'Modern Office', val: '5 Stars', icon: Sparkles },
            { label: 'Wait Time', val: '< 10min', icon: Clock },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="bg-sky-50 w-12 h-12 rounded-2xl flex items-center justify-center text-sky-600 mx-auto mb-4">
                <stat.icon size={24} />
              </div>
              <p className="text-3xl font-bold text-slate-900 mb-1">{stat.val}</p>
              <p className="text-slate-500 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <span className="text-sky-600 font-bold tracking-widest uppercase text-sm mb-3 block">Expert Care</span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Complete Dental Solutions for Your Family</h2>
          </div>
          <Link to="/services" className="text-sky-600 font-bold flex items-center space-x-1 hover:space-x-2 transition-all pb-2">
            <span>View All Services</span>
            <ChevronRight size={20} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <div key={service.id} className="group bg-white p-8 rounded-3xl border border-slate-100 hover:border-sky-100 hover:shadow-xl hover:shadow-sky-100/40 transition-all">
              <div className="relative overflow-hidden rounded-2xl mb-6 aspect-video">
                <img src={service.imageUrl} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-500 mb-6 line-clamp-2">{service.description}</p>
              <Link to={`/services#${service.id}`} className="inline-flex items-center text-sky-600 font-semibold text-sm group-hover:translate-x-1 transition-transform">
                Learn More <ChevronRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Doctor Highlight */}
      <section className="bg-sky-900 text-white py-24 rounded-[3rem] mx-4 sm:mx-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-sky-400 rotate-3 rounded-[2.5rem] opacity-20" />
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=800" 
              alt="Dr. Arman Petrosyan" 
              className="relative z-10 rounded-[2.5rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
          <div>
            <span className="text-sky-400 font-bold tracking-widest uppercase text-sm mb-4 block underline decoration-sky-400 underline-offset-8">Meet the Expert</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Crafting Healthier Smiles for over 20 Years</h2>
            <p className="text-lg text-sky-100 mb-8 leading-relaxed italic">
              "My philosophy is simple: Treat every patient like family. We educate first, treat second, and prioritize your comfort above all else."
            </p>
            <div className="space-y-6 mb-10">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-sky-800 rounded-xl flex items-center justify-center text-sky-400">
                  <Award />
                </div>
                <div>
                  <p className="font-bold text-xl">{DR_PETROSYAN.name}</p>
                  <p className="text-sky-300">Top 10% USC Dental School Graduate</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {DR_PETROSYAN.languages.map(lang => (
                  <span key={lang} className="bg-sky-800 px-3 py-1 rounded-full text-xs font-semibold">{lang}</span>
                ))}
              </div>
            </div>
            <Link to="/team" className="inline-block px-8 py-4 bg-sky-500 text-white rounded-full font-bold hover:bg-sky-400 transition-all shadow-lg shadow-sky-900/40">
              Read Doctor's Story
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Patient Stories</h2>
          <p className="text-slate-500">Real feedback from our wonderful patients in San Fernando.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex text-amber-400 mb-6">
                {[1,2,3,4,5].map(i => <Star key={i} size={20} fill="currentColor" />)}
              </div>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed italic">"{t.content}"</p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-500">
                  {t.author[0]}
                </div>
                <div>
                  <p className="font-bold text-slate-900">{t.author}</p>
                  <p className="text-slate-400 text-sm">Verified Patient</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
