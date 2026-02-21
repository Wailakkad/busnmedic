import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, Instagram, Facebook, Mail, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Accueil', href: '/' },
    { name: 'Nos produits', href: '/produits' },
    { name: 'Services', href: '/services' },
    { name: 'Promotions', href: '/promotions' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Top Bar - Hidden on scroll for cleaner look */}
      <motion.div 
        initial={{ height: 'auto', opacity: 1 }}
        animate={{ height: isScrolled ? 0 : 'auto', opacity: isScrolled ? 0 : 1 }}
        className="bg-medical-green text-white overflow-hidden hidden md:block"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 text-xs font-medium">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-6">
              <span className="flex items-center gap-2">
                <Phone size={14} className="text-green-200" /> +212 6 69 03 79 64
              </span>
              <span className="flex items-center gap-2">
                <MapPin size={14} className="text-green-200" /> Bernoussi, Casablanca
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-green-100">Ouvert du Lundi au Samedi : 9h - 20h</span>
              <div className="h-3 w-px bg-green-400 mx-2"></div>
              <div className="flex space-x-3">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-white text-green-100 transition-colors"><Instagram size={14} /></a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-white text-green-100 transition-colors"><Facebook size={14} /></a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Header */}
      <header 
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300 border-b border-transparent",
          isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-2 border-gray-100" : "bg-white py-4"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 flex items-center justify-center bg-gradient-to-br from-medical-green to-medical-teal rounded-xl text-white shadow-lg group-hover:shadow-medical-green/30 transition-all duration-300">
                <span className="font-bold text-2xl">+</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl leading-none text-gray-900 tracking-tight group-hover:text-medical-green transition-colors">BUSNIMEDIC</span>
                <span className="text-[10px] text-gray-500 font-semibold tracking-[0.2em] uppercase mt-0.5">Parapharmacie</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "px-4 py-2 text-sm font-medium rounded-full transition-all duration-200",
                    isActive(item.href) 
                      ? "text-medical-green bg-medical-light" 
                      : "text-gray-600 hover:text-medical-green hover:bg-gray-50"
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+212669037964"
                className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 text-gray-600 hover:border-medical-green hover:text-medical-green transition-all"
                title="Appeler"
              >
                <Phone size={18} />
              </a>
              <a
                href="https://wa.me/212669037964"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 bg-medical-green text-white px-5 py-2.5 rounded-full font-medium hover:bg-medical-dark transition-all shadow-lg shadow-medical-green/20 hover:shadow-medical-green/40 transform hover:-translate-y-0.5 text-sm"
              >
                <MessageCircle size={18} />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center gap-4">
              <a
                href="https://wa.me/212669037964"
                className="text-medical-green"
              >
                <MessageCircle size={24} />
              </a>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-600 hover:text-medical-green focus:outline-none p-1"
              >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-1">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "block px-4 py-3 rounded-xl text-base font-medium transition-colors",
                      isActive(item.href)
                        ? "bg-medical-light text-medical-green"
                        : "text-gray-700 hover:bg-gray-50 hover:text-medical-green"
                    )}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="mt-6 px-2 grid grid-cols-2 gap-3">
                  <a
                    href="tel:+212669037964"
                    className="flex items-center justify-center gap-2 w-full border border-gray-200 text-gray-700 px-4 py-3 rounded-xl font-medium hover:bg-gray-50 transition-colors"
                  >
                    <Phone size={18} /> Appeler
                  </a>
                  <a
                    href="https://wa.me/212669037964"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-medical-green text-white px-4 py-3 rounded-xl font-medium hover:bg-medical-dark transition-colors"
                  >
                    <MessageCircle size={18} /> WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-medical-green via-medical-teal to-medical-green"></div>
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-medical-green/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center bg-medical-green rounded-xl text-white">
                <span className="font-bold text-2xl">+</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl tracking-tight">BUSNIMEDIC</span>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest">Parapharmacie</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Votre espace santé, beauté et bien-être à Bernoussi. Des produits de qualité et des conseils d'experts pour toute la famille.
            </p>
            <div className="flex space-x-3 pt-2">
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-medical-green hover:text-white transition-all duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-medical-green hover:text-white transition-all duration-300">
                <Facebook size={18} />
              </a>
              <a href="mailto:Busnmedic.para@gmail.com" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-medical-green hover:text-white transition-all duration-300">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Navigation</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-medical-green transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-medical-green"></span> Accueil</Link></li>
              <li><Link to="/produits" className="hover:text-medical-green transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-gray-700"></span> Nos produits</Link></li>
              <li><Link to="/services" className="hover:text-medical-green transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-gray-700"></span> Services</Link></li>
              <li><Link to="/promotions" className="hover:text-medical-green transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-gray-700"></span> Promotions</Link></li>
              <li><Link to="/contact" className="hover:text-medical-green transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-gray-700"></span> Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white">Contact</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3 group">
                <div className="bg-gray-800 p-2 rounded-lg text-medical-green group-hover:bg-medical-green group-hover:text-white transition-colors">
                  <MapPin size={16} />
                </div>
                <span className="mt-1">Bloc 48, N°134, Mansour 1,<br />Bernoussi, Casablanca</span>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="bg-gray-800 p-2 rounded-lg text-medical-green group-hover:bg-medical-green group-hover:text-white transition-colors">
                  <Phone size={16} />
                </div>
                <a href="tel:+212669037964" className="hover:text-white transition-colors">+212 6 69 03 79 64</a>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="bg-gray-800 p-2 rounded-lg text-medical-green group-hover:bg-medical-green group-hover:text-white transition-colors">
                  <Mail size={16} />
                </div>
                <a href="mailto:Busnmedic.para@gmail.com" className="hover:text-white transition-colors">Busnmedic.para@gmail.com</a>
              </li>
            </ul>
          </div>

          {/* Map Preview */}
          <div className="rounded-2xl overflow-hidden h-48 bg-gray-800 relative group border border-gray-700">
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.846465627236!2d-7.5333!3d33.5833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDM1JzAwLjAiTiA3wrAzMicwMC4wIlc!5e0!3m2!1sen!2sma!4v1620000000000!5m2!1sen!2sma" 
               width="100%" 
               height="100%" 
               style={{border:0, filter: 'grayscale(100%) invert(90%)'}} 
               allowFullScreen 
               loading="lazy"
               className="opacity-60 group-hover:opacity-100 transition-opacity duration-500"
             ></iframe>
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
               <div className="bg-gray-900/80 backdrop-blur-sm px-4 py-2 rounded-lg text-xs font-medium text-white border border-gray-700 group-hover:bg-medical-green/90 group-hover:border-medical-green transition-colors">
                 Voir sur la carte
               </div>
             </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Parapharmacie Busnimedic. Tous droits réservés.</p>
          <div className="flex space-x-6">
            <Link to="/mentions-legales" className="hover:text-white transition-colors">Mentions légales</Link>
            <Link to="/confidentialite" className="hover:text-white transition-colors">Politique de confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
