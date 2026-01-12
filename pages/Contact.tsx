
import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pb-24">
      {/* Page Header */}
      <section className="bg-sky-50 py-24 text-center px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">Connect With Us</h1>
          <p className="text-xl text-slate-600">Book your appointment or reach out with any questions.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-[-64px]">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Info Side */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100">
              <h3 className="text-2xl font-bold mb-8">Contact Information</h3>
              <ul className="space-y-8">
                <li className="flex items-start space-x-4">
                  <div className="bg-sky-50 p-3 rounded-2xl text-sky-600">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Our Address</p>
                    <p className="text-slate-500">1009 Glenoaks Blvd,<br />San Fernando, CA 91340</p>
                  </div>
                </li>
                <li className="flex items-start space-x-4">
                  <div className="bg-sky-50 p-3 rounded-2xl text-sky-600">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Phone Number</p>
                    <a href="tel:8183613889" className="text-slate-500 hover:text-sky-600">(818) 361-3889</a>
                  </div>
                </li>
                <li className="flex items-start space-x-4">
                  <div className="bg-sky-50 p-3 rounded-2xl text-sky-600">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Email Address</p>
                    <a href="mailto:contact@california-dental.net" className="text-slate-500 hover:text-sky-600">contact@california-dental.net</a>
                  </div>
                </li>
                <li className="flex items-start space-x-4">
                  <div className="bg-sky-50 p-3 rounded-2xl text-sky-600">
                    <Clock size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Office Hours</p>
                    <div className="text-slate-500 text-sm">
                      <p>Mon - Fri: 9:00 AM - 6:00 PM</p>
                      <p>Sat: By Appointment Only</p>
                      <p>Sun: Closed</p>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="bg-sky-600 text-white p-10 rounded-[2.5rem] shadow-xl">
              <MessageSquare size={32} className="mb-4" />
              <h3 className="text-2xl font-bold mb-4">Emergency?</h3>
              <p className="text-sky-100 mb-6">If you're experiencing dental pain or an injury, call us immediately. We do our best to accommodate same-day emergency visits.</p>
              <a href="tel:8183613889" className="block text-center py-3 bg-white text-sky-600 rounded-xl font-bold">Call Now</a>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-2">
            <div className="bg-white p-10 lg:p-16 rounded-[2.5rem] shadow-xl border border-slate-100 h-full">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6">
                    <Send size={40} />
                  </div>
                  <h2 className="text-3xl font-bold mb-4">Request Sent!</h2>
                  <p className="text-slate-500 max-w-sm">Thank you for reaching out. A member of our team will contact you shortly to confirm your appointment.</p>
                  <button onClick={() => setSubmitted(false)} className="mt-8 text-sky-600 font-bold underline">Send another message</button>
                </div>
              ) : (
                <>
                  <h2 className="text-3xl font-bold text-slate-900 mb-4">Book Your Appointment</h2>
                  <p className="text-slate-500 mb-10">Fill out the form below and we'll be in touch to confirm.</p>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Full Name</label>
                        <input type="text" required className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-sky-500" placeholder="John Doe" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Phone Number</label>
                        <input type="tel" required className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-sky-500" placeholder="(818) 000-0000" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700">Email Address</label>
                      <input type="email" required className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-sky-500" placeholder="john@example.com" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700">Interested Service</label>
                      <select className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-sky-500">
                        <option>General Checkup</option>
                        <option>Cosmetic Consultation</option>
                        <option>Dental Implants</option>
                        <option>Invisalign®</option>
                        <option>Emergency Care</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700">Message (Optional)</label>
                      <textarea rows={4} className="w-full px-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-sky-500" placeholder="Tell us how we can help..."></textarea>
                    </div>
                    <button type="submit" className="w-full py-4 bg-sky-600 text-white rounded-xl font-bold text-lg hover:bg-sky-700 transition-all shadow-lg shadow-sky-100">
                      Request Appointment
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="h-[500px] w-full bg-slate-200 rounded-[3rem] overflow-hidden shadow-lg">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3294.520478052309!2d-118.4419985!3d34.2863955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c291244e8035cb%3A0xc3995801452a23e8!2s1009%20Glenoaks%20Blvd%2C%20San%20Fernando%2C%20CA%2091340!5e0!3m2!1sen!2sus!4v1711234567890!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default Contact;
