import React, { useState } from 'react';
import { X, User, Phone, MapPin, CreditCard, Truck, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Separator } from './ui/separator';
import { motion, AnimatePresence } from 'framer-motion';

export function CheckoutForm({ isOpen, onClose, items, total, onOrderComplete }) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    district: '',
    region: 'Dakar',
    deliveryNotes: '',
    paymentMethod: 'orange-money'
  });

  const [errors, setErrors] = useState({});

  const senegalCities = [
    'Dakar', 'Thiès', 'Saint-Louis', 'Kaolack', 'Ziguinchor', 'Diourbel',
    'Tambacounda', 'Kolda', 'Matam', 'Kaffrine', 'Kédougou', 'Fatick',
    'Louga', 'Sédhiou', 'Pikine', 'Guédiawaye', 'Rufisque', 'Mbour'
  ];

  const paymentMethods = [
    { id: 'orange-money', name: 'Orange Money', icon: '📱' },
    { id: 'wave', name: 'Wave', icon: '💳' },
    { id: 'free-money', name: 'Free Money', icon: '📲' },
    { id: 'wizall', name: 'Wizall Money', icon: '💰' },
    { id: 'cash', name: 'Paiement à la livraison', icon: '💵' }
  ];

  const validateStep1 = () => {
    const newErrors = {};
    
    if (!formData.firstName.trim()) newErrors.firstName = 'Le prénom est requis';
    if (!formData.lastName.trim()) newErrors.lastName = 'Le nom est requis';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Le numéro de téléphone est requis';
    } else if (!/^(70|75|76|77|78)\d{7}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Format invalide (exemple: 77 123 45 67)';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    
    if (!formData.address.trim()) newErrors.address = 'L\'adresse est requise';
    if (!formData.city.trim()) newErrors.city = 'La ville est requise';
    if (!formData.district.trim()) newErrors.district = 'Le quartier est requis';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const formatPhoneNumber = (value) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length <= 2) return cleaned;
    if (cleaned.length <= 5) return `${cleaned.slice(0, 2)} ${cleaned.slice(2)}`;
    if (cleaned.length <= 7) return `${cleaned.slice(0, 2)} ${cleaned.slice(2, 5)} ${cleaned.slice(5)}`;
    return `${cleaned.slice(0, 2)} ${cleaned.slice(2, 5)} ${cleaned.slice(5, 7)} ${cleaned.slice(7, 9)}`;
  };

  const handlePhoneChange = (value) => {
    const formatted = formatPhoneNumber(value);
    handleInputChange('phone', formatted);
  };

  const handleNextStep = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const handleSubmitOrder = async () => {
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const orderData = {
        customerInfo: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          phone: formData.phone,
          email: formData.email || undefined
        },
        deliveryInfo: {
          address: formData.address,
          city: formData.city,
          district: formData.district,
          region: formData.region,
          deliveryNotes: formData.deliveryNotes || undefined
        },
        paymentMethod: formData.paymentMethod,
        orderItems: items,
        total
      };
      
      onOrderComplete(orderData);
      setStep(4);
    } catch (error) {
      console.error('Erreur lors de la commande:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep1 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-4"
    >
      <div className="flex items-center gap-2 mb-6">
        <User className="h-5 w-5 text-yellow-600" />
        <h3 className="text-lg">Informations personnelles</h3>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="firstName">Prénom *</Label>
          <Input
            id="firstName"
            value={formData.firstName}
            onChange={(e) => handleInputChange('firstName', e.target.value)}
            className={errors.firstName ? 'border-red-500' : ''}
            placeholder="Votre prénom"
          />
          {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
        </div>

        <div>
          <Label htmlFor="lastName">Nom *</Label>
          <Input
            id="lastName"
            value={formData.lastName}
            onChange={(e) => handleInputChange('lastName', e.target.value)}
            className={errors.lastName ? 'border-red-500' : ''}
            placeholder="Votre nom"
          />
          {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
        </div>
      </div>

      <div>
        <Label htmlFor="phone">Numéro de téléphone *</Label>
        <Input
          id="phone"
          value={formData.phone}
          onChange={(e) => handlePhoneChange(e.target.value)}
          className={errors.phone ? 'border-red-500' : ''}
          placeholder="77 123 45 67"
          maxLength={12}
        />
        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
      </div>

      <div>
        <Label htmlFor="email">Email (optionnel)</Label>
        <Input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => handleInputChange('email', e.target.value)}
          placeholder="votre@email.com"
        />
      </div>
    </motion.div>
  );

  const renderStep2 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-4"
    >
      <div className="flex items-center gap-2 mb-6">
        <MapPin className="h-5 w-5 text-yellow-600" />
        <h3 className="text-lg">Adresse de livraison</h3>
      </div>

      <div>
        <Label htmlFor="address">Adresse complète *</Label>
        <Textarea
          id="address"
          value={formData.address}
          onChange={(e) => handleInputChange('address', e.target.value)}
          className={errors.address ? 'border-red-500' : ''}
          placeholder="Numéro, rue, avenue..."
          rows={3}
        />
        {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="city">Ville *</Label>
          <Select value={formData.city} onValueChange={(value) => handleInputChange('city', value)}>
            <SelectTrigger className={errors.city ? 'border-red-500' : ''}>
              <SelectValue placeholder="Choisir une ville" />
            </SelectTrigger>
            <SelectContent>
              {senegalCities.map(city => (
                <SelectItem key={city} value={city}>{city}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
        </div>

        <div>
          <Label htmlFor="region">Région</Label>
          <Select value={formData.region} onValueChange={(value) => handleInputChange('region', value)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Dakar">Dakar</SelectItem>
              <SelectItem value="Thiès">Thiès</SelectItem>
              <SelectItem value="Saint-Louis">Saint-Louis</SelectItem>
              <SelectItem value="Diourbel">Diourbel</SelectItem>
              <SelectItem value="Kaolack">Kaolack</SelectItem>
              <SelectItem value="Tambacounda">Tambacounda</SelectItem>
              <SelectItem value="Ziguinchor">Ziguinchor</SelectItem>
              <SelectItem value="Kolda">Kolda</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="district">Quartier *</Label>
        <Input
          id="district"
          value={formData.district}
          onChange={(e) => handleInputChange('district', e.target.value)}
          className={errors.district ? 'border-red-500' : ''}
          placeholder="Exemple: Plateau, Médina, HLM..."
        />
        {errors.district && <p className="text-red-500 text-sm mt-1">{errors.district}</p>}
      </div>

      <div>
        <Label htmlFor="deliveryNotes">Indications livraison (optionnel)</Label>
        <Textarea
          id="deliveryNotes"
          value={formData.deliveryNotes}
          onChange={(e) => handleInputChange('deliveryNotes', e.target.value)}
          placeholder="Instructions supplémentaires, étage, code..."
          rows={2}
        />
      </div>
    </motion.div>
  );

  const renderStep3 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-2 mb-6">
        <CreditCard className="h-5 w-5 text-yellow-600" />
        <h3 className="text-lg">Méthode de paiement</h3>
      </div>

      <RadioGroup 
        value={formData.paymentMethod} 
        onValueChange={(value) => handleInputChange('paymentMethod', value)}
        className="space-y-3"
      >
        {paymentMethods.map(method => (
          <div key={method.id} className="flex items-center space-x-3 border rounded-lg p-4 hover:bg-gray-50 cursor-pointer">
            <RadioGroupItem value={method.id} id={method.id} />
            <Label htmlFor={method.id} className="flex items-center gap-3 cursor-pointer flex-1">
              <span className="text-2xl">{method.icon}</span>
              <span>{method.name}</span>
            </Label>
          </div>
        ))}
      </RadioGroup>

      <Separator />

      {/* Order Summary */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="mb-3">Récapitulatif de la commande</h4>
        <div className="space-y-2">
          {items.map(item => (
            <div key={item.id} className="flex justify-between text-sm">
              <span>{item.name} x{item.quantity}</span>
              <span>{(item.price * item.quantity).toLocaleString()} FCFA</span>
            </div>
          ))}
          <Separator />
          <div className="flex justify-between font-semibold">
            <span>Total</span>
            <span>{total.toLocaleString()} FCFA</span>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const renderStep4 = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-8"
    >
      <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
      <h3 className="text-xl mb-2">Commande confirmée !</h3>
      <p className="text-gray-600 mb-6">
        Votre commande a été enregistrée avec succès. Nous vous contacterons bientôt pour confirmer la livraison.
      </p>
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
        <p className="text-sm text-green-800">
          📱 Vous recevrez un SMS de confirmation au {formData.phone}
        </p>
      </div>
      <Button onClick={onClose} className="bg-green-600 hover:bg-green-700">
        Continuer mes achats
      </Button>
    </motion.div>
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <div className="bg-white rounded-xl w-full max-w-md max-h-[90vh] overflow-hidden shadow-2xl">
              {/* Header */}
              {step < 4 && (
                <div className="flex items-center justify-between p-6 border-b">
                  <div>
                    <h2 className="text-xl">Finaliser la commande</h2>
                    <p className="text-sm text-gray-600">Étape {step} sur 3</p>
                  </div>
                  <Button variant="ghost" size="sm" onClick={onClose}>
                    <X className="h-5 w-5" />
                  </Button>
                </div>
              )}

              {/* Progress Bar */}
              {step < 4 && (
                <div className="px-6 py-2">
                  <div className="flex space-x-2">
                    {[1, 2, 3].map(i => (
                      <div
                        key={i}
                        className={`flex-1 h-2 rounded-full ${
                          i <= step ? 'bg-yellow-400' : 'bg-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Content */}
              <div className="p-6 overflow-y-auto max-h-[60vh]">
                <AnimatePresence mode="wait">
                  {step === 1 && renderStep1()}
                  {step === 2 && renderStep2()}
                  {step === 3 && renderStep3()}
                  {step === 4 && renderStep4()}
                </AnimatePresence>
              </div>

              {/* Footer */}
              {step < 4 && (
                <div className="flex gap-3 p-6 border-t bg-gray-50">
                  {step > 1 && (
                    <Button
                      variant="outline"
                      onClick={() => setStep(step - 1)}
                      className="flex-1"
                    >
                      Retour
                    </Button>
                  )}
                  
                  {step < 3 ? (
                    <Button
                      onClick={handleNextStep}
                      className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white"
                    >
                      Continuer
                    </Button>
                  ) : (
                    <Button
                      onClick={handleSubmitOrder}
                      disabled={isSubmitting}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                          Confirmation...
                        </>
                      ) : (
                        <>
                          <Truck className="h-4 w-4 mr-2" />
                          Confirmer la commande
                        </>
                      )}
                    </Button>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
