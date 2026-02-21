import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, MessageCircle, ShoppingBag } from 'lucide-react';

const categories = [
  { id: 'all', name: 'Tous les produits' },
  { id: 'cosmetique', name: 'Cosmétiques' },
  { id: 'dentaire', name: 'Hygiène Dentaire' },
  { id: 'diabete', name: 'Espace Diabétique' },
  { id: 'orthopedie', name: 'Orthopédie' },
  { id: 'bebe', name: 'Produits Bébé' },
];

const products = [
  { id: 1, name: "Crème Hydratante Visage", category: "cosmetique", price: "180 DH", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1887&auto=format&fit=crop", desc: "Hydratation intense 24h pour peaux sensibles." },
  { id: 2, name: "Lecteur de Glycémie", category: "diabete", price: "450 DH", image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?q=80&w=2979&auto=format&fit=crop", desc: "Kit complet avec bandelettes et stylo piqueur." },
  { id: 3, name: "Brosse à dents électrique", category: "dentaire", price: "300 DH", image: "https://images.unsplash.com/photo-1559656914-a30970c1affd?q=80&w=1887&auto=format&fit=crop", desc: "Technologie sonique pour un nettoyage en profondeur." },
  { id: 4, name: "Lait infantile 1er âge", category: "bebe", price: "95 DH", image: "https://images.unsplash.com/photo-1632053009586-580796b42b93?q=80&w=2070&auto=format&fit=crop", desc: "Formule enrichie en fer et vitamines." },
  { id: 5, name: "Ceinture Lombaire", category: "orthopedie", price: "350 DH", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=2030&auto=format&fit=crop", desc: "Soutien renforcé pour soulager les douleurs dorsales." },
  { id: 6, name: "Sérum Anti-âge", category: "cosmetique", price: "290 DH", image: "https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?q=80&w=1887&auto=format&fit=crop", desc: "Concentré en acide hyaluronique." },
  { id: 7, name: "Couches Bébé T3", category: "bebe", price: "120 DH", image: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=2070&auto=format&fit=crop", desc: "Pack économique, protection 12h." },
  { id: 8, name: "Attelle Cheville", category: "orthopedie", price: "220 DH", image: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?q=80&w=2070&auto=format&fit=crop", desc: "Stabilisation légère pour entorses bénignes." },
];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-10 pb-20 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm py-16 mb-8 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-medical-light text-medical-green text-xs font-bold uppercase tracking-wider mb-4"
          >
            <ShoppingBag size={14} /> Catalogue
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
          >
            Nos Produits
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 max-w-2xl mx-auto text-lg"
          >
            Explorez notre catalogue. La disponibilité peut varier, contactez-nous sur WhatsApp pour commander.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filters & Search */}
        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          {/* Sidebar Categories (Desktop) */}
          <div className="hidden lg:block w-72 shrink-0 space-y-2">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
              <h3 className="font-bold text-gray-900 mb-6 px-2 flex items-center gap-2 text-lg">
                <Filter size={20} /> Catégories
              </h3>
              <div className="space-y-1">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl transition-all duration-200 font-medium ${
                      activeCategory === cat.id 
                        ? 'bg-medical-green text-white shadow-md shadow-medical-green/20' 
                        : 'text-gray-600 hover:bg-gray-50 hover:text-medical-green'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Categories */}
          <div className="lg:hidden">
            <div className="flex overflow-x-auto pb-4 gap-2 scrollbar-hide -mx-4 px-4">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                    activeCategory === cat.id 
                      ? 'bg-medical-green text-white shadow-lg shadow-medical-green/20' 
                      : 'bg-white text-gray-600 border border-gray-200 shadow-sm'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Search Bar */}
            <div className="relative mb-8">
              <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Rechercher un produit..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-14 pr-4 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-medical-green focus:border-transparent outline-none transition-all shadow-sm text-gray-900 bg-white"
              />
            </div>

            {/* Product Grid */}
            <AnimatePresence mode="popLayout">
              {filteredProducts.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      key={product.id}
                      className="bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col h-full"
                    >
                      <div className="aspect-square bg-gray-50 relative overflow-hidden p-6 flex items-center justify-center">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="bg-white/90 backdrop-blur-sm text-gray-900 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-sm border border-gray-100">
                            {categories.find(c => c.id === product.category)?.name}
                          </span>
                        </div>
                      </div>
                      <div className="p-6 flex-1 flex flex-col">
                        <h3 className="font-bold text-gray-900 mb-2 text-lg leading-tight">{product.name}</h3>
                        <p className="text-sm text-gray-500 mb-6 line-clamp-2 leading-relaxed">{product.desc}</p>
                        <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
                          <span className="font-bold text-xl text-gray-900">{product.price}</span>
                          <a
                            href={`https://wa.me/212669037964?text=Bonjour, je suis intéressé par le produit : ${product.name}`}
                            target="_blank"
                            rel="noreferrer"
                            className="bg-medical-light text-medical-green p-3 rounded-xl hover:bg-medical-green hover:text-white transition-all duration-300 shadow-sm hover:shadow-md"
                            title="Commander sur WhatsApp"
                          >
                            <MessageCircle size={20} />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }}
                  className="text-center py-20 bg-white rounded-3xl border border-gray-100 border-dashed"
                >
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                    <Search size={24} />
                  </div>
                  <p className="text-gray-900 font-medium text-lg">Aucun produit trouvé</p>
                  <p className="text-gray-500">Essayez une autre recherche ou catégorie.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
