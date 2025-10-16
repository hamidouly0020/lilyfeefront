import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'framer-motion';

export function FeaturedCategories() {
  const categories = [
    {
      id: '1',
      name: 'Vêtements Élégants',
      description: 'Des vêtements de qualité avec du style pour toutes les occasions',
      image: 'https://images.unsplash.com/photo-1757140448293-fa0de8f449e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwdHJhZGl0aW9uYWwlMjBjbG90aGluZyUyMGZhc2hpb258ZW58MXx8fHwxNzU4MjA3NDI5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      itemCount: 45
    },
    {
      id: '2',
      name: 'Chaussures Tendance',
      description: 'Des chaussures élégantes et confortables pour toutes les journées',
      image: 'https://images.unsplash.com/photo-1591964447401-b6a88f3dafb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZmFzaGlvbiUyMHNob2VzJTIwZWxlZ2FudHxlbnwxfHx8fDE3NTgyMDc0MjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      itemCount: 32
    },
    {
      id: '3',
      name: 'Bijoux & Accessoires',
      description: 'Des bijoux précieux et accessoires raffinés pour sublimer votre style',
      image: 'https://images.unsplash.com/photo-1682628890978-1d825f195f86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwYWNjZXNzb3JpZXMlMjBoYW5kYmFnJTIwamV3ZWxyeXxlbnwxfHx8fDE3NTgyMDQ4MDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      itemCount: 67
    },
    {
      id: '4',
      name: 'Parfums de Luxe',
      description: 'Des parfums exquis pour une fragrance inoubliable et raffinée',
      image: 'https://images.unsplash.com/photo-1757313192889-6d25a0e30f6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmdW1lJTIwbHV4dXJ5JTIwZnJhZ3JhbmNlfGVufDF8fHx8MTc1ODIwNzQyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      itemCount: 28
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl mb-4">
            Nos Catégories Phares
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explorez et choisissez parmi nos vêtements et accessoires soigneusement sélectionnés pour sublimer votre style
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-500"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Item Count Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                  <span className="text-sm text-black">{category.itemCount} produit</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl mb-2 group-hover:text-yellow-600 transition-colors">
                  {category.name}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {category.description}
                </p>
                
                <Button 
                  variant="ghost" 
                  className="group/btn p-0 h-auto text-black hover:text-yellow-600 transition-colors"
                >
                  Voir la collection
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </Button>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <Button 
            size="lg"
            className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700 px-8 py-3 rounded-full"
          >
            Voir Toute la Collection
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
