import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative h-[70vh] min-h-[500px] bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-50">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/5 to-transparent"></div>
        <div className="absolute top-10 left-10 w-2 h-2 bg-yellow-400 rounded-full opacity-30"></div>
        <div className="absolute top-32 right-32 w-1 h-1 bg-yellow-400 rounded-full opacity-40"></div>
        <div className="absolute bottom-40 left-32 w-1.5 h-1.5 bg-yellow-400 rounded-full opacity-20"></div>
      </div>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-black/70"></div>
      
      {/* Content */}
      <div className="relative h-full flex items-center justify-center">
        <div className="max-w-4xl mx-auto px-4 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-yellow-400/20 border border-yellow-400 rounded-full px-4 py-2 mb-6">
            <Sparkles className="h-4 w-4 text-yellow-400" />
            <span className="text-yellow-400 text-sm">Nouvelle Collection Automne/Hiver</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl text-white mb-6">
            <span className="block">L'Élégance</span>
            <span className="block bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              À La Française
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Découvrez notre collection exclusive de vêtements et accessoires qui révèlent votre style unique
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg"
              className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700 px-8 py-3 rounded-full group"
            >
              Découvrir la Collection
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="border-white text-white hover:bg-white hover:text-black px-8 py-3 rounded-full"
            >
              Nos Nouveautés
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-8 border-t border-gray-700">
            <div className="text-center">
              <div className="text-2xl md:text-3xl text-yellow-400 mb-1">500+</div>
              <div className="text-gray-300 text-sm">Produits</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl text-yellow-400 mb-1">10K+</div>
              <div className="text-gray-300 text-sm">Clientes Satisfaites</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl text-yellow-400 mb-1">24h</div>
              <div className="text-gray-300 text-sm">Livraison Express</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl text-yellow-400 mb-1">365j</div>
              <div className="text-gray-300 text-sm">Support Client</div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
      <div className="absolute top-40 right-20 w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
      <div className="absolute bottom-32 left-20 w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
    </section>
  );
}
