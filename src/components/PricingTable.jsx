import React, { useState } from 'react';
import { Check, Star, Users, Crown, Gift } from 'lucide-react';

// Props: pricing (object), onSelectPackage (function)
const PricingTable = ({ pricing, onSelectPackage }) => {
  const [activeTab, setActiveTab] = useState('general');

  if (!pricing) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl text-gray-400 mb-4">🎫</div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">No pricing information available</h3>
        <p className="text-gray-600">Please check back later for ticket pricing.</p>
      </div>
    );
  }

  const handleSelectPackage = (ticketPackage) => {
    onSelectPackage && onSelectPackage(ticketPackage);
  };

  const getPackageIcon = (type) => {
    switch (type.toLowerCase()) {
      case 'family package':
        return <Users className="w-6 h-6" />;
      case 'vip experience':
        return <Crown className="w-6 h-6" />;
      case 'annual pass':
        return <Gift className="w-6 h-6" />;
      default:
        return <Star className="w-6 h-6" />;
    }
  };

  const formatPrice = (price) => {
    return price === 0 ? 'FREE' : `$${price}`;
  };

  const PricingCard = ({ ticket, isPremium = false }) => {
    const isPopular = ticket.popular;
    const hasDiscount = ticket.originalPrice && ticket.originalPrice > ticket.price;
    
    return (
      <div className={`relative bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 overflow-hidden ${
        isPopular ? 'ring-2 ring-green-500 shadow-green-100' : ''
      }`}>
        {/* Popular Badge */}
        {isPopular && (
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="bg-green-500 text-white px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1">
              <Star className="w-4 h-4 fill-current" />
              MOST POPULAR
            </div>
          </div>
        )}
        
        {/* Discount Badge */}
        {hasDiscount && (
          <div className="absolute top-4 right-4">
            <div className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
              SAVE ${ticket.originalPrice - ticket.price}
            </div>
          </div>
        )}

        <div className={`p-6 ${isPopular ? 'pt-8' : ''}`}>
          {/* Header */}
          <div className="text-center mb-6">
            <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-4 ${
              isPremium ? 'bg-purple-100 text-purple-600' : 'bg-green-100 text-green-600'
            }`}>
              {getPackageIcon(ticket.type)}
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-1">{ticket.type}</h3>
            <p className="text-gray-600 text-sm">{ticket.description}</p>
          </div>

          {/* Pricing */}
          <div className="text-center mb-6">
            <div className="flex items-center justify-center gap-2 mb-2">
              {hasDiscount && (
                <span className="text-lg text-gray-400 line-through">
                  ${ticket.originalPrice}
                </span>
              )}
              <span className={`text-3xl font-bold ${
                ticket.price === 0 ? 'text-green-600' : 'text-gray-800'
              }`}>
                {formatPrice(ticket.price)}
              </span>
            </div>
            <p className="text-gray-600 text-sm">
              {ticket.type.toLowerCase().includes('annual') ? 'per year' : 'per person'}
            </p>
          </div>

          {/* Features */}
          <div className="mb-6">
            <ul className="space-y-3">
              {ticket.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-5 h-5 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="w-3 h-3 text-green-600" />
                  </div>
                  <span className="text-gray-700 text-sm">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Button */}
          <button
            onClick={() => handleSelectPackage(ticket)}
            className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${
              isPopular
                ? 'bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl'
                : isPremium
                  ? 'bg-purple-600 hover:bg-purple-700 text-white'
                  : 'bg-gray-800 hover:bg-gray-900 text-white'
            }`}
          >
            {ticket.price === 0 ? 'Get Free Ticket' : 'Select Package'}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="">
      {/* Section Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Ticket Pricing
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Choose the perfect ticket option for your zoo adventure. All tickets include full access to our amazing wildlife exhibits.
        </p>
      </div>

      {/* Pricing Tabs */}
      <div className="flex justify-center mb-8">
        <div className="bg-gray-100 rounded-lg p-1 flex">
          <button
            onClick={() => setActiveTab('general')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'general'
                ? 'bg-white text-gray-800 shadow-md'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            General Admission
          </button>
          <button
            onClick={() => setActiveTab('premium')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'premium'
                ? 'bg-white text-gray-800 shadow-md'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Premium Packages
          </button>
        </div>
      </div>

      {/* General Admission */}
      {activeTab === 'general' && (
        <div className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pricing.general?.map((ticket) => (
              <PricingCard key={ticket.id} ticket={ticket} />
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-gray-600 mb-4">
              Perfect for families and individuals looking for a great zoo experience
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Check className="w-4 h-4 text-green-600" />
                All exhibits included
              </span>
              <span className="flex items-center gap-1">
                <Check className="w-4 h-4 text-green-600" />
                Educational programs
              </span>
              <span className="flex items-center gap-1">
                <Check className="w-4 h-4 text-green-600" />
                Animal shows
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Premium Packages */}
      {activeTab === 'premium' && (
        <div className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pricing.premium?.map((ticket) => (
              <PricingCard key={ticket.id} ticket={ticket} isPremium={true} />
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-gray-600 mb-4">
              Enhanced experiences with exclusive access and special perks
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Crown className="w-4 h-4 text-purple-600" />
                Premium experiences
              </span>
              <span className="flex items-center gap-1">
                <Crown className="w-4 h-4 text-purple-600" />
                Skip-the-line access
              </span>
              <span className="flex items-center gap-1">
                <Crown className="w-4 h-4 text-purple-600" />
                Exclusive content
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Group Rates Banner */}
      <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-8 text-center">
        <div className="max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Planning a Group Visit?
          </h3>
          <p className="text-gray-600 mb-6">
            Special rates available for groups of 15 or more. Perfect for schools, corporate events, and large families.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
              Request Group Quote
            </button>
            <button className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-6 py-3 rounded-lg font-semibold transition-colors">
              Download Group Info
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            Save up to 30% with group bookings • Educational programs included
          </p>
        </div>
      </div>
    </div>
  );
};

export default PricingTable;