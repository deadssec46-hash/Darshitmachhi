
import React from 'react';
import { Target, Users, Coffee, Sparkles } from 'lucide-react';
import { DR_PETROSYAN } from '../constants';

const About: React.FC = () => {
  return (
    <div className="space-y-24 pb-24">
      {/* Page Header */}
      <section className="bg-sky-50 py-24 text-center px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">Changing Lives One Smile at a Time</h1>
          <p className="text-xl text-slate-600">Discover why families in San Fernando have trusted us for over 20 years.</p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-sky-600 font-bold uppercase tracking-widest text-sm mb-4 block">Our Story</span>
            <h2 className="text-4xl font-bold text-slate-900 mb-8">Honest, Compassionate, High-Quality Dental Care</h2>
            <p className="text-slate-600 text-lg mb-6 leading-relaxed">
              Dr. Arman Petrosyan established California Dental with a clear vision: to create a dental practice where patients feel like family. After graduating in the top 10% of his class at USC, he brought his expertise and heart to San Fernando.
            </p>
            <p className="text-slate-600 text-lg leading-relaxed">
              Our modern facility combines the latest dental technology with a warm, welcoming environment. We believe that a visit to the dentist should be stress-free, informative, and result in a smile you're proud to share.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=400" className="rounded-3xl shadow-lg mt-8" alt="Clinic Interior" />
            <img src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=400" className="rounded-3xl shadow-lg" alt="Patient Care" />
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-slate-900 text-white py-24 rounded-[3rem] mx-4 sm:mx-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Practice Philosophy</h2>
            <p className="text-slate-400">The principles that guide every treatment and interaction.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Educate First', desc: 'We believe informed patients make the best decisions for their health.', icon: Sparkles },
              { title: 'Patient Comfort', desc: 'From warm blankets to gentle techniques, your comfort is paramount.', icon: Coffee },
              { title: 'Expert Quality', desc: 'USC-trained excellence with over two decades of clinical experience.', icon: Target },
            ].map((value, i) => (
              <div key={i} className="text-center bg-slate-800 p-10 rounded-3xl">
                <div className="w-16 h-16 bg-sky-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <value.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                <p className="text-slate-400 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reassurance */}
      <section className="max-w-4xl mx-auto px-4 text-center">
        <div className="bg-white p-16 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/50">
          <Users className="mx-auto text-sky-500 mb-6" size={48} />
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Multilingual & Welcoming</h2>
          <p className="text-xl text-slate-600 leading-relaxed">
            We are proud to serve a diverse community. Our team speaks <strong>English, Spanish, and Armenian</strong>, ensuring clear communication and a comfortable experience for everyone.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
