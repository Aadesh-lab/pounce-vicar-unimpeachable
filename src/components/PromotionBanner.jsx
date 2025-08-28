import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Gift, Clock, Copy, Check, Sparkles } from 'lucide-react';

// Props: promotion (object) - Contains promotion details
const PromotionBanner = ({ promotion }) => {
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState('');

  // Calculate time left for promotion
  useEffect(() => {
    if (!promotion?.validUntil) return;

    const calculateTimeLeft = () => {
      const difference = +new Date(promotion.validUntil) - +new Date();
      
      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        
        setTimeLeft(`${days}d ${hours}h ${minutes}m`);
      } else {
        setTimeLeft('Expired');
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 60000); // Update every minute

    return () => clearInterval(timer);
  }, [promotion?.validUntil]);

  // Copy promo code to clipboard
  const copyPromoCode = async () => {
    if (!promotion?.code) return;
    
    try {
      await navigator.clipboard.writeText(promotion.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy promo code:', err);
    }
  };

  if (!promotion) {
    return (
      <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-xl p-8 text-white animate-pulse">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex-1 mb-6 md:mb-0">
            <div className="h-8 bg-white/30 rounded w-64 mb-4"></div>
            <div className="h-4 bg-white/20 rounded w-80 mb-2"></div>
            <div className="h-4 bg-white/20 rounded w-48"></div>
          </div>
          <div className="h-12 bg-white/30 rounded w-32"></div>
        </div>
      </div>
    );
  }

  const { title, description, discount, validUntil, code } = promotion;

  return (
    <div className="relative overflow-hidden bg-gradient-to-r from-green-500 via-green-600 to-green-700 rounded-xl shadow-2xl">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full animate-pulse"></div>
        <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-white/5 rounded-full animate-bounce"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/10 rounded-full animate-ping"></div>
      </div>

      <div className="relative p-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Content Section */}
          <div className="flex-1 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-yellow-300 animate-spin" />
              <span className="text-yellow-300 font-semibold text-sm uppercase tracking-wide">
                Limited Time Offer
              </span>
            </div>
            
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
              {title || 'Special Summer Offer'}
            </h3>
            
            <p className="text-lg text-green-100 mb-6 leading-relaxed">
              {description || 'Save big on your zoo adventure with our exclusive promotion!'}
            </p>
            
            {/* Promo Code */}
            {code && (
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-6">
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                  <Gift className="w-5 h-5 text-yellow-300" />
                  <span className="text-white font-mono text-lg font-bold">
                    {code}
                  </span>
                  <button
                    onClick={copyPromoCode}
                    className="ml-2 p-1 hover:bg-white/20 rounded transition-colors"
                    title="Copy promo code"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-green-300" />
                    ) : (
                      <Copy className="w-4 h-4 text-white" />
                    )}
                  </button>
                </div>
                
                {timeLeft && timeLeft !== 'Expired' && (
                  <div className="flex items-center gap-2 text-yellow-300">
                    <Clock className="w-4 h-4" />
                    <span className="font-semibold">{timeLeft} left</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Discount Badge & CTA */}
          <div className="flex flex-col items-center gap-6">
            {/* Discount Badge */}
            {discount && (
              <div className="relative">
                <div className="bg-yellow-400 text-green-800 rounded-full w-24 h-24 md:w-32 md:h-32 flex items-center justify-center transform rotate-12 shadow-lg">
                  <div className="text-center">
                    <div className="text-xl md:text-2xl font-black">{discount}</div>
                    <div className="text-xs md:text-sm font-bold">OFF</div>
                  </div>
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center animate-bounce">
                  <span className="text-white text-xs font-bold">!</span>
                </div>
              </div>
            )}
            
            {/* CTA Button */}
            <Link
              to="/tickets"
              className="bg-white text-green-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center gap-2"
            >
              <Gift className="w-5 h-5" />
              Book Now & Save
            </Link>
          </div>
        </div>
        
        {/* Expiration Notice */}
        {validUntil && (
          <div className="mt-6 pt-6 border-t border-white/20 text-center">
            <p className="text-green-100 text-sm">
              Offer valid until{' '}
              <span className="font-semibold text-white">
                {new Date(validUntil).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </span>
              {' '}• Terms and conditions apply
            </p>
          </div>
        )}
      </div>
      
      {/* Success message for copied code */}
      {copied && (
        <div className="absolute top-4 right-4 bg-green-800 text-white px-3 py-1 rounded-full text-sm font-medium animate-fade-in">
          Code copied!
        </div>
      )}
    </div>
  );
};

export default PromotionBanner;