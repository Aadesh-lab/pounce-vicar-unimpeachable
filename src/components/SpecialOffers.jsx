import React, { useState } from 'react';
import { Gift, Clock, Copy, Check, Tag, Calendar, ArrowRight } from 'lucide-react';

// Props: offers (array)
const SpecialOffers = ({ offers }) => {
  const [copiedCode, setCopiedCode] = useState('');
  const [expandedOffer, setExpandedOffer] = useState(null);

  const copyPromoCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(''), 2000);
    } catch (err) {
      console.error('Failed to copy promo code:', err);
    }
  };

  const toggleExpanded = (offerId) => {
    setExpandedOffer(expandedOffer === offerId ? null : offerId);
  };

  const isExpired = (validUntil) => {
    return new Date(validUntil) < new Date();
  };

  const getDaysRemaining = (validUntil) => {
    const today = new Date();
    const expiry = new Date(validUntil);
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  const getOfferColor = (index) => {
    const colors = [
      'from-orange-500 to-red-500',
      'from-blue-500 to-purple-500',
      'from-green-500 to-teal-500',
      'from-purple-500 to-pink-500',
      'from-yellow-500 to-orange-500'
    ];
    return colors[index % colors.length];
  };

  if (!offers || offers.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl text-gray-400 mb-4">🎁</div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">No special offers available</h3>
        <p className="text-gray-600">Check back later for amazing deals and discounts!</p>
      </div>
    );
  }

  return (
    <div className="">
      {/* Section Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Special Offers & Promotions
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Don't miss out on these limited-time deals to make your zoo visit even more affordable and memorable.
        </p>
      </div>

      {/* Offers Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
        {offers.map((offer, index) => {
          const expired = isExpired(offer.validUntil);
          const daysRemaining = getDaysRemaining(offer.validUntil);
          const isExpanded = expandedOffer === offer.id;
          
          return (
            <div
              key={offer.id}
              className={`relative overflow-hidden bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 ${
                expired ? 'opacity-60' : ''
              }`}
            >
              {/* Background Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={offer.image || 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=400&h=200&fit=crop'}
                  alt={offer.title}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-gradient-to-r ${getOfferColor(index)} bg-opacity-80`}></div>
                
                {/* Discount Badge */}
                <div className="absolute top-4 right-4">
                  <div className="bg-white text-gray-800 px-3 py-2 rounded-full font-bold text-lg shadow-lg">
                    {offer.discount}
                  </div>
                </div>
                
                {/* Expired Overlay */}
                {expired && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <div className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold">
                      EXPIRED
                    </div>
                  </div>
                )}
                
                {/* Urgency Badge */}
                {!expired && daysRemaining <= 7 && daysRemaining > 0 && (
                  <div className="absolute top-4 left-4">
                    <div className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold animate-pulse">
                      {daysRemaining} {daysRemaining === 1 ? 'Day' : 'Days'} Left!
                    </div>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{offer.title}</h3>
                  <p className="text-gray-600">{offer.description}</p>
                </div>

                {/* Promo Code */}
                <div className="mb-4">
                  <div className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4 text-green-600" />
                      <span className="font-mono font-bold text-gray-800">{offer.code}</span>
                    </div>
                    <button
                      onClick={() => copyPromoCode(offer.code)}
                      className="flex items-center gap-1 text-green-600 hover:text-green-700 font-medium transition-colors"
                      disabled={expired}
                    >
                      {copiedCode === offer.code ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span className="text-sm">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span className="text-sm">Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Validity */}
                <div className="flex items-center justify-between mb-4 text-sm">
                  <div className="flex items-center gap-1 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>
                      Valid until {new Date(offer.validUntil).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                  {!expired && (
                    <div className={`flex items-center gap-1 ${
                      daysRemaining <= 3 ? 'text-red-600' : daysRemaining <= 7 ? 'text-orange-600' : 'text-green-600'
                    }`}>
                      <Clock className="w-4 h-4" />
                      <span>{daysRemaining} days left</span>
                    </div>
                  )}
                </div>

                {/* Terms Toggle */}
                <button
                  onClick={() => toggleExpanded(offer.id)}
                  className="text-sm text-gray-600 hover:text-gray-800 transition-colors mb-4"
                >
                  {isExpanded ? 'Hide' : 'View'} terms and conditions
                  <ArrowRight className={`inline w-4 h-4 ml-1 transition-transform ${
                    isExpanded ? 'rotate-90' : ''
                  }`} />
                </button>

                {/* Expanded Terms */}
                {isExpanded && (
                  <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">
                      {offer.terms || 'Standard terms and conditions apply. Cannot be combined with other offers.'}
                    </p>
                  </div>
                )}

                {/* Action Button */}
                <button
                  disabled={expired}
                  className={`w-full py-3 px-4 rounded-lg font-semibold transition-all ${
                    expired
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white transform hover:scale-105'
                  }`}
                >
                  {expired ? 'Offer Expired' : 'Use This Offer'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Newsletter Signup for More Offers */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-xl p-8 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <Gift className="w-12 h-12 mx-auto mb-4 text-green-200" />
          <h3 className="text-2xl font-bold mb-4">
            Never Miss a Deal!
          </h3>
          <p className="text-green-100 mb-6">
            Subscribe to our newsletter and be the first to know about exclusive offers, seasonal promotions, and special events.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-green-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold transition-colors">
              Subscribe
            </button>
          </div>
          <p className="text-sm text-green-200 mt-4">
            Join 10,000+ subscribers • Unsubscribe anytime
          </p>
        </div>
      </div>
    </div>
  );
};

export default SpecialOffers;