import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown, ChevronUp, Sparkles, Heart, ShieldCheck, Baby, Stethoscope, Activity } from 'lucide-react';

const services = [
  {
    title: "Conseil Parapharmaceutique",
    desc: "Nos experts sont là pour vous écouter et vous orienter vers les produits les plus adaptés à votre type de peau, vos besoins capillaires ou votre bien-être général.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop",
    icon: Sparkles,
    color: "text-purple-600 bg-purple-50"
  },
  {
    title: "Accompagnement Diabétique",
    desc: "Nous aidons les patients diabétiques à choisir leur matériel (lecteurs, bandelettes) et leur prodiguons des conseils pour le suivi quotidien de leur glycémie.",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop",
    icon: Activity,
    color: "text-blue-600 bg-blue-50"
  },
  {
    title: "Expertise Orthopédique",
    desc: "Besoin d'une attelle, d'une ceinture lombaire ou de bas de contention ? Nous prenons vos mesures et vous conseillons pour un confort optimal.",
    image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?q=80&w=2070&auto=format&fit=crop",
    icon: ShieldCheck,
    color: "text-orange-600 bg-orange-50"
  },
  {
    title: "Univers Bébé & Maman",
    desc: "De la grossesse aux premiers pas, nous accompagnons les jeunes parents avec une sélection de produits sûrs pour l'hygiène, l'alimentation et le soin de bébé.",
    image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=2070&auto=format&fit=crop",
    icon: Baby,
    color: "text-pink-600 bg-pink-50"
  }
];

const faqs = [
  { q: "Quels sont vos horaires d'ouverture ?", a: "Nous sommes ouverts du lundi au samedi de 9h00 à 20h00. Les horaires peuvent varier les jours fériés." },
  { q: "Faut-il une ordonnance pour acheter chez vous ?", a: "Non, nous sommes une parapharmacie. Nous vendons des produits de santé, d'hygiène et de cosmétique qui ne nécessitent pas d'ordonnance médicale." },
  { q: "Puis-je réserver un produit par WhatsApp ?", a: "Oui, tout à fait ! Envoyez-nous la photo ou le nom du produit sur WhatsApp au +212 6 69 03 79 64 et nous le mettrons de côté pour vous." },
  { q: "Faites-vous la livraison ?", a: "Nous privilégions l'accueil en magasin pour mieux vous conseiller, mais contactez-nous pour des demandes spécifiques sur Bernoussi." },
  { q: "Acceptez-vous les retours ?", a: "Pour des raisons d'hygiène et de sécurité sanitaire, certains produits ne peuvent pas être repris. Contactez-nous pour plus de détails." },
  { q: "Avez-vous des produits bio ?", a: "Oui, nous proposons une large gamme de produits cosmétiques et de soins certifiés bio et naturels." }
];

const AccordionItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        className="w-full py-6 flex justify-between items-center text-left focus:outline-none group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={`font-bold text-lg transition-colors ${isOpen ? 'text-medical-green' : 'text-gray-900 group-hover:text-medical-green'}`}>
          {question}
        </span>
        <div className={`p-2 rounded-full transition-colors ${isOpen ? 'bg-medical-green text-white' : 'bg-gray-100 text-gray-500 group-hover:bg-medical-green/20 group-hover:text-medical-green'}`}>
          {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        className="overflow-hidden"
      >
        <p className="pb-6 text-gray-600 leading-relaxed">
          {answer}
        </p>
      </motion.div>
    </div>
  );
};

export default function ServicesPage() {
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
            <Stethoscope size={14} /> Expertise & Conseil
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            Nos Services & Conseils
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-green-50 max-w-2xl mx-auto"
          >
            Au-delà des produits, nous vous offrons une expertise et un accompagnement personnalisé pour votre santé.
          </motion.p>
        </div>
      </div>

      {/* Services List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 pb-24 relative z-20">
        <div className="space-y-24">
          {services.map((service, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              key={index} 
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-20 items-center`}
            >
              <div className="lg:w-1/2 w-full">
                <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl group">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60 transition-opacity group-hover:opacity-40"></div>
                  <img src={service.image} alt={service.title} className="w-full h-[400px] object-cover transform group-hover:scale-105 transition-transform duration-700" />
                  
                  {/* Floating Icon */}
                  <div className={`absolute top-6 left-6 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg backdrop-blur-md bg-white/90 ${service.color}`}>
                    <service.icon size={32} />
                  </div>
                </div>
              </div>
              <div className="lg:w-1/2 space-y-6">
                <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${service.color.replace('text-', 'bg-').replace('bg-', 'text-').split(' ')[0]} bg-opacity-10`}>
                  Service {index + 1}
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">{service.title}</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {service.desc}
                </p>
                <a 
                  href="https://wa.me/212669037964" 
                  className="inline-flex items-center gap-2 text-medical-green font-bold hover:gap-3 transition-all group"
                >
                  Demander conseil maintenant <span className="bg-medical-green/10 p-1 rounded-full group-hover:bg-medical-green group-hover:text-white transition-colors"><ChevronDown className="-rotate-90" size={16} /></span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="text-medical-green font-bold tracking-wider uppercase text-sm">FAQ</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2">Questions Fréquentes</h2>
            <p className="text-gray-600 mt-4">Tout ce que vous devez savoir sur Busnimedic</p>
          </div>
          <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 px-8 py-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
