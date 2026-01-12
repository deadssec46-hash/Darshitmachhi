
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, Instagram, Facebook, MapPin, Clock, Calendar } from 'lucide-react';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Team', path: '/team' },
    { name: 'New Patients', path: '/patients' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-sky-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">CD</span>
            </div>
            <div className="flex flex-col">
              <span className={`font-bold text-xl leading-none ${scrolled ? 'text-slate-900' : 'text-slate-900 md:text-slate-800'}`}>California</span>
              <span className={`text-sm tracking-widest uppercase font-medium ${scrolled ? 'text-sky-600' : 'text-sky-600'}`}>Dental</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`text-sm font-medium transition-colors hover:text-sky-600 ${location.pathname === item.path ? 'text-sky-600' : 'text-slate-600'}`}
              >
                {item.name}
              </Link>
            ))}
            <a href="tel:8183613889" className="flex items-center space-x-2 text-sky-600 font-semibold border-2 border-sky-600 px-4 py-2 rounded-full hover:bg-sky-600 hover:text-white transition-all">
              <Phone size={18} />
              <span>(818) 361-3889</span>
            </a>
            <Link to="/contact" className="bg-sky-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-sky-700 shadow-lg shadow-sky-200 transition-all">
              Book Now
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button className="lg:hidden text-slate-900" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl animate-in fade-in slide-in-from-top-4">
          <div className="px-4 pt-4 pb-8 space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="block text-lg font-medium text-slate-900 hover:text-sky-600"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4 space-y-3">
              <a href="tel:8183613889" className="flex items-center justify-center space-x-2 w-full py-3 bg-sky-50 text-sky-600 rounded-xl font-bold">
                <Phone size={20} />
                <span>Call Us Today</span>
              </a>
              <Link 
                to="/contact" 
                className="block w-full text-center py-3 bg-sky-600 text-white rounded-xl font-bold shadow-lg"
                onClick={() => setIsOpen(false)}
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-sky-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">CD</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl text-white leading-none">California</span>
                <span className="text-sm tracking-widest uppercase font-medium text-sky-400">Dental</span>
              </div>
            </Link>
            <p className="text-slate-400 leading-relaxed">
              Personalized, gentle dental care for healthy, confident smiles. Changing lives one smile at a time in San Fernando.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-sky-600 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-sky-600 transition-colors"><Facebook size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Our Services</h4>
            <ul className="space-y-3">
              <li><Link to="/services" className="hover:text-sky-400 transition-colors">General Dentistry</Link></li>
              <li><Link to="/services" className="hover:text-sky-400 transition-colors">Cosmetic Dentistry</Link></li>
              <li><Link to="/services" className="hover:text-sky-400 transition-colors">Dental Implants</Link></li>
              <li><Link to="/services" className="hover:text-sky-400 transition-colors">Invisalign®</Link></li>
              <li><Link to="/services" className="hover:text-sky-400 transition-colors">Emergency Care</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="text-sky-400 shrink-0" size={20} />
                <span>1009 Glenoaks Blvd,<br />San Fernando, CA 91340</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-sky-400 shrink-0" size={20} />
                <a href="tel:8183613889">(818) 361-3889</a>
              </li>
              <li className="flex items-center space-x-3">
                <Clock className="text-sky-400 shrink-0" size={20} />
                <span>Mon-Fri: 9am - 6pm</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Find Your Smile</h4>
            <p className="text-sm mb-4">Subscribe for oral health tips and office updates.</p>
            <form className="flex">
              <input type="email" placeholder="Email address" className="bg-slate-800 border-none rounded-l-lg px-4 py-2 w-full focus:ring-1 focus:ring-sky-500" />
              <button className="bg-sky-600 text-white px-4 py-2 rounded-r-lg hover:bg-sky-700 transition-colors">Join</button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>© 2024 California Dental. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#" className="hover:text-slate-300">ADA Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow pt-20">
        {children}
      </main>
      <Footer />
      
      {/* Persistent Mobile CTA */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 px-4 py-3 z-40 flex space-x-4 shadow-2xl">
        <a href="tel:8183613889" className="flex-1 flex items-center justify-center space-x-2 bg-slate-100 text-slate-700 py-3 rounded-xl font-bold">
          <Phone size={18} />
          <span>Call</span>
        </a>
        <Link to="/contact" className="flex-1 flex items-center justify-center space-x-2 bg-sky-600 text-white py-3 rounded-xl font-bold">
          <Calendar size={18} />
          <span>Book Now</span>
        </Link>
      </div>
    </div>
  );
};
