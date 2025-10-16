import React, { useState } from "react";
import { Header } from "./component/Header";
import { HeroSection } from "./component/HeroSection";
import { FeaturedCategories } from "./component/FeaturedCategories";
import { ProductGrid } from "./component/ProductGrid";
import { Footer } from "./component/Footer";
import { CartSidebar } from "./component/CartSidebar";

function App() {
  // État pour le panier
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Données de produits mockées (remplacez par vos vraies données)
  const products = [
    {
      id: 1,
      name: "Robe Élégante",
      category: "Robes",
      price: 25000,
      image:
        "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop",
      rating: 4.5,
      reviews: 24,
      isNew: true,
      colors: ["#000000", "#FF0000", "#0000FF"],
      sizes: ["S", "M", "L", "XL"],
    },
    {
      id: 2,
      name: "Sac à Main",
      category: "Sacs",
      price: 15000,
      image:
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=500&fit=crop",
      rating: 4.2,
      reviews: 18,
      isNew: false,
      colors: ["#8B4513", "#000000"],
      sizes: ["Unique"],
    },
    {
      id: 3,
      name: "Chemise Blanche",
      category: "Tops & Chemises",
      price: 12000,
      image:
        "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&h=500&fit=crop",
      rating: 4.0,
      reviews: 15,
      isNew: true,
      colors: ["#FFFFFF", "#0000FF"],
      sizes: ["S", "M", "L"],
    },
    {
      id: 4,
      name: "Pantalon Jeans",
      category: "Pantalons & Jeans",
      price: 18000,
      image:
        "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop",
      rating: 4.3,
      reviews: 32,
      isNew: false,
      colors: ["#1E90FF", "#000000"],
      sizes: ["S", "M", "L", "XL"],
    },
    {
      id: 5,
      name: "Veste en Cuir",
      category: "Vestes & Manteaux",
      price: 45000,
      image:
        "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop",
      rating: 4.7,
      reviews: 28,
      isNew: true,
      colors: ["#000000", "#8B4513"],
      sizes: ["S", "M", "L"],
    },
    {
      id: 6,
      name: "Chaussures Talons",
      category: "Chaussures",
      price: 30000,
      image:
        "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=500&fit=crop",
      rating: 4.4,
      reviews: 21,
      isNew: true,
      colors: ["#000000", "#FF0000", "#800080"],
      sizes: ["36", "37", "38", "39", "40"],
    },
    {
      id: 7,
      name: "Collier Doré",
      category: "Bijoux",
      price: 8000,
      image:
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=500&fit=crop",
      rating: 4.1,
      reviews: 12,
      isNew: false,
      colors: ["#FFD700", "#C0C0C0"],
      sizes: ["Unique"],
    },
    {
      id: 8,
      name: "Parfum Luxe",
      category: "Parfums",
      price: 35000,
      image:
        "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=500&fit=crop",
      rating: 4.6,
      reviews: 19,
      isNew: true,
      colors: ["#FFD700", "#800080"],
      sizes: ["50ml", "100ml"],
    },
  ];

  // Fonction pour ajouter au panier
  const handleAddToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  // Fonction pour mettre à jour la quantité
  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity === 0) {
      handleRemoveItem(productId);
    } else {
      setCartItems((prevItems) =>
        prevItems.map((item) =>
          item.id === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  // Fonction pour supprimer un article
  const handleRemoveItem = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
  };

  // Fonction pour ouvrir/fermer le panier
  const handleCartClick = () => {
    setIsCartOpen(true);
  };

  const handleCloseCart = () => {
    setIsCartOpen(false);
  };

  // Fonction pour la vue rapide (placeholder)
  const handleQuickView = (product) => {
    console.log("Vue rapide:", product);
    // Vous pouvez implémenter une modal de vue rapide ici
  };

  // Fonction pour le checkout (placeholder)
  const handleCheckout = () => {
    console.log("Checkout:", cartItems);
    // Vous pouvez ouvrir un formulaire de checkout ici
  };

  // Fonction pour l'admin (placeholder)
  const handleAdminClick = () => {
    console.log("Ouvrir l'admin");
    // Vous pouvez ouvrir le dashboard admin ici
  };

  return (
    <div className="App">
      <Header
        cartItemCount={cartItems.reduce(
          (total, item) => total + item.quantity,
          0
        )}
        onCartClick={handleCartClick}
        onAdminClick={handleAdminClick}
      />
      <HeroSection />
      <FeaturedCategories />
      <ProductGrid
        products={products}
        onAddToCart={handleAddToCart}
        onQuickView={handleQuickView}
      />
      <Footer />
      <CartSidebar
        isOpen={isCartOpen}
        onClose={handleCloseCart}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />
    </div>
  );
}

export default App;
