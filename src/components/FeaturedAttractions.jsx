import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, DollarSign, MapPin, Star, ArrowRight } from 'lucide-react';

// Props: attractions (array) - List of featured attractions
const FeaturedAttractions = ({ attractions }) => {
  const [hoveredCard, setHoveredCard] = useState(null);

  if (!attractions || attractions.length === 0) {
    return (
      <section className="py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Featured Attractions</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our most popular experiences and create unforgettable memories.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <div key={item} className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
              <div className="h-48 bg-gray-300"></div>
              <div className="p-6">
                <div className="h-6 bg-gray-300 rounded mb-4"></div>
                <div className="h-4 bg-gray-300 rounded mb-2"></div>
                <div className="h-4 bg-gray-300 rounded w-3/4 mb-4"></div>
                <div className="flex justify-between items-center">
                  <div className="h-4 bg-gray-300 rounded w-20"></div>
                  <div className="h-4 bg-gray-300 rounded w-16"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Featured Attractions
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Discover our most popular experiences and create unforgettable memories with our amazing wildlife.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {attractions.map((attraction, index) => (
          <div
            key={attraction.id || index}
            className={`bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 transform hover:scale-105 hover:shadow-xl ${
              hoveredCard === attraction.id ? 'ring-2 ring-green-500' : ''
            }`}
            onMouseEnter={() => setHoveredCard(attraction.id)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Image */}
            <div className="relative h-48 overflow-hidden">
              <img
                src={attraction.image || 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400&h=250&fit=crop'}
                alt={attraction.name || 'Attraction'}
                className="w-full h-full object-cover transition-transform duration-300 transform hover:scale-110"
                loading="lazy"
              />
              <div className="absolute top-4 right-4 bg-white bg-opacity-90 backdrop-blur-sm rounded-full p-2">
                <Star className="w-5 h-5 text-yellow-500 fill-current" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {attraction.name || 'Attraction Name'}
              </h3>
              
              <p className="text-gray-600 mb-4 leading-relaxed">
                {attraction.description || 'Experience this amazing attraction with guided tours and educational activities.'}
              </p>

              {/* Details */}
              <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-500">
                {attraction.duration && (
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{attraction.duration}</span>
                  </div>
                )}
                
                {attraction.price && (
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />
                    <span>{attraction.price}</span>
                  </div>
                )}
                
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>Zone {attraction.zone || (index + 1)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Link
                  to={`/attractions/${attraction.id || index + 1}`}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white text-center py-2 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </Link>
                
                <Link
                  to="/tickets"
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg font-medium transition-colors duration-200"
                >
                  Book Now
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View All Button */}
      <div className="text-center">
        <Link
          to="/attractions"
          className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
        >
          View All Attractions
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </section>
  );
};

export default FeaturedAttractions;