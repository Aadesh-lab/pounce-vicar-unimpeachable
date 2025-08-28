import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MapPin, 
  Heart, 
  Info, 
  Camera, 
  Clock, 
  Weight,
  Globe,
  AlertTriangle,
  Leaf,
  Meat,
  Apple
} from 'lucide-react';

// Props: animals (array), viewMode (string)
const AnimalGrid = ({ animals, viewMode = 'grid' }) => {
  const [favorites, setFavorites] = useState([]);
  const [selectedAnimal, setSelectedAnimal] = useState(null);

  const toggleFavorite = (animalId) => {
    setFavorites(prev => 
      prev.includes(animalId)
        ? prev.filter(id => id !== animalId)
        : [...prev, animalId]
    );
  };

  const openAnimalModal = (animal) => {
    setSelectedAnimal(animal);
  };

  const closeAnimalModal = () => {
    setSelectedAnimal(null);
  };

  const getConservationColor = (status) => {
    const colors = {
      'Extinct': 'bg-black text-white',
      'Critically Endangered': 'bg-red-600 text-white',
      'Endangered': 'bg-orange-600 text-white',
      'Vulnerable': 'bg-yellow-600 text-white',
      'Near Threatened': 'bg-blue-600 text-white',
      'Least Concern': 'bg-green-600 text-white'
    };
    return colors[status] || 'bg-gray-600 text-white';
  };

  const getDietIcon = (diet) => {
    switch (diet.toLowerCase()) {
      case 'herbivore':
        return <Leaf className="w-4 h-4 text-green-600" />;
      case 'carnivore':
        return <Meat className="w-4 h-4 text-red-600" />;
      case 'omnivore':
        return <Apple className="w-4 h-4 text-orange-600" />;
      case 'insectivore':
        return <div className="w-4 h-4 bg-purple-600 rounded-full"></div>;
      default:
        return <Apple className="w-4 h-4 text-gray-600" />;
    }
  };

  if (!animals || animals.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl text-gray-400 mb-4">🦁</div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">No animals to display</h3>
        <p className="text-gray-600">Check back later for more amazing creatures!</p>
      </div>
    );
  }

  const AnimalCard = ({ animal, isListView = false }) => {
    const isFavorite = favorites.includes(animal.id);
    
    if (isListView) {
      return (
        <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
          <div className="flex">
            <div className="w-48 h-32 flex-shrink-0">
              <img
                src={animal.image || 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=500&h=400&fit=crop'}
                alt={animal.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="flex-1 p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">{animal.name}</h3>
                  <p className="text-sm text-gray-600 italic">{animal.scientificName}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-1 rounded-full ${getConservationColor(animal.conservation)}`}>
                    {animal.conservation}
                  </span>
                  <button
                    onClick={() => toggleFavorite(animal.id)}
                    className={`p-1 rounded-full transition-colors ${
                      isFavorite ? 'text-red-500 hover:text-red-600' : 'text-gray-400 hover:text-red-500'
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{animal.habitat}</span>
                </div>
                <div className="flex items-center gap-1">
                  {getDietIcon(animal.diet)}
                  <span>{animal.diet}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Globe className="w-4 h-4" />
                  <span>{animal.origin}</span>
                </div>
              </div>
              
              <p className="text-gray-700 text-sm line-clamp-2 mb-3">
                {animal.description}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex gap-4 text-xs text-gray-500">
                  <span>Weight: {animal.weight}</span>
                  <span>Lifespan: {animal.lifespan}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => openAnimalModal(animal)}
                    className="text-green-600 hover:text-green-700 text-sm font-medium flex items-center gap-1"
                  >
                    <Info className="w-4 h-4" />
                    Learn More
                  </button>
                  <Link
                    to={`/animals/${animal.id}`}
                    className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm font-medium transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 overflow-hidden group">
        <div className="relative">
          <img
            src={animal.image || 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=500&h=400&fit=crop'}
            alt={animal.name}
            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
            loading="lazy"
          />
          
          <div className="absolute top-3 left-3">
            <span className={`text-xs px-2 py-1 rounded-full font-medium ${getConservationColor(animal.conservation)}`}>
              {animal.conservation}
            </span>
          </div>
          
          <div className="absolute top-3 right-3 flex gap-2">
            <button
              onClick={() => toggleFavorite(animal.id)}
              className={`p-2 rounded-full bg-white/90 backdrop-blur-sm transition-colors ${
                isFavorite ? 'text-red-500 hover:text-red-600' : 'text-gray-600 hover:text-red-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={() => openAnimalModal(animal)}
              className="p-2 rounded-full bg-white/90 backdrop-blur-sm text-gray-600 hover:text-green-600 transition-colors"
            >
              <Camera className="w-4 h-4" />
            </button>
          </div>
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
        
        <div className="p-4">
          <div className="mb-3">
            <h3 className="text-lg font-bold text-gray-800 mb-1">{animal.name}</h3>
            <p className="text-sm text-gray-600 italic">{animal.scientificName}</p>
          </div>
          
          <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{animal.habitat}</span>
            </div>
            <div className="flex items-center gap-1">
              {getDietIcon(animal.diet)}
              <span>{animal.diet}</span>
            </div>
          </div>
          
          <p className="text-gray-700 text-sm line-clamp-3 mb-4">
            {animal.description}
          </p>
          
          <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
            <div className="flex items-center gap-1">
              <Weight className="w-3 h-3" />
              <span>{animal.weight}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{animal.lifespan}</span>
            </div>
            <div className="flex items-center gap-1">
              <Globe className="w-3 h-3" />
              <span>{animal.origin}</span>
            </div>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={() => openAnimalModal(animal)}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-3 rounded font-medium text-sm transition-colors flex items-center justify-center gap-1"
            >
              <Info className="w-4 h-4" />
              Quick View
            </button>
            <Link
              to={`/animals/${animal.id}`}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-3 rounded font-medium text-sm transition-colors text-center"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Animal Grid/List */}
      <div className={viewMode === 'grid' 
        ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
        : 'space-y-4'
      }>
        {animals.map((animal) => (
          <AnimalCard 
            key={animal.id} 
            animal={animal} 
            isListView={viewMode === 'list'}
          />
        ))}
      </div>

      {/* Animal Modal */}
      {selectedAnimal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <img
                src={selectedAnimal.image}
                alt={selectedAnimal.name}
                className="w-full h-64 object-cover"
              />
              <button
                onClick={closeAnimalModal}
                className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full text-gray-600 hover:text-gray-800"
              >
                ✕
              </button>
              <div className="absolute bottom-4 left-4">
                <span className={`text-sm px-3 py-1 rounded-full font-medium ${getConservationColor(selectedAnimal.conservation)}`}>
                  {selectedAnimal.conservation}
                </span>
              </div>
            </div>
            
            <div className="p-6">
              <div className="mb-4">
                <h2 className="text-2xl font-bold text-gray-800 mb-1">{selectedAnimal.name}</h2>
                <p className="text-gray-600 italic">{selectedAnimal.scientificName}</p>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <MapPin className="w-5 h-5 text-green-600" />
                  </div>
                  <p className="text-sm text-gray-600">Habitat</p>
                  <p className="font-medium">{selectedAnimal.habitat}</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    {getDietIcon(selectedAnimal.diet)}
                  </div>
                  <p className="text-sm text-gray-600">Diet</p>
                  <p className="font-medium">{selectedAnimal.diet}</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <Weight className="w-5 h-5 text-green-600" />
                  </div>
                  <p className="text-sm text-gray-600">Weight</p>
                  <p className="font-medium">{selectedAnimal.weight}</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <Clock className="w-5 h-5 text-green-600" />
                  </div>
                  <p className="text-sm text-gray-600">Lifespan</p>
                  <p className="font-medium">{selectedAnimal.lifespan}</p>
                </div>
              </div>
              
              <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-800 mb-2">About</h3>
                <p className="text-gray-700 leading-relaxed">{selectedAnimal.description}</p>
              </div>
              
              {selectedAnimal.funFacts && selectedAnimal.funFacts.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-3">Fun Facts</h3>
                  <ul className="space-y-2">
                    {selectedAnimal.funFacts.map((fact, index) => (
                      <li key={index} className="flex items-start gap-2 text-gray-700">
                        <span className="text-green-600 font-bold">•</span>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              <div className="flex gap-3">
                <Link
                  to={`/animals/${selectedAnimal.id}`}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg font-medium transition-colors text-center"
                  onClick={closeAnimalModal}
                >
                  View Full Profile
                </Link>
                <button
                  onClick={closeAnimalModal}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AnimalGrid;