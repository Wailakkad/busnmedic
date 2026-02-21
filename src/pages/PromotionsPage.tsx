import React from 'react';
import { motion } from 'motion/react';
import { Tag, Calendar, ArrowRight, Percent } from 'lucide-react';

const promotions = [
  {
    id: 1,
    title: "Pack Soin Visage Anti-âge",
    desc: "Une routine complète pour redonner de l'éclat et de la fermeté à votre peau. Comprend une crème jour, un sérum et un contour des yeux.",
    price: "450 DH",
    oldPrice: "580 DH",
    image: "https://images.unsplash.com/photo-1556228720-19de75220202?q=80&w=2070&auto=format&fit=crop",
    validUntil: "30 Mars 2026",
    discount: "-22%"
  },
  {
    id: 2,
    title: "Hygiène Bébé - Lot de 2",
    desc: "Profitez de notre offre spéciale sur les gels lavants doux pour bébé. Le 2ème à -50%.",
    price: "120 DH",
    oldPrice: "160 DH",
    image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=2075&auto=format&fit=crop",
    validUntil: "15 Avril 2026",
    discount: "-25%"
  },
  {
    id: 3,
    title: "Tensiomètre Automatique",
    desc: "Surveillez votre tension à domicile avec précision. Garantie 2 ans.",
    price: "399 DH",
    oldPrice: "499 DH",
    image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=2979&auto=format&fit=crop",
    validUntil: "Stock limité",
    discount: "-20%"
  },
  {
    id: 4,
    title: "Protection Solaire - Pack Famille",
    desc: "Préparez l'été avec notre pack solaire : 1 spray enfant + 1 crème visage adulte + 1 lait après-soleil offert.",
    price: "280 DH",
    oldPrice: "350 DH",
    image: "https://images.unsplash.com/photo-1532413992378-f169ac26fff0?q=80&w=2070&auto=format&fit=crop",
    validUntil: "30 Juin 2026",
    discount: "-20%"
  }
];

export default function PromotionsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Wave */}
      <div className="relative bg-medical-pink pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]"></div>
        <div className="absolute -bottom-1 left-0 w-full overflow-hidden leading-[0]">
           <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[60px] fill-gray-50">
             <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
           </svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider mb-6 border border-white/20 backdrop-blur-sm"
          >
            <Percent size={14} /> Offres Spéciales
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            Promotions du Moment
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-pink-50 max-w-2xl mx-auto"
          >
            Profitez de nos meilleures offres sur une sélection de produits de qualité.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 pb-24 relative z-20">
        <div className="grid md:grid-cols-2 gap-8">
          {promotions.map((promo, index) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              key={promo.id}
              className="bg-white rounded-[2rem] overflow-hidden shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-all border border-gray-100 flex flex-col sm:flex-row group"
            >
              <div className="sm:w-2/5 relative overflow-hidden">
                <img 
                  src={promo.image} 
                  alt={promo.title} 
                  className="w-full h-full object-cover min-h-[240px] group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-medical-pink text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                  <Tag size={12} /> {promo.discount}
                </div>
              </div>
              <div className="sm:w-3/5 p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-gray-400 text-xs font-medium mb-3 uppercase tracking-wide">
                    <Calendar size={12} /> Valable jusqu'au {promo.validUntil}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-medical-pink transition-colors">{promo.title}</h3>
                  <p className="text-gray-600 text-sm mb-6 leading-relaxed">{promo.desc}</p>
                </div>
                
                <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-gray-400 line-through text-sm font-medium">{promo.oldPrice}</span>
                    <span className="text-2xl font-bold text-medical-pink">{promo.price}</span>
                  </div>
                  <a
                    href={`https://wa.me/212669037964?text=Bonjour, je souhaite profiter de la promo : ${promo.title}`}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-gray-900 text-white px-5 py-3 rounded-xl text-sm font-bold hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center gap-2"
                  >
                    Profiter <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center bg-white p-10 rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Vous ne trouvez pas ce que vous cherchez ?</h3>
          <p className="text-gray-600 mb-8 text-lg">
            D'autres promotions sont disponibles en magasin. Contactez-nous pour connaître toutes nos offres actuelles.
          </p>
          <a
            href="https://wa.me/212669037964"
            className="inline-flex items-center gap-2 text-medical-green font-bold text-lg hover:gap-3 transition-all"
          >
            Nous contacter sur WhatsApp <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </div>
  );
}
