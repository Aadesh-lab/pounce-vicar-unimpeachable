import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

// Props: data (object) - Contains hero section content
const Hero = ({ data }) => {
  if (!data) {
    return (
      <div className="relative h-96 bg-gray-300 animate-pulse">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="h-8 bg-gray-400 rounded w-64 mb-4 mx-auto"></div>
            <div className="h-6 bg-gray-400 rounded w-48 mb-2 mx-auto"></div>
            <div className="h-4 bg-gray-400 rounded w-80 mx-auto"></div>
          </div>
        </div>
      </div>
    );
  }

  const { title, subtitle, description, backgroundImage, ctaText } = data;

  return (
    <div className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${backgroundImage || 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=1200&h=600&fit=crop'})`
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center justify-center text-center text-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Subtitle */}
          <p className="text-lg md:text-xl font-medium text-green-300 mb-4 animate-fade-in-up">
            {subtitle || 'Experience the Wonder of Nature'}
          </p>
          
          {/* Main Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight animate-fade-in-up animation-delay-200">
            {title || 'Welcome to WildLife Zoo Park'}
          </h1>
          
          {/* Description */}
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed animate-fade-in-up animation-delay-400">
            {description || 'Discover amazing animals from around the world in our wildlife sanctuary.'}
          </p>
          
          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up animation-delay-600">
            <Link
              to="/tickets"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center gap-2"
            >
              {ctaText || 'Plan Your Visit'}
              <ArrowRight className="w-5 h-5" />
            </Link>
            
            <Link
              to="/attractions"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-800 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
            >
              View Attractions
            </Link>
          </div>
          
          {/* Stats */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8 animate-fade-in-up animation-delay-800">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">500+</div>
              <div className="text-sm md:text-base text-gray-300">Animal Species</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">50</div>
              <div className="text-sm md:text-base text-gray-300">Acres of Wildlife</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-green-400 mb-2">1M+</div>
              <div className="text-sm md:text-base text-gray-300">Annual Visitors</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default Hero;