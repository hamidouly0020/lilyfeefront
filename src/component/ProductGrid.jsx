import React, { useState } from 'react';
import { ProductCard } from './ProductCard';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Filter, Grid, List } from 'lucide-react';
import { Badge } from './ui/badge';

export function ProductGrid({ products = [], onAddToCart, onQuickView }) { // Ajout de = [] comme valeur par défaut
  const [sortBy, setSortBy] = useState('newest');
  const [filterCategory, setFilterCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  // Get unique categories - avec vérification
  const categories = ['all', ...Array.from(new Set((products || []).map(p => p.category)))];

  // Filter products - avec vérification
  let filteredProducts = products || [];
  
  if (filterCategory !== 'all') {
    filteredProducts = filteredProducts.filter(p => p.category === filterCategory);
  }

  if (priceRange !== 'all') {
    filteredProducts = filteredProducts.filter(p => {
      switch (priceRange) {
        case 'under-25': return p.price < 25000;
        case '25-50': return p.price >= 25000 && p.price <= 50000;
        case '50-100': return p.price >= 50000 && p.price <= 100000;
        case 'over-100': return p.price > 100000;
        default: return true;
      }
    });
  }

  // Sort products - avec vérification
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'name':
        return a.name.localeCompare(b.name);
      case 'newest':
      default:
        return a.isNew ? -1 : b.isNew ? 1 : 0;
    }
  });

  const activeFiltersCount = [
    filterCategory !== 'all',
    priceRange !== 'all'
  ].filter(Boolean).length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl lg:text-3xl mb-2">Notre Collection</h2>
          <p className="text-gray-600">
            {sortedProducts.length} produit{sortedProducts.length > 1 ? 's' : ''} trouvé{sortedProducts.length > 1 ? 's' : ''}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          {/* Filters Toggle */}
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="relative"
          >
            <Filter className="h-4 w-4 mr-2" />
            Filtres
            {activeFiltersCount > 0 && (
              <Badge className="ml-2 bg-yellow-400 text-black text-xs">
                {activeFiltersCount}
              </Badge>
            )}
          </Button>

          {/* View Mode */}
          <div className="flex border rounded-lg overflow-hidden">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
              className="rounded-none"
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
              className="rounded-none"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>

          {/* Sort */}
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Nouveautés</SelectItem>
              <SelectItem value="price-low">Prix croissant</SelectItem>
              <SelectItem value="price-high">Prix décroissant</SelectItem>
              <SelectItem value="rating">Meilleures notes</SelectItem>
              <SelectItem value="name">Nom A-Z</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-gray-50 rounded-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Category Filter */}
            <div>
              <label className="block text-sm mb-2">Catégorie</label>
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les catégories</SelectItem>
                  {categories.slice(1).map(category => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Price Filter */}
            <div>
              <label className="block text-sm mb-2">Prix</label>
              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les prix</SelectItem>
                  <SelectItem value="under-25">Moins de 25.000 FCFA</SelectItem>
                  <SelectItem value="25-50">25.000 - 50.000 FCFA</SelectItem>
                  <SelectItem value="50-100">50.000 - 100.000 FCFA</SelectItem>
                  <SelectItem value="over-100">Plus de 100.000 FCFA</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Clear Filters */}
            <div className="flex items-end">
              <Button
                variant="outline"
                onClick={() => {
                  setFilterCategory('all');
                  setPriceRange('all');
                }}
                className="w-full"
                disabled={activeFiltersCount === 0}
              >
                Réinitialiser
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Products Grid */}
      {sortedProducts.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-gray-400 mb-4">Aucun produit trouvé</div>
          <Button
            variant="outline"
            onClick={() => {
              setFilterCategory('all');
              setPriceRange('all');
            }}
          >
            Réinitialiser les filtres
          </Button>
        </div>
      ) : (
        <div className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1'
        }`}>
          {sortedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      )}

      {/* Load More Button */}
      {sortedProducts.length > 0 && (
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Charger plus de produits
          </Button>
        </div>
      )}
    </div>
  );
}