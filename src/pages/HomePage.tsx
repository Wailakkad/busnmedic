import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Phone, MessageCircle, Star, CheckCircle2, MapPin, ShieldCheck, Heart, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, ease: "easeOut" }
};

const stagger = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.1 }
};

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-soft pt-10 pb-20 lg:pt-20 lg:pb-32 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-medical-green/5 rounded-bl-[100px] -z-10 hidden lg:block"></div>
        <div className="absolute top-20 left-10 w-64 h-64 bg-medical-teal/5 rounded-full blur-3xl -z-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            {/* Left Column: Text & CTAs */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-medical-green text-xs font-bold uppercase tracking-wider shadow-sm border border-green-100">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-medical-green"></span>
                </span>
                Ouvert aujourd'hui à Bernoussi
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-[1.1]">
                Votre espace <span className="text-gradient">santé & bien-être</span> à Bernoussi
              </h1>
              
              <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                Cosmétiques, hygiène dentaire, espace diabétique, orthopédie et produits bébé avec conseil personnalisé en plein cœur de Mansour 1.
              </p>
              
              {/* Universe Pills */}
              <div className="flex flex-wrap gap-2">
                {['Cosmétique', 'Bébé', 'Orthopédie', 'Diabète'].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-medium text-gray-600">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <a 
                  href="tel:+212669037964"
                  className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-medical-green text-white rounded-full font-semibold hover:bg-medical-dark transition-all shadow-lg shadow-medical-green/20 hover:shadow-medical-green/40 transform hover:-translate-y-1"
                >
                  <Phone size={20} />
                  Appeler maintenant
                </a>
                <a 
                  href="https://wa.me/212669037964"
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-white text-gray-800 border border-gray-200 rounded-full font-semibold hover:bg-gray-50 hover:border-medical-green hover:text-medical-green transition-all shadow-sm hover:shadow-md transform hover:-translate-y-1"
                >
                  <MessageCircle size={20} />
                  Écrire sur WhatsApp
                </a>
              </div>

              {/* Social Proof */}
              <div className="flex items-center gap-4 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-gray-200">
                      <img src={`https://picsum.photos/seed/user${i}/100`} alt="Client" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <div className="flex text-yellow-400 mb-0.5">
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                  </div>
                  <p className="font-medium text-gray-600">Très appréciée par les familles</p>
                </div>
              </div>
            </motion.div>
            
            {/* Right Column: Image with Organic Shape */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative z-10">
                <div className="absolute inset-0 bg-medical-green/10 rounded-[2rem] transform rotate-3 scale-105 -z-10"></div>
                <img 
                  src="https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=2979&auto=format&fit=crop" 
                  alt="Pharmacienne Busnimedic" 
                  className="w-full h-[600px] object-cover rounded-[2rem] shadow-2xl"
                />
                
                {/* Floating Badge 1 */}
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1, duration: 0.5 }}
                  className="absolute top-10 -left-10 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3"
                >
                  <div className="bg-green-100 p-2 rounded-full text-medical-green">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">Produits Certifiés</p>
                    <p className="text-xs text-gray-500">100% Authentique</p>
                  </div>
                </motion.div>

                {/* Floating Badge 2 */}
                <motion.div 
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.2, duration: 0.5 }}
                  className="absolute bottom-10 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3"
                >
                  <div className="bg-pink-100 p-2 rounded-full text-medical-pink">
                    <Heart size={24} fill="currentColor" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">Conseil Expert</p>
                    <p className="text-xs text-gray-500">À votre écoute</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Nos Univers (Best Deals Style) */}
      <section className="py-20 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.span {...fadeIn} className="text-medical-green font-bold tracking-wider uppercase text-sm">Nos Catégories</motion.span>
            <motion.h2 {...fadeIn} className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2 mb-4">Explorez nos univers</motion.h2>
            <motion.p {...fadeIn} className="text-gray-600 max-w-2xl mx-auto">Tout ce dont vous avez besoin pour votre santé et votre beauté.</motion.p>
          </div>
          
          <motion.div 
            variants={stagger}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
          >
            {[
              { title: "Cosmétiques", icon: "✨", desc: "Soins visage & corps", color: "bg-pink-50 text-pink-600 border-pink-100" },
              { title: "Hygiène Dentaire", icon: "🦷", desc: "Sourire éclatant", color: "bg-blue-50 text-blue-600 border-blue-100" },
              { title: "Diabétique", icon: "🩸", desc: "Suivi & contrôle", color: "bg-green-50 text-green-600 border-green-100" },
              { title: "Orthopédie", icon: "🦴", desc: "Confort & maintien", color: "bg-orange-50 text-orange-600 border-orange-100" },
              { title: "Bébé & Maman", icon: "👶", desc: "Douceur & soins", color: "bg-purple-50 text-purple-600 border-purple-100" },
            ].map((item, index) => (
              <motion.div 
                key={index}
                variants={fadeIn}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className={`p-6 rounded-3xl border ${item.color.split(' ')[2]} bg-white hover:shadow-xl transition-all cursor-pointer group flex flex-col items-center text-center h-full`}
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-4 ${item.color} group-hover:scale-110 transition-transform duration-300`}>
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-sm text-gray-500 mb-4">{item.desc}</p>
                <Link to="/produits" className="mt-auto text-sm font-semibold text-gray-900 group-hover:text-medical-green flex items-center gap-1 transition-colors">
                  Voir les produits <ArrowRight size={14} />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Best Sellers / Trending Products */}
      <section className="py-20 bg-medical-light/50 relative overflow-hidden">
        {/* Decorative Wave */}
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
          <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[60px] fill-white">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Nos Indispensables</h2>
              <p className="text-gray-600 mt-2">Les produits préférés de nos clients à Bernoussi.</p>
            </div>
            <Link to="/produits" className="hidden md:flex items-center gap-2 text-medical-green font-semibold hover:gap-3 transition-all">
              Tout voir <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Crème Hydratante", price: "180 DH", img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1887&auto=format&fit=crop", tag: "Best Seller" },
              { name: "Vitamine C", price: "220 DH", img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=2030&auto=format&fit=crop", tag: "Nouveauté" },
              { name: "Lait Bébé 1er âge", price: "95 DH", img: "https://images.unsplash.com/photo-1632053009586-580796b42b93?q=80&w=2070&auto=format&fit=crop", tag: "" },
              { name: "Brosse Électrique", price: "300 DH", img: "https://images.unsplash.com/photo-1559656914-a30970c1affd?q=80&w=1887&auto=format&fit=crop", tag: "Promo" },
            ].map((product, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all group border border-gray-100"
              >
                <div className="relative aspect-square rounded-xl overflow-hidden mb-4 bg-gray-100">
                  <img src={product.img} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  {product.tag && (
                    <span className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm text-gray-900 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wide">
                      {product.tag}
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{product.name}</h3>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-medical-green font-bold">{product.price}</span>
                  <a 
                    href={`https://wa.me/212669037964?text=Je suis intéressé par ${product.name}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-medical-green hover:text-white transition-colors"
                  >
                    <MessageCircle size={16} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link to="/produits" className="inline-flex items-center gap-2 text-medical-green font-semibold">
              Voir tous les produits <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section with Wave Background */}
      <section className="py-24 relative bg-medical-green overflow-hidden">
        {/* Background Patterns */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]"></div>
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] rotate-180">
           <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[60px] fill-medical-light/50">
             <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
           </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 text-white">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Nos Services & Conseils</h2>
            <p className="text-green-100 max-w-2xl mx-auto text-lg">Plus qu'une parapharmacie, un véritable accompagnement pour votre santé.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Conseil Personnalisé", desc: "Des experts à votre écoute pour vous guider vers les meilleurs choix.", icon: Sparkles },
              { title: "Suivi Diabétique", desc: "Accompagnement dans le choix et l'utilisation de votre matériel.", icon: Heart },
              { title: "Orthopédie", desc: "Prise de mesures et essayage pour un confort optimal.", icon: ShieldCheck },
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-3xl p-8 shadow-2xl shadow-green-900/20"
              >
                <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center text-medical-green mb-6">
                  <service.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.desc}</p>
                <Link to="/services" className="text-medical-green font-semibold hover:underline">En savoir plus</Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900">Ce que disent nos clients</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Fatima Z.", text: "Une équipe formidable, toujours souriante et de très bon conseil. Je recommande vivement !", role: "Cliente fidèle" },
              { name: "Karim B.", text: "J'y trouve toujours tout ce dont j'ai besoin pour mon bébé. Les prix sont corrects et le service au top.", role: "Jeune papa" },
              { name: "Samira L.", text: "Merci pour les conseils sur les produits diabétiques. Très professionnels et patients.", role: "Cliente" },
            ].map((review, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="bg-gray-50 p-8 rounded-3xl border border-gray-100 relative"
              >
                <div className="text-medical-green text-4xl font-serif absolute top-6 left-6 opacity-20">"</div>
                <p className="text-gray-600 mb-6 relative z-10 pt-4 italic">{review.text}</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
                    <img src={`https://picsum.photos/seed/review${i}/100`} alt={review.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{review.name}</p>
                    <p className="text-xs text-gray-500">{review.role}</p>
                  </div>
                  <div className="ml-auto flex text-yellow-400">
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map / Contact Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden flex flex-col lg:flex-row border border-gray-100">
            <div className="lg:w-2/5 p-10 lg:p-16 flex flex-col justify-center bg-gradient-to-br from-white to-gray-50">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Venez nous voir</h2>
              <p className="text-gray-600 mb-8 text-lg">
                Nous sommes situés au cœur de Bernoussi, facilement accessible.
              </p>
              
              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="bg-green-50 p-3 rounded-full text-medical-green">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Adresse</p>
                    <p className="text-gray-600">Bloc 48, N°134, Mansour 1,<br/>Bernoussi, Casablanca</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-green-50 p-3 rounded-full text-medical-green">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Téléphone</p>
                    <p className="text-gray-600">+212 6 69 03 79 64</p>
                  </div>
                </div>
              </div>
              
              <a 
                href="https://maps.google.com/?q=Bloc+48,+N°134,+Mansour+1,+Bernoussi,+Casablanca" 
                target="_blank" 
                rel="noreferrer"
                className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold text-center hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Ouvrir dans Google Maps
              </a>
            </div>
            <div className="lg:w-3/5 h-80 lg:h-auto bg-gray-200 relative">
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
      </section>
    </div>
  );
}
