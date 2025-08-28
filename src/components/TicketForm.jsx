import React, { useState, useEffect } from 'react';
import { 
  X, 
  Calendar, 
  Clock, 
  Users, 
  CreditCard, 
  Gift, 
  AlertCircle,
  Check,
  Plus,
  Minus,
  Tag
} from 'lucide-react';

// Props: selectedPackage (object), onClose (function), offers (array)
const TicketForm = ({ selectedPackage, onClose, offers }) => {
  const [formData, setFormData] = useState({
    visitDate: '',
    visitTime: '09:00',
    adults: 1,
    children: 0,
    seniors: 0,
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    promoCode: '',
    specialRequests: '',
    agreeTerms: false
  });
  
  const [formErrors, setFormErrors] = useState({});
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [orderSummary, setOrderSummary] = useState(null);

  useEffect(() => {
    if (selectedPackage) {
      // Pre-populate quantity based on package type
      if (selectedPackage.type.toLowerCase().includes('family')) {
        setFormData(prev => ({
          ...prev,
          adults: 2,
          children: 2
        }));
      }
    }
  }, [selectedPackage]);

  useEffect(() => {
    calculateTotal();
  }, [formData.adults, formData.children, formData.seniors, appliedPromo]);

  const calculateTotal = () => {
    let subtotal = 0;
    
    if (selectedPackage.type.toLowerCase().includes('family')) {
      subtotal = selectedPackage.price;
    } else {
      subtotal = selectedPackage.price * (formData.adults + formData.children + formData.seniors);
    }
    
    let discount = 0;
    if (appliedPromo) {
      const discountPercent = parseInt(appliedPromo.discount.replace('%', '').replace('OFF', '').trim());
      discount = (subtotal * discountPercent) / 100;
    }
    
    const tax = (subtotal - discount) * 0.08; // 8% tax
    const total = subtotal - discount + tax;
    
    setOrderSummary({
      subtotal,
      discount,
      tax,
      total: Math.max(0, total)
    });
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleQuantityChange = (type, operation) => {
    setFormData(prev => {
      const currentValue = prev[type];
      const newValue = operation === 'plus' 
        ? Math.min(currentValue + 1, 10)
        : Math.max(currentValue - 1, 0);
      
      return {
        ...prev,
        [type]: newValue
      };
    });
  };

  const applyPromoCode = () => {
    const promo = offers?.find(offer => 
      offer.code.toLowerCase() === formData.promoCode.toLowerCase() &&
      new Date(offer.validUntil) >= new Date()
    );
    
    if (promo) {
      setAppliedPromo(promo);
      setFormErrors(prev => ({ ...prev, promoCode: '' }));
    } else {
      setFormErrors(prev => ({
        ...prev,
        promoCode: 'Invalid or expired promo code'
      }));
      setAppliedPromo(null);
    }
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
    setFormData(prev => ({ ...prev, promoCode: '' }));
  };

  const validateForm = () => {
    const errors = {};
    
    if (!formData.visitDate) {
      errors.visitDate = 'Please select a visit date';
    } else if (new Date(formData.visitDate) < new Date()) {
      errors.visitDate = 'Visit date cannot be in the past';
    }
    
    if (formData.adults + formData.children + formData.seniors === 0) {
      errors.quantity = 'Please select at least one ticket';
    }
    
    if (!formData.firstName.trim()) {
      errors.firstName = 'First name is required';
    }
    
    if (!formData.lastName.trim()) {
      errors.lastName = 'Last name is required';
    }
    
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    }
    
    if (!formData.agreeTerms) {
      errors.agreeTerms = 'Please accept the terms and conditions';
    }
    
    return errors;
  };

  const handleNextStep = () => {
    const errors = validateForm();
    if (Object.keys(errors).length === 0) {
      setStep(2);
    } else {
      setFormErrors(errors);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // TODO: Uncomment when backend is ready
      // const response = await axios.post('/api/tickets/purchase', {
      //   package: selectedPackage,
      //   formData,
      //   orderSummary,
      //   appliedPromo
      // });
      // 
      // if (response.data.success) {
      //   // Redirect to success page or show confirmation
      //   window.location.href = '/tickets/confirmation';
      // }
      
      // Mock successful purchase
      setTimeout(() => {
        alert('Ticket purchase successful! Check your email for confirmation.');
        setLoading(false);
        onClose();
      }, 2000);
    } catch (error) {
      console.error('Error purchasing tickets:', error);
      alert('There was an error processing your purchase. Please try again.');
      setLoading(false);
    }
  };

  if (!selectedPackage) return null;

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30', '17:00'
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {step === 1 ? 'Book Your Tickets' : 'Payment & Confirmation'}
            </h2>
            <p className="text-gray-600">
              {selectedPackage.type} - {selectedPackage.description}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Progress Indicator */}
        <div className="px-6 py-4">
          <div className="flex items-center justify-center">
            <div className={`flex items-center ${
              step >= 1 ? 'text-green-600' : 'text-gray-400'
            }`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                step >= 1 ? 'border-green-600 bg-green-600 text-white' : 'border-gray-300'
              }`}>
                {step > 1 ? <Check className="w-5 h-5" /> : '1'}
              </div>
              <span className="ml-2 font-medium">Booking Details</span>
            </div>
            <div className={`w-20 h-0.5 mx-4 ${
              step >= 2 ? 'bg-green-600' : 'bg-gray-300'
            }`}></div>
            <div className={`flex items-center ${
              step >= 2 ? 'text-green-600' : 'text-gray-400'
            }`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                step >= 2 ? 'border-green-600 bg-green-600 text-white' : 'border-gray-300'
              }`}>
                2
              </div>
              <span className="ml-2 font-medium">Payment</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Step 1: Booking Details */}
          {step === 1 && (
            <div className="px-6 pb-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-6">
                  {/* Visit Date & Time */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-green-600" />
                      Select Visit Date & Time
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Visit Date
                        </label>
                        <input
                          type="date"
                          name="visitDate"
                          value={formData.visitDate}
                          onChange={handleInputChange}
                          min={getTomorrowDate()}
                          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                            formErrors.visitDate ? 'border-red-500' : 'border-gray-300'
                          }`}
                        />
                        {formErrors.visitDate && (
                          <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" />
                            {formErrors.visitDate}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Preferred Time
                        </label>
                        <select
                          name="visitTime"
                          value={formData.visitTime}
                          onChange={handleInputChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                        >
                          {timeSlots.map(time => (
                            <option key={time} value={time}>{time}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Ticket Quantity */}
                  {!selectedPackage.type.toLowerCase().includes('family') && (
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <Users className="w-5 h-5 text-green-600" />
                        Select Quantity
                      </h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <div className="font-medium text-gray-800">Adults (13+)</div>
                            <div className="text-sm text-gray-600">${selectedPackage.price} each</div>
                          </div>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => handleQuantityChange('adults', 'minus')}
                              className="w-8 h-8 bg-white border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-8 text-center font-medium">{formData.adults}</span>
                            <button
                              type="button"
                              onClick={() => handleQuantityChange('adults', 'plus')}
                              className="w-8 h-8 bg-white border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <div className="font-medium text-gray-800">Children (3-12)</div>
                            <div className="text-sm text-gray-600">$18 each</div>
                          </div>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => handleQuantityChange('children', 'minus')}
                              className="w-8 h-8 bg-white border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-8 text-center font-medium">{formData.children}</span>
                            <button
                              type="button"
                              onClick={() => handleQuantityChange('children', 'plus')}
                              className="w-8 h-8 bg-white border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <div className="font-medium text-gray-800">Seniors (65+)</div>
                            <div className="text-sm text-gray-600">$24 each</div>
                          </div>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => handleQuantityChange('seniors', 'minus')}
                              className="w-8 h-8 bg-white border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-8 text-center font-medium">{formData.seniors}</span>
                            <button
                              type="button"
                              onClick={() => handleQuantityChange('seniors', 'plus')}
                              className="w-8 h-8 bg-white border border-gray-300 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                      {formErrors.quantity && (
                        <p className="text-red-500 text-sm flex items-center gap-1">
                          <AlertCircle className="w-4 h-4" />
                          {formErrors.quantity}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Contact Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">
                      Contact Information
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          First Name *
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                            formErrors.firstName ? 'border-red-500' : 'border-gray-300'
                          }`}
                        />
                        {formErrors.firstName && (
                          <p className="text-red-500 text-sm mt-1">{formErrors.firstName}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                            formErrors.lastName ? 'border-red-500' : 'border-gray-300'
                          }`}
                        />
                        {formErrors.lastName && (
                          <p className="text-red-500 text-sm mt-1">{formErrors.lastName}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                            formErrors.email ? 'border-red-500' : 'border-gray-300'
                          }`}
                        />
                        {formErrors.email && (
                          <p className="text-red-500 text-sm mt-1">{formErrors.email}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                            formErrors.phone ? 'border-red-500' : 'border-gray-300'
                          }`}
                        />
                        {formErrors.phone && (
                          <p className="text-red-500 text-sm mt-1">{formErrors.phone}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Special Requests (Optional)
                    </label>
                    <textarea
                      name="specialRequests"
                      value={formData.specialRequests}
                      onChange={handleInputChange}
                      rows={3}
                      placeholder="Any special accommodations or requests..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    />
                  </div>

                  {/* Terms and Conditions */}
                  <div>
                    <label className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        name="agreeTerms"
                        checked={formData.agreeTerms}
                        onChange={handleInputChange}
                        className="mt-1 w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-2 focus:ring-green-500"
                      />
                      <span className="text-sm text-gray-700">
                        I agree to the{' '}
                        <a href="/terms" className="text-green-600 hover:text-green-700">terms and conditions</a>
                        {' '}and{' '}
                        <a href="/privacy" className="text-green-600 hover:text-green-700">privacy policy</a>
                      </span>
                    </label>
                    {formErrors.agreeTerms && (
                      <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                        <AlertCircle className="w-4 h-4" />
                        {formErrors.agreeTerms}
                      </p>
                    )}
                  </div>
                </div>

                {/* Right Column - Order Summary */}
                <div>
                  <div className="sticky top-24">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <h3 className="text-lg font-semibold text-gray-800 mb-4">
                        Order Summary
                      </h3>
                      
                      {/* Package Details */}
                      <div className="mb-4 p-4 bg-white rounded-lg">
                        <h4 className="font-medium text-gray-800">{selectedPackage.type}</h4>
                        <p className="text-sm text-gray-600 mb-2">{selectedPackage.description}</p>
                        
                        {!selectedPackage.type.toLowerCase().includes('family') ? (
                          <div className="text-sm text-gray-600">
                            <div>Adults: {formData.adults} × $28 = ${formData.adults * 28}</div>
                            <div>Children: {formData.children} × $18 = ${formData.children * 18}</div>
                            <div>Seniors: {formData.seniors} × $24 = ${formData.seniors * 24}</div>
                          </div>
                        ) : (
                          <div className="text-sm text-gray-600">
                            Family Package (2 Adults + 2 Children)
                          </div>
                        )}
                      </div>
                      
                      {/* Promo Code */}
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Promo Code
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            name="promoCode"
                            value={formData.promoCode}
                            onChange={handleInputChange}
                            placeholder="Enter promo code"
                            className={`flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 ${
                              formErrors.promoCode ? 'border-red-500' : 'border-gray-300'
                            }`}
                          />
                          <button
                            type="button"
                            onClick={applyPromoCode}
                            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                          >
                            Apply
                          </button>
                        </div>
                        {formErrors.promoCode && (
                          <p className="text-red-500 text-sm mt-1">{formErrors.promoCode}</p>
                        )}
                        {appliedPromo && (
                          <div className="mt-2 p-2 bg-green-50 rounded flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Tag className="w-4 h-4 text-green-600" />
                              <span className="text-sm text-green-700 font-medium">
                                {appliedPromo.code} Applied!
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={removePromoCode}
                              className="text-green-600 hover:text-green-700"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>
                      
                      {/* Order Total */}
                      {orderSummary && (
                        <div className="space-y-2 pt-4 border-t border-gray-200">
                          <div className="flex justify-between text-sm">
                            <span>Subtotal:</span>
                            <span>${orderSummary.subtotal.toFixed(2)}</span>
                          </div>
                          {orderSummary.discount > 0 && (
                            <div className="flex justify-between text-sm text-green-600">
                              <span>Discount:</span>
                              <span>-${orderSummary.discount.toFixed(2)}</span>
                            </div>
                          )}
                          <div className="flex justify-between text-sm">
                            <span>Tax (8%):</span>
                            <span>${orderSummary.tax.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-200">
                            <span>Total:</span>
                            <span>${orderSummary.total.toFixed(2)}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Payment */}
          {step === 2 && (
            <div className="px-6 pb-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Payment Form */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-green-600" />
                      Payment Information
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Card Number *
                        </label>
                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Expiry Date *
                          </label>
                          <input
                            type="text"
                            placeholder="MM/YY"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            CVV *
                          </label>
                          <input
                            type="text"
                            placeholder="123"
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Cardholder Name *
                        </label>
                        <input
                          type="text"
                          placeholder="John Doe"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-600 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-green-800 mb-1">Secure Payment</h4>
                        <p className="text-sm text-green-700">
                          Your payment information is encrypted and secure. We accept all major credit cards.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Order Review */}
                <div>
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">
                      Order Review
                    </h3>
                    
                    <div className="space-y-4 text-sm">
                      <div>
                        <div className="font-medium text-gray-800 mb-2">Visit Details</div>
                        <div className="text-gray-600">
                          <div>Date: {new Date(formData.visitDate).toLocaleDateString()}</div>
                          <div>Time: {formData.visitTime}</div>
                          <div>Package: {selectedPackage.type}</div>
                        </div>
                      </div>
                      
                      <div>
                        <div className="font-medium text-gray-800 mb-2">Contact</div>
                        <div className="text-gray-600">
                          <div>{formData.firstName} {formData.lastName}</div>
                          <div>{formData.email}</div>
                          <div>{formData.phone}</div>
                        </div>
                      </div>
                      
                      {orderSummary && (
                        <div className="pt-4 border-t border-gray-200">
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span>Subtotal:</span>
                              <span>${orderSummary.subtotal.toFixed(2)}</span>
                            </div>
                            {orderSummary.discount > 0 && (
                              <div className="flex justify-between text-green-600">
                                <span>Discount:</span>
                                <span>-${orderSummary.discount.toFixed(2)}</span>
                              </div>
                            )}
                            <div className="flex justify-between">
                              <span>Tax:</span>
                              <span>${orderSummary.tax.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-200">
                              <span>Total:</span>
                              <span>${orderSummary.total.toFixed(2)}</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Footer Actions */}
          <div className="sticky bottom-0 bg-white border-t border-gray-200 px-6 py-4 flex items-center justify-between">
            <div className="text-sm text-gray-500">
              {step === 1 ? 'Step 1 of 2' : 'Step 2 of 2'}
            </div>
            
            <div className="flex gap-4">
              {step === 2 && (
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  Back
                </button>
              )}
              
              {step === 1 ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-2 rounded-lg font-medium transition-colors"
                >
                  Continue to Payment
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing...
                    </>
                  ) : (
                    <>
                      Complete Purchase
                      {orderSummary && (
                        <span>(${orderSummary.total.toFixed(2)})</span>
                      )}
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TicketForm;