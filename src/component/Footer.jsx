import React from "react";
import { Instagram, Twitter, Phone, Mail, MapPin, Heart } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Separator } from "./ui/separator";

// Utilisation d'une URL d'image temporaire
const exampleLogo = "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=150&h=60&fit=crop&auto=format";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white">
      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-2xl md:text-3xl mb-4">
            Restez à la Mode avec LilyFee
          </h3>
          <p className="text-lg mb-6 opacity-90">
            Recevez nos dernières collections et offres exclusives
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Votre adresse email"
              className="flex-1 bg-white text-black border-none"
            />
            <Button
              size="lg"
              className="bg-black text-white hover:bg-gray-800 whitespace-nowrap"
            >
              S'abonner
            </Button>
          </div>
          <p className="text-sm mt-4 opacity-75">
            En vous inscrivant, vous acceptez nos conditions d'utilisation et
            notre politique de confidentialité.
          </p>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-1">
              <img
                src={exampleLogo}
                alt="LilyFee"
                className="h-16 w-auto mb-6"
              />
              <p className="text-gray-300 leading-relaxed mb-6">
                LilyFee vous propose une sélection exclusive de vêtements et
                accessoires pour exprimer votre style unique avec élégance et
                sophistication.
              </p>

              {/* Social Links */}
              <div className="flex gap-4">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-300 hover:text-yellow-400 p-2"
                >
                  <Instagram className="h-5 w-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-gray-300 hover:text-yellow-400 p-2"
                >
                  <Twitter className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Shop Links */}
            <div>
              <h4 className="text-lg mb-6 text-yellow-400">Boutique</h4>
              <ul className="space-y-3">
                {[
                  "Robes",
                  "Tops & Chemises",
                  "Pantalons & Jeans",
                  "Vestes & Manteaux",
                  "Accessoires",
                  "Chaussures",
                  "Bijoux",
                  "Sacs",
                ].map((item) => (
                  <li key={item}>
                    <Button
                      variant="ghost"
                      className="text-gray-300 hover:text-yellow-400 p-0 h-auto justify-start"
                    >
                      {item}
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h4 className="text-lg mb-6 text-yellow-400">Service Client</h4>
              <ul className="space-y-3">
                {[
                  "Mon Compte",
                  "Suivi de Commande",
                  "Retours & Échanges",
                  "Guide des Tailles",
                  "Livraison",
                  "FAQ",
                  "Contact",
                  "Avis Clients",
                ].map((item) => (
                  <li key={item}>
                    <Button
                      variant="ghost"
                      className="text-gray-300 hover:text-yellow-400 p-0 h-auto justify-start"
                    >
                      {item}
                    </Button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg mb-6 text-yellow-400">Contact</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-gray-300">772563612</p>
                    <p className="text-sm text-gray-500">Lun-Ven 9h-18h</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-gray-300">Lilyfee013@gmail.com</p>
                    <p className="text-sm text-gray-500">Réponse sous 24h</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-gray-300">Sacré cœur 3</p>
                    <p className="text-sm text-gray-500">Dakar, Sénégal</p>
                  </div>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="mt-6">
                <h5 className="text-sm text-gray-400 mb-3">
                  Méthodes de paiement
                </h5>
                <div className="flex gap-2">
                  <div className="bg-gray-800 rounded px-2 py-1 text-xs">
                    VISA
                  </div>
                  <div className="bg-gray-800 rounded px-2 py-1 text-xs">
                    MC
                  </div>
                  <div className="bg-gray-800 rounded px-2 py-1 text-xs">
                    PayPal
                  </div>
                  <div className="bg-gray-800 rounded px-2 py-1 text-xs">
                    Mobile Money
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-gray-800" />

      {/* Bottom Footer */}
      <div className="py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-gray-400">
              <p>© {currentYear} LilyFee. Tous droits réservés.</p>
              <div className="flex gap-4">
                <Button
                  variant="ghost"
                  className="text-gray-400 hover:text-yellow-400 p-0 h-auto text-sm"
                >
                  Mentions Légales
                </Button>
                <Button
                  variant="ghost"
                  className="text-gray-400 hover:text-yellow-400 p-0 h-auto text-sm"
                >
                  Politique de Confidentialité
                </Button>
                <Button
                  variant="ghost"
                  className="text-gray-400 hover:text-yellow-400 p-0 h-auto text-sm"
                >
                  CGV
                </Button>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span>Fait avec</span>
              <Heart className="h-4 w-4 text-red-500 fill-current" />
              <span>au Sénégal</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}