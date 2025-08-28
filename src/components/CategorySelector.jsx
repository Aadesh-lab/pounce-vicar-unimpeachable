import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Props: categories (array), selectedCategory (string), onCategoryChange (function)
const CategorySelector = ({ 
  categories = [], 
  selectedCategory = 'all', 
  onCategoryChange 
}) => {
  const [showAll, setShowAll] = useState(false);
  const [startIndex, setStartIndex] = useState(0);
  
  const visibleCount = 6; // Number of categories visible at once on mobile

  const handleCategoryClick = (categoryId) => {
    onCategoryChange && onCategoryChange(categoryId);
  };

  const scrollLeft = () => {
    setStartIndex(Math.max(0, startIndex - 1));
  };

  const scrollRight = () => {
    setStartIndex(Math.min(categories.length - visibleCount, startIndex + 1));
  };

  const getCategoryIcon = (categoryId) => {
    const icons = {
      'all': '🦁',
      'mammals': '🐘',
      'birds': '🦅',
      'reptiles': '🐍',
      'amphibians': '🐸',
      'fish': '🐠',
      'invertebrates': '🦋',
      'insects': '🐛'
    };
    return icons[categoryId] || '🦁';
  };

  const getCategoryColor = (categoryId, isSelected) => {
    const baseColors = {
      'all': isSelected ? 'bg-gray-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
      'mammals': isSelected ? 'bg-orange-600 text-white' : 'bg-orange-100 text-orange-700 hover:bg-orange-200',
      'birds': isSelected ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-700 hover:bg-blue-200',
      'reptiles': isSelected ? 'bg-green-600 text-white' : 'bg-green-100 text-green-700 hover:bg-green-200',
      'amphibians': isSelected ? 'bg-teal-600 text-white' : 'bg-teal-100 text-teal-700 hover:bg-teal-200',
      'fish': isSelected ? 'bg-cyan-600 text-white' : 'bg-cyan-100 text-cyan-700 hover:bg-cyan-200',
      'invertebrates': isSelected ? 'bg-purple-600 text-white' : 'bg-purple-100 text-purple-700 hover:bg-purple-200',
      'insects': isSelected ? 'bg-yellow-600 text-white' : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
    };
    return baseColors[categoryId] || (isSelected ? 'bg-gray-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200');
  };

  if (!categories || categories.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border p-4">
        <div className="flex items-center justify-center py-8">
          <div className="text-center">
            <div className="text-4xl mb-2">🦁</div>
            <p className="text-gray-600">No categories available</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Animal Categories</h3>
        <div className="hidden md:flex items-center text-sm text-gray-600">
          <span>Filter by category to explore specific animal types</span>
        </div>
      </div>

      {/* Desktop View - Show All Categories */}
      <div className="hidden md:block">
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => {
            const isSelected = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 ${
                  getCategoryColor(category.id, isSelected)
                }`}
              >
                <span className="text-lg">{getCategoryIcon(category.id)}</span>
                <span>{category.name}</span>
                <span className={`text-sm px-2 py-0.5 rounded-full ${
                  isSelected 
                    ? 'bg-white/20 text-white' 
                    : 'bg-black/10 text-current'
                }`}>
                  {category.count || 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile View - Scrollable Categories */}
      <div className="md:hidden">
        <div className="relative">
          {/* Scroll Buttons */}
          {categories.length > visibleCount && (
            <>
              <button
                onClick={scrollLeft}
                disabled={startIndex === 0}
                className={`absolute left-0 top-1/2 transform -translate-y-1/2 z-10 p-2 rounded-full bg-white shadow-lg border ${
                  startIndex === 0 
                    ? 'text-gray-400 cursor-not-allowed' 
                    : 'text-gray-600 hover:text-gray-800 hover:shadow-xl'
                } transition-all`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={scrollRight}
                disabled={startIndex >= categories.length - visibleCount}
                className={`absolute right-0 top-1/2 transform -translate-y-1/2 z-10 p-2 rounded-full bg-white shadow-lg border ${
                  startIndex >= categories.length - visibleCount 
                    ? 'text-gray-400 cursor-not-allowed' 
                    : 'text-gray-600 hover:text-gray-800 hover:shadow-xl'
                } transition-all`}
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
          
          {/* Categories Container */}
          <div className="overflow-hidden px-8">
            <div 
              className="flex gap-3 transition-transform duration-300 ease-in-out"
              style={{ transform: `translateX(-${startIndex * (100 / visibleCount)}%)` }}
            >
              {categories.map((category) => {
                const isSelected = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    onClick={() => handleCategoryClick(category.id)}
                    className={`flex-shrink-0 flex flex-col items-center gap-1 p-3 rounded-lg font-medium transition-all duration-200 min-w-[80px] ${
                      getCategoryColor(category.id, isSelected)
                    }`}
                    style={{ width: `${100 / visibleCount}%` }}
                  >
                    <span className="text-2xl">{getCategoryIcon(category.id)}</span>
                    <span className="text-xs text-center leading-tight">{category.name}</span>
                    <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                      isSelected 
                        ? 'bg-white/20 text-white' 
                        : 'bg-black/10 text-current'
                    }`}>
                      {category.count || 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        
        {/* Show All Toggle */}
        {categories.length > visibleCount && (
          <div className="mt-4 text-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="text-sm text-green-600 hover:text-green-700 font-medium transition-colors"
            >
              {showAll ? 'Show Less' : `Show All ${categories.length} Categories`}
            </button>
          </div>
        )}
        
        {/* All Categories Expanded View */}
        {showAll && (
          <div className="mt-4 grid grid-cols-2 gap-2">
            {categories.slice(visibleCount).map((category) => {
              const isSelected = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  onClick={() => handleCategoryClick(category.id)}
                  className={`flex items-center justify-between p-3 rounded-lg font-medium transition-all ${
                    getCategoryColor(category.id, isSelected)
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{getCategoryIcon(category.id)}</span>
                    <span className="text-sm">{category.name}</span>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    isSelected 
                      ? 'bg-white/20 text-white' 
                      : 'bg-black/10 text-current'
                  }`}>
                    {category.count || 0}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
      
      {/* Category Stats */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>
            {selectedCategory === 'all' 
              ? `Showing all ${categories.find(c => c.id === 'all')?.count || 0} animals`
              : `Showing ${categories.find(c => c.id === selectedCategory)?.count || 0} ${categories.find(c => c.id === selectedCategory)?.name?.toLowerCase() || 'animals'}`
            }
          </span>
          
          {selectedCategory !== 'all' && (
            <button
              onClick={() => handleCategoryClick('all')}
              className="text-green-600 hover:text-green-700 font-medium transition-colors"
            >
              Show All
            </button>
          )}
        </div>
        
        {/* Progress Bar */}
        <div className="mt-2">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-green-600 h-2 rounded-full transition-all duration-500"
              style={{ 
                width: `${categories.length > 0 
                  ? ((categories.find(c => c.id === selectedCategory)?.count || 0) / (categories.find(c => c.id === 'all')?.count || 1)) * 100 
                  : 0}%` 
              }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategorySelector;