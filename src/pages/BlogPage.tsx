import React from 'react';
import { motion } from 'motion/react';
import { User, Calendar, ArrowRight, BookOpen } from 'lucide-react';

const articles = [
  {
    id: 1,
    title: "Les indispensables pour l'arrivée de bébé",
    excerpt: "Préparer la valise de maternité et la trousse de toilette de bébé peut être stressant. Voici notre liste des essentiels pour accueillir votre nouveau-né en toute sérénité.",
    image: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=2070&auto=format&fit=crop",
    date: "20 Fév 2026",
    author: "Dr. Sarah",
    category: "Maternité",
    readTime: "5 min"
  },
  {
    id: 2,
    title: "Bien choisir sa crème solaire à Casablanca",
    excerpt: "Avec l'ensoleillement de notre belle ville, protéger sa peau est crucial. Découvrez comment choisir l'indice de protection adapté à votre phototype.",
    image: "https://images.unsplash.com/photo-1532413992378-f169ac26fff0?q=80&w=2070&auto=format&fit=crop",
    date: "15 Fév 2026",
    author: "Équipe Busnimedic",
    category: "Dermatologie",
    readTime: "4 min"
  },
  {
    id: 3,
    title: "Astuces pour les personnes diabétiques",
    excerpt: "Vivre avec le diabète demande une attention quotidienne. Voici quelques conseils simples pour mieux gérer votre glycémie et prendre soin de vos pieds.",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop",
    date: "10 Fév 2026",
    author: "Dr. Ahmed",
    category: "Santé",
    readTime: "6 min"
  },
  {
    id: 4,
    title: "Conseils d'hygiène dentaire au quotidien",
    excerpt: "Un beau sourire commence par une bonne hygiène. Brossage, fil dentaire, bain de bouche : on vous explique les bons gestes pour éviter les caries.",
    image: "https://images.unsplash.com/photo-1559656914-a30970c1affd?q=80&w=1887&auto=format&fit=crop",
    date: "05 Fév 2026",
    author: "Équipe Busnimedic",
    category: "Hygiène",
    readTime: "3 min"
  }
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Wave */}
      <div className="relative bg-medical-teal pt-20 pb-32 overflow-hidden">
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
            <BookOpen size={14} /> Blog & Conseils
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            Conseils Santé
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-teal-50 max-w-2xl mx-auto"
          >
            Retrouvez nos articles, astuces et guides pour prendre soin de vous et de votre famille au quotidien.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 pb-24 relative z-20">
        <div className="grid md:grid-cols-2 gap-10">
          {articles.map((article, index) => (
            <motion.article
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              key={article.id}
              className="bg-white rounded-[2rem] overflow-hidden shadow-lg shadow-gray-200/50 hover:shadow-2xl transition-all border border-gray-100 flex flex-col group h-full"
            >
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-medical-teal uppercase tracking-wide shadow-sm z-20">
                  {article.category}
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex items-center gap-4 text-gray-400 text-xs font-medium mb-4">
                  <span className="flex items-center gap-1"><Calendar size={14} /> {article.date}</span>
                  <span className="flex items-center gap-1"><User size={14} /> {article.author}</span>
                  <span className="ml-auto text-medical-teal">{article.readTime} de lecture</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-medical-teal transition-colors cursor-pointer leading-tight">
                  {article.title}
                </h2>
                <p className="text-gray-600 leading-relaxed mb-8 flex-1">
                  {article.excerpt}
                </p>
                <div className="mt-auto pt-6 border-t border-gray-50">
                  <button className="text-medical-teal font-bold inline-flex items-center gap-2 hover:gap-3 transition-all">
                    Lire l'article complet <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
