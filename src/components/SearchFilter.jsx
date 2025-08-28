import React, { useState, useRef, useEffect } from 'react';
import { Search, X, SlidersHorizontal, ChevronDown } from 'lucide-react';

// Props: searchQuery (string), onSearchChange (function), sortBy (string), onSortChange (function)
const SearchFilter = ({ 
  searchQuery = '', 
  onSearchChange, 
  sortBy = 'name', 
  onSortChange 
}) => {
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const [isSortDropdownOpen, setIsSortDropdownOpen] = useState(false);
  const [searchFocus, setSearchFocus] = useState(false);
  const searchInputRef = useRef(null);
  const sortDropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sortDropdownRef.current && !sortDropdownRef.current.contains(event.target)) {
        setIsSortDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    onSearchChange && onSearchChange(value);
  };

  const clearSearch = () => {
    onSearchChange && onSearchChange('');
    searchInputRef.current?.focus();
  };

  const handleSortSelect = (sort) => {
    onSortChange && onSortChange(sort);
    setIsSortDropdownOpen(false);
  };

  const sortOptions = [
    { value: 'name', label: 'Name (A-Z)' },
    { value: 'category', label: 'Category' },
    { value: 'conservation', label: 'Conservation Status' }
  ];

  const getSortLabel = (value) => {
    const option = sortOptions.find(opt => opt.value === value);
    return option ? option.label : 'Name (A-Z)';
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border p-4">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search Input */}
        <div className="flex-1">
          <div className={`relative transition-all duration-200 ${
            searchFocus ? 'transform scale-105' : ''
          }`}>
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              onFocus={() => setSearchFocus(true)}
              onBlur={() => setSearchFocus(false)}
              placeholder="Search animals by name, scientific name, or habitat..."
              className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
            />
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="absolute inset-y-0 right-0 pr-3 flex items-center hover:text-gray-600 transition-colors"
              >
                <X className="h-5 w-5 text-gray-400 hover:text-gray-600" />
              </button>
            )}
          </div>
          
          {/* Search Suggestions */}
          {searchQuery && (
            <div className="mt-2 text-sm text-gray-600">
              <span>Searching for: </span>
              <span className="font-medium text-gray-800">"{searchQuery}"</span>
            </div>
          )}
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center gap-3">
          <div className="relative" ref={sortDropdownRef}>
            <button
              onClick={() => setIsSortDropdownOpen(!isSortDropdownOpen)}
              className="flex items-center gap-2 px-4 py-3 bg-gray-50 hover:bg-gray-100 border border-gray-300 rounded-lg transition-colors font-medium text-gray-700"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="hidden sm:inline">Sort by:</span>
              <span>{getSortLabel(sortBy)}</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${
                isSortDropdownOpen ? 'rotate-180' : ''
              }`} />
            </button>
            
            {isSortDropdownOpen && (
              <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                <div className="py-1">
                  {sortOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleSortSelect(option.value)}
                      className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 transition-colors ${
                        sortBy === option.value 
                          ? 'bg-green-50 text-green-700 font-medium' 
                          : 'text-gray-700'
                      }`}
                    >
                      {option.label}
                      {sortBy === option.value && (
                        <span className="float-right text-green-600">✓</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Advanced Filter Toggle */}
          <button
            onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
            className={`px-4 py-3 border rounded-lg transition-all font-medium ${
              isAdvancedOpen 
                ? 'bg-green-50 border-green-300 text-green-700' 
                : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <span className="hidden sm:inline">Advanced</span>
            <SlidersHorizontal className="w-4 h-4 sm:hidden" />
          </button>
        </div>
      </div>

      {/* Advanced Filters */}
      {isAdvancedOpen && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Conservation Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Conservation Status
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500">
                <option value="">All Statuses</option>
                <option value="least-concern">Least Concern</option>
                <option value="near-threatened">Near Threatened</option>
                <option value="vulnerable">Vulnerable</option>
                <option value="endangered">Endangered</option>
                <option value="critically-endangered">Critically Endangered</option>
              </select>
            </div>

            {/* Habitat Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Habitat
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500">
                <option value="">All Habitats</option>
                <option value="forest">Forest</option>
                <option value="savanna">Savanna</option>
                <option value="rainforest">Rainforest</option>
                <option value="ocean">Ocean</option>
                <option value="arctic">Arctic</option>
                <option value="desert">Desert</option>
              </select>
            </div>

            {/* Diet Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Diet
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500">
                <option value="">All Diets</option>
                <option value="herbivore">Herbivore</option>
                <option value="carnivore">Carnivore</option>
                <option value="omnivore">Omnivore</option>
                <option value="insectivore">Insectivore</option>
              </select>
            </div>
          </div>
          
          {/* Filter Actions */}
          <div className="flex justify-between items-center mt-4">
            <button className="text-sm text-gray-600 hover:text-gray-800 transition-colors">
              Reset all filters
            </button>
            <div className="flex gap-2">
              <button
                onClick={() => setIsAdvancedOpen(false)}
                className="px-4 py-2 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button className="px-4 py-2 text-sm bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors">
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick Stats */}
      {searchQuery && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>Search results will appear below</span>
            <button
              onClick={() => {
                onSearchChange && onSearchChange('');
                setIsAdvancedOpen(false);
              }}
              className="text-green-600 hover:text-green-700 font-medium transition-colors"
            >
              Clear all
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchFilter;