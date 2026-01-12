
import React from 'react';
/* Added Target to the imported icons */
import { Download, CreditCard, Stethoscope, FileText, CheckCircle, Target } from 'lucide-react';

const NewPatients: React.FC = () => {
  return (
    <div className="space-y-24 pb-24">
      <section className="bg-sky-50 py-24 text-center px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">Join Our Dental Family</h1>
          <p className="text-xl text-slate-600">Everything you need to know for your first visit with Dr. Petrosyan.</p>
        </div>
      </section>

      {/* First Visit Process */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Your First Appointment</h2>
          <p className="text-slate-500">A typical first visit takes about 60 minutes and includes:</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { step: '1', title: 'Consultation', icon: FileText, desc: 'A thorough review of your medical and dental history.' },
            { step: '2', title: 'Examination', icon: Stethoscope, desc: 'Digital X-rays and a comprehensive exam by Dr. Petrosyan.' },
            { step: '3', title: 'Cleaning', icon: CheckCircle, desc: 'Professional cleaning to leave your smile sparkling.' },
            { step: '4', title: 'Planning', icon: Target, desc: 'Creating a personalized treatment plan for your goals.' },
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 relative pt-12">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-sky-600 text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg border-4 border-white">
                {item.step}
              </div>
              <h3 className="text-xl font-bold text-center mb-4">{item.title}</h3>
              <p className="text-slate-500 text-center text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Insurance & Financing */}
      <section className="bg-slate-900 text-white py-24 rounded-[3rem] mx-4 sm:mx-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <CreditCard className="text-sky-400 mb-6" size={48} />
              <h2 className="text-4xl font-bold mb-6">Insurance & Financing</h2>
              <p className="text-xl text-slate-400 mb-8 leading-relaxed">
                We believe high-quality dental care should be accessible. We accept most major PPO insurance plans and offer flexible payment options.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center space-x-3 text-sky-100">
                  <CheckCircle className="text-sky-500" size={20} />
                  <span>Major PPO Insurances Accepted</span>
                </li>
                <li className="flex items-center space-x-3 text-sky-100">
                  <CheckCircle className="text-sky-500" size={20} />
                  <span>CareCredit® Financing Available</span>
                </li>
                <li className="flex items-center space-x-3 text-sky-100">
                  <CheckCircle className="text-sky-500" size={20} />
                  <span>In-House Payment Plans</span>
                </li>
              </ul>
              <a href="https://www.carecredit.com" target="_blank" rel="noopener noreferrer" className="bg-sky-500 text-white px-8 py-4 rounded-full font-bold hover:bg-sky-400 transition-all inline-block">
                Learn About CareCredit
              </a>
            </div>
            <div className="bg-slate-800 p-12 rounded-[2.5rem] border border-slate-700">
              <h3 className="text-2xl font-bold mb-6">Patient Forms</h3>
              <p className="text-slate-400 mb-8">Save time by filling out your forms before you arrive.</p>
              <div className="space-y-4">
                <button className="w-full flex justify-between items-center p-6 bg-slate-700 rounded-2xl hover:bg-slate-600 transition-colors">
                  <span className="font-bold">New Patient Intake Form</span>
                  <Download className="text-sky-400" size={20} />
                </button>
                <button className="w-full flex justify-between items-center p-6 bg-slate-700 rounded-2xl hover:bg-slate-600 transition-colors">
                  <span className="font-bold">Medical History Questionnaire</span>
                  <Download className="text-sky-400" size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NewPatients;
