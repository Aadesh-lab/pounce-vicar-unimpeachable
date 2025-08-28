import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Clock, 
  MapPin, 
  Phone, 
  Mail, 
  Car, 
  Coffee, 
  ShoppingBag, 
  TreePine,
  Wheelchair,
  ChevronDown,
  ChevronUp,
  ExternalLink
} from 'lucide-react';

// Props: info (object) - Contains visitor information
const VisitorsInfo = ({ info }) => {
  const [expandedSection, setExpandedSection] = useState(null);

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  if (!info) {
    return (
      <section className="py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Plan Your Visit</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to know for an amazing day at the zoo.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-pulse">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="h-6 bg-gray-300 rounded mb-4"></div>
            <div className="space-y-3">
              {[1, 2, 3].map((item) => (
                <div key={item} className="h-4 bg-gray-300 rounded"></div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="h-6 bg-gray-300 rounded mb-4"></div>
            <div className="space-y-3">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="h-4 bg-gray-300 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const { hours, location, facilities } = info;

  const sections = [
    {
      id: 'hours',
      title: 'Hours & Admission',
      icon: Clock,
      content: (
        <div className="space-y-4">
          {hours && (
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Operating Hours</h4>
              <div className="space-y-2 text-gray-600">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span>Monday - Friday</span>
                  <span className="font-medium">{hours.weekdays || '9:00 AM - 6:00 PM'}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span>Saturday - Sunday</span>
                  <span className="font-medium">{hours.weekends || '8:00 AM - 7:00 PM'}</span>
                </div>
              </div>
            </div>
          )}
          
          <div>
            <h4 className="font-semibold text-gray-800 mb-3">Admission Prices</h4>
            <div className="space-y-2 text-gray-600">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span>Adults (13+)</span>
                <span className="font-medium text-green-600">$28</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span>Children (3-12)</span>
                <span className="font-medium text-green-600">$18</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span>Seniors (65+)</span>
                <span className="font-medium text-green-600">$24</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span>Children (2 & under)</span>
                <span className="font-medium text-green-600">Free</span>
              </div>
            </div>
          </div>
          
          <div className="pt-4">
            <Link
              to="/tickets"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Buy Tickets Online
              <ExternalLink className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )
    },
    {
      id: 'location',
      title: 'Location & Contact',
      icon: MapPin,
      content: (
        <div className="space-y-4">
          {location && (
            <>
              <div>
                <h4 className="font-semibold text-gray-800 mb-3">Address</h4>
                <p className="text-gray-600 leading-relaxed">
                  {location.address || '123 Wildlife Drive, Nature City, NC 12345'}
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 text-gray-600">
                  <Phone className="w-5 h-5 text-green-600" />
                  <span>{location.phone || '(555) 123-WILD'}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Mail className="w-5 h-5 text-green-600" />
                  <span>{location.email || 'info@wildlifezoo.com'}</span>
                </div>
              </div>
            </>
          )}
          
          <div>
            <h4 className="font-semibold text-gray-800 mb-3">Directions</h4>
            <p className="text-gray-600 mb-4">
              Located just 15 minutes from downtown. Free parking available on-site.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/directions"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                <MapPin className="w-4 h-4" />
                Get Directions
              </Link>
              <Link
                to="/map"
                className="inline-flex items-center justify-center gap-2 border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors"
              >
                View Zoo Map
              </Link>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'facilities',
      title: 'Facilities & Amenities',
      icon: Coffee,
      content: (
        <div className="space-y-4">
          {facilities && facilities.length > 0 ? (
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Available Facilities</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {facilities.map((facility, index) => {
                  const getIcon = (facilityName) => {
                    const name = facilityName.toLowerCase();
                    if (name.includes('parking')) return Car;
                    if (name.includes('restaurant') || name.includes('café')) return Coffee;
                    if (name.includes('shop')) return ShoppingBag;
                    if (name.includes('picnic')) return TreePine;
                    if (name.includes('wheelchair') || name.includes('accessible')) return Wheelchair;
                    return Coffee;
                  };
                  
                  const IconComponent = getIcon(facility);
                  
                  return (
                    <div key={index} className="flex items-center gap-3 text-gray-600">
                      <IconComponent className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span>{facility}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Available Facilities</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-3 text-gray-600">
                  <Car className="w-5 h-5 text-green-600" />
                  <span>Free Parking</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Coffee className="w-5 h-5 text-green-600" />
                  <span>Restaurant & Café</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <ShoppingBag className="w-5 h-5 text-green-600" />
                  <span>Gift Shop</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <TreePine className="w-5 h-5 text-green-600" />
                  <span>Picnic Areas</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Wheelchair className="w-5 h-5 text-green-600" />
                  <span>Wheelchair Accessible</span>
                </div>
              </div>
            </div>
          )}
          
          <div>
            <h4 className="font-semibold text-gray-800 mb-3">Services</h4>
            <div className="space-y-2 text-gray-600">
              <div className="flex justify-between items-center py-1">
                <span>Stroller Rental</span>
                <span className="text-green-600 font-medium">Available</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span>Wheelchair Rental</span>
                <span className="text-green-600 font-medium">Available</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span>Lost & Found</span>
                <span className="text-green-600 font-medium">Main Entrance</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span>First Aid Station</span>
                <span className="text-green-600 font-medium">Multiple Locations</span>
              </div>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <section className="py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Plan Your Visit
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Everything you need to know for an amazing day at the zoo. From hours and directions to facilities and services.
        </p>
      </div>

      {/* Desktop View */}
      <div className="hidden lg:grid lg:grid-cols-3 gap-8">
        {sections.map((section) => {
          const IconComponent = section.icon;
          return (
            <div key={section.id} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-green-100 p-3 rounded-lg">
                  <IconComponent className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
              </div>
              {section.content}
            </div>
          );
        })}
      </div>

      {/* Mobile Accordion View */}
      <div className="lg:hidden space-y-4">
        {sections.map((section) => {
          const IconComponent = section.icon;
          const isExpanded = expandedSection === section.id;
          
          return (
            <div key={section.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <IconComponent className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{section.title}</h3>
                </div>
                {isExpanded ? (
                  <ChevronUp className="w-5 h-5 text-gray-500" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500" />
                )}
              </button>
              
              {isExpanded && (
                <div className="px-6 pb-6">
                  {section.content}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Quick Contact */}
      <div className="mt-12 bg-green-50 rounded-xl p-8 text-center">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Need Help Planning?</h3>
        <p className="text-gray-600 mb-6">
          Our friendly team is here to help make your visit unforgettable.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            <Phone className="w-5 h-5" />
            Contact Us
          </Link>
          <Link
            to="/faq"
            className="inline-flex items-center justify-center gap-2 border border-gray-300 hover:bg-gray-50 text-gray-700 px-6 py-3 rounded-lg font-semibold transition-colors"
          >
            View FAQ
          </Link>
        </div>
      </div>
    </section>
  );
};

export default VisitorsInfo;