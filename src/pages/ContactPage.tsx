import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Wave */}
      <div className="relative bg-medical-green pt-20 pb-40 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]"></div>
        <div className="absolute -bottom-1 left-0 w-full overflow-hidden leading-[0]">
           <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[80px] fill-gray-50">
             <path d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" className="opacity-50"></path>
             <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
           </svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            Contactez-nous
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-green-50 max-w-2xl mx-auto"
          >
            Une question ? Besoin d'un conseil ? Nous sommes à votre écoute à Bernoussi.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 pb-20 relative z-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Nos Coordonnées</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-5 group">
                  <div className="bg-green-50 p-4 rounded-2xl text-medical-green group-hover:bg-medical-green group-hover:text-white transition-colors duration-300">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">Adresse</h3>
                    <p className="text-gray-600 mt-1">
                      Bloc 48, N°134, Mansour 1,<br />
                      Bernoussi, Casablanca, Maroc
                    </p>
                    <a 
                      href="https://maps.google.com/?q=Bloc+48,+N°134,+Mansour+1,+Bernoussi,+Casablanca" 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-medical-green font-bold hover:underline mt-2 inline-block"
                    >
                      Voir l'itinéraire &rarr;
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-5 group">
                  <div className="bg-green-50 p-4 rounded-2xl text-medical-green group-hover:bg-medical-green group-hover:text-white transition-colors duration-300">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">Téléphone & WhatsApp</h3>
                    <p className="text-gray-600 mt-1">+212 6 69 03 79 64</p>
                    <div className="flex gap-3 mt-3">
                      <a href="tel:+212669037964" className="text-sm bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-xl transition-colors font-medium">Appeler</a>
                      <a href="https://wa.me/212669037964" className="text-sm bg-medical-green text-white hover:bg-medical-dark px-4 py-2 rounded-xl transition-colors font-medium flex items-center gap-2">
                        <MessageCircle size={16} /> WhatsApp
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-5 group">
                  <div className="bg-green-50 p-4 rounded-2xl text-medical-green group-hover:bg-medical-green group-hover:text-white transition-colors duration-300">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">Email</h3>
                    <a href="mailto:Busnmedic.para@gmail.com" className="text-gray-600 hover:text-medical-green transition-colors mt-1 block">
                      Busnmedic.para@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-medical-dark text-white p-8 rounded-[2rem] shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
              <h2 className="text-2xl font-bold mb-6 relative z-10">Horaires d'ouverture</h2>
              <div className="space-y-4 relative z-10">
                <div className="flex justify-between items-center border-b border-white/10 pb-4">
                  <span className="font-medium">Lundi - Samedi</span>
                  <span className="font-bold bg-white/20 px-3 py-1 rounded-lg">09:00 - 20:00</span>
                </div>
                <div className="flex justify-between items-center text-white/60">
                  <span>Dimanche</span>
                  <span>Fermé</span>
                </div>
              </div>
              <div className="mt-6 pt-4 flex items-start gap-2 text-sm text-white/80 relative z-10">
                <Clock size={16} className="mt-0.5 shrink-0" />
                <p>Les horaires peuvent changer les jours fériés. Merci de nous contacter pour confirmer.</p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white p-8 lg:p-10 rounded-[2.5rem] shadow-2xl shadow-gray-200/50 border border-gray-100"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Envoyez-nous un message</h2>
            <p className="text-gray-500 mb-8">Nous vous répondrons dans les plus brefs délais.</p>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">Nom complet</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-medical-green/10 focus:border-medical-green outline-none transition-all bg-gray-50 focus:bg-white"
                  placeholder="Votre nom"
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-bold text-gray-700 mb-2">Téléphone</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-medical-green/10 focus:border-medical-green outline-none transition-all bg-gray-50 focus:bg-white"
                    placeholder="06..."
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-medical-green/10 focus:border-medical-green outline-none transition-all bg-gray-50 focus:bg-white"
                    placeholder="votre@email.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows={5} 
                  className="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-medical-green/10 focus:border-medical-green outline-none transition-all bg-gray-50 focus:bg-white resize-none"
                  placeholder="Comment pouvons-nous vous aider ?"
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="w-full bg-medical-green text-white py-5 rounded-2xl font-bold hover:bg-medical-dark transition-all shadow-xl shadow-medical-green/20 hover:shadow-medical-green/40 transform hover:-translate-y-1 flex justify-center items-center gap-2 text-lg"
              >
                <Send size={20} /> Envoyer le message
              </button>
              <p className="text-xs text-center text-gray-400 mt-6">
                En soumettant ce formulaire, vous acceptez que nous traitions vos données pour répondre à votre demande.
              </p>
            </form>
          </motion.div>
        </div>
        
        {/* Map Full Width */}
        <div className="mt-20 rounded-[2.5rem] overflow-hidden shadow-2xl h-[500px] bg-gray-200 relative border-4 border-white">
           <iframe 
             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.846465627236!2d-7.5333!3d33.5833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDM1JzAwLjAiTiA3wrAzMicwMC4wIlc!5e0!3m2!1sen!2sma!4v1620000000000!5m2!1sen!2sma" 
             width="100%" 
             height="100%" 
             style={{border:0}} 
             allowFullScreen 
             loading="lazy"
             className="absolute inset-0"
           ></iframe>
        </div>
      </div>
    </div>
  );
}
