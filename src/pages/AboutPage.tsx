import React from 'react';
import { motion } from 'motion/react';
import { Users, Heart, ShieldCheck, Clock, Award, Smile } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Wave */}
      <div className="relative bg-medical-green pt-20 pb-32 overflow-hidden">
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
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-wider mb-6 border border-white/20 backdrop-blur-sm"
          >
            <Users size={14} /> Qui sommes-nous ?
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            À propos de Busnimedic
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-green-50 max-w-2xl mx-auto"
          >
            Votre partenaire santé de confiance au cœur de Bernoussi.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 pb-24 relative z-20 space-y-24">
        {/* Qui sommes nous */}
        <section className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 md:order-1 relative"
          >
            <div className="absolute inset-0 bg-medical-green/10 rounded-[2.5rem] transform -rotate-3 scale-105"></div>
            <img 
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2068&auto=format&fit=crop" 
              alt="Notre pharmacie" 
              className="rounded-[2.5rem] shadow-2xl w-full relative z-10"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2 space-y-6"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">Notre Histoire</h2>
            <div className="space-y-4 text-gray-600 leading-relaxed text-lg">
              <p>
                Fondée avec la volonté d'apporter un service de proximité et de qualité, la <strong>Parapharmacie Busnimedic</strong> est devenue une référence dans le quartier de Bernoussi à Casablanca.
              </p>
              <p>
                Situés au Bloc 48, N°134, Mansour 1, nous avons conçu notre espace pour qu'il soit accueillant, moderne et rassurant. Plus qu'un simple point de vente, nous sommes un lieu d'écoute et de conseil.
              </p>
              <p>
                Notre engagement est simple : vous proposer les meilleurs produits de santé, de beauté et de bien-être, tout en vous offrant l'expertise nécessaire pour faire les bons choix pour vous et votre famille.
              </p>
            </div>
          </motion.div>
        </section>

        {/* Mission & Values */}
        <section>
          <div className="text-center mb-16">
            <span className="text-medical-green font-bold tracking-wider uppercase text-sm">Nos Engagements</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2">Notre Mission & Nos Valeurs</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Heart, title: "Santé & Bien-être", desc: "Votre santé est notre priorité absolue. Nous sélectionnons des produits sûrs et efficaces.", color: "text-pink-600 bg-pink-50" },
              { icon: Users, title: "Proximité", desc: "Ancrés à Bernoussi, nous connaissons nos clients et tissons des liens de confiance durables.", color: "text-blue-600 bg-blue-50" },
              { icon: ShieldCheck, title: "Qualité Certifiée", desc: "Nous ne travaillons qu'avec des marques reconnues respectant les normes internationales.", color: "text-green-600 bg-green-50" },
              { icon: Clock, title: "Disponibilité", desc: "Une équipe toujours disponible pour répondre à vos questions, en magasin ou sur WhatsApp.", color: "text-orange-600 bg-orange-50" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-lg shadow-gray-200/50 border border-gray-100 text-center hover:shadow-xl transition-all group"
              >
                <div className={`w-16 h-16 ${item.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon size={32} />
                </div>
                <h3 className="font-bold text-xl mb-3 text-gray-900">{item.title}</h3>
                <p className="text-gray-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="bg-white rounded-[3rem] p-8 md:p-16 text-center shadow-xl border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-medical-green/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-medical-teal/5 rounded-full blur-3xl -ml-20 -mb-20"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Une équipe à votre écoute</h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg mb-12">
              Notre équipe est composée de professionnels formés et passionnés. Que ce soit pour un conseil dermatologique, une orientation pour un équipement orthopédique ou des astuces pour les jeunes parents, nous sommes là pour vous guider avec bienveillance et professionnalisme.
            </p>
            <div className="grid sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
               {[
                 { name: "Dr. Sarah", role: "Pharmacienne", icon: Award },
                 { name: "Ahmed", role: "Conseiller Orthopédie", icon: ShieldCheck },
                 { name: "Leila", role: "Conseillère Beauté", icon: Smile }
               ].map((member, i) => (
                 <motion.div 
                   key={i}
                   whileHover={{ y: -5 }}
                   className="bg-gray-50 p-6 rounded-2xl border border-gray-100"
                 >
                   <div className="aspect-square rounded-full bg-white mb-4 mx-auto w-32 overflow-hidden shadow-md border-4 border-white">
                     <img src={`https://picsum.photos/seed/team${i}/300`} alt={member.name} className="w-full h-full object-cover" />
                   </div>
                   <div className="font-bold text-xl text-gray-900">{member.name}</div>
                   <div className="text-medical-green font-medium flex items-center justify-center gap-1 mt-1">
                     <member.icon size={14} /> {member.role}
                   </div>
                 </motion.div>
               ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
