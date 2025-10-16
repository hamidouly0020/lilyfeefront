import React, { useState } from 'react';
import { Search, ShoppingBag, User, Menu, X, Heart, Settings } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';

// Utilisation d'une URL d'image temporaire
const exampleLogo = "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=150&h=60&fit=crop&auto=format";

export function Header({ cartItemCount, onCartClick, onAdminClick }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'Robes',
    'Tops & Chemises',
    'Pantalons & Jeans',
    'Vestes & Manteaux',
    'Accessoires',
    'Chaussures',
    'Bijoux',
    'Sacs'
  ];

  return (
    <header className="bg-black text-white relative z-50">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-4 py-2">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <p>✨ Livraison gratuite dès 30.000 FCFA d'achat</p>
          <div className="hidden md:flex items-center gap-4">
            <span>📞 772563612</span>
            <span>📧 Lilyfee013@gmail.com</span>
            <button
              onClick={onAdminClick}
              className="flex items-center gap-1 px-2 py-1 rounded bg-black/10 hover:bg-black/20 transition-colors"
              title="Accès Admin"
            >
              <Settings className="h-3 w-3" />
              <span className="hidden lg:inline">Admin</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img src={exampleLogo} alt="LilyFee" className="h-16 w-auto" />
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Rechercher des produits..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white text-black border-gray-300"
              />
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            {/* Wishlist */}
            <Button variant="ghost" size="sm" className="text-white hover:text-yellow-400">
              <Heart className="h-5 w-5" />
            </Button>

            {/* User Account */}
            <Button variant="ghost" size="sm" className="text-white hover:text-yellow-400">
              <User className="h-5 w-5" />
              <span className="hidden md:inline ml-2">Mon Compte</span>
            </Button>

            {/* Shopping Cart */}
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-white hover:text-yellow-400 relative"
              onClick={onCartClick}
            >
              <ShoppingBag className="h-5 w-5" />
              {cartItemCount > 0 && (
                <Badge className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs h-5 w-5 rounded-full flex items-center justify-center">
                  {cartItemCount}
                </Badge>
              )}
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden mt-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Rechercher des produits..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white text-black border-gray-300"
            />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center justify-center py-4">
            <div className="flex space-x-8">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant="ghost"
                  className="text-white hover:text-yellow-400 hover:bg-transparent"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4">
              <div className="flex flex-col space-y-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant="ghost"
                    className="text-white hover:text-yellow-400 hover:bg-transparent justify-start"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}