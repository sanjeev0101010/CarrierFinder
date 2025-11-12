import { useState } from "react";
import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";

const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const navigate = useNavigate();

  // Popular job suggestions
  const popularSearches = [
    "Frontend Developer",
    "React Developer", 
    "UI/UX Designer",
    "Full Stack Developer",
    "Software Engineer",
    "Remote Jobs"
  ];

  // Handle search submission
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to jobs page with search query
      navigate(`/find-jobs?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setShowSuggestions(false);
    }
  };

  // Handle suggestion click
  const handleSuggestionClick = (suggestion) => {
    navigate(`/find-jobs?search=${encodeURIComponent(suggestion)}`);
    setSearchQuery("");
    setShowSuggestions(false);
  };

  // Clear search
  const clearSearch = () => {
    setSearchQuery("");
    setShowSuggestions(false);
  };

  return (
    <div className="relative flex-1 max-w-2xl mx-4">
      <form onSubmit={handleSearchSubmit} className="relative">
        <div className="relative">
          <input
            type="text"
            placeholder="Search jobs, companies, keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setShowSuggestions(true)}
            className="w-full p-4 pl-12 pr-12 border border-gray-300 rounded-lg 
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                       text-gray-800 placeholder-gray-500 text-base"
          />
          
          <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          
          {searchQuery && (
            <button
              type="button"
              onClick={clearSearch}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          )}
        </div>

        <button
          type="submit"
          className="absolute right-2 top-1/2 transform -translate-y-1/2 
                     bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 
                     transition-colors duration-200 font-medium"
        >
          Search
        </button>
      </form>

      {/* Suggestions Dropdown */}
      {showSuggestions && searchQuery.length === 0 && (
        <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 
                       rounded-lg shadow-lg z-50 mt-1">
          <div className="p-3">
            <p className="text-sm text-gray-600 mb-2 font-medium">Popular Job Roles</p>
            <div className="space-y-1">
              {popularSearches.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="w-full text-left px-3 py-2 hover:bg-blue-50 rounded-md 
                             transition-colors duration-150 flex items-center space-x-3 text-gray-700"
                >
                  <MagnifyingGlassIcon className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">{suggestion}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Search;