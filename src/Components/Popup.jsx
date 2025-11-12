import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// Custom hook to check login status
const useAuthStatus = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const authIndicators = [
        localStorage.getItem('token'),
        localStorage.getItem('user'),
        sessionStorage.getItem('token'),
        sessionStorage.getItem('user'),
        localStorage.getItem('isAuthenticated'),
        sessionStorage.getItem('isLoggedIn')
      ];
      
      setIsLoggedIn(authIndicators.some(indicator => !!indicator));
    };

    checkAuth();
    
    // Optional: Listen for storage changes (if login/logout happens in another tab)
    const handleStorageChange = () => checkAuth();
    window.addEventListener('storage', handleStorageChange);
    
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return isLoggedIn;
};

const Popup = () => {
  const [showPopup, setShowPopup] = useState(false);
  const isLoggedIn = useAuthStatus();

  useEffect(() => {
    // Show popup only if user is not logged in
    if (!isLoggedIn) {
      setShowPopup(true);
    }
  }, [isLoggedIn]);

  if (isLoggedIn || !showPopup) {
    return null;
  }

  return (
    <div className="animate-fade-in">
      <div className="popup bg-amber-400 relative border-b border-amber-500">
        <div className="popup-content text-center sm:flex justify-center items-center md:text-md text-sm p-3 max-w-7xl mx-auto">
          <button
            className="absolute right-3 top-1/2 transform -translate-y-1/2 font-bold text-xl hover:text-red-600 transition-colors duration-200 bg-amber-300 hover:bg-amber-200 rounded-full w-6 h-6 flex items-center justify-center"
            onClick={() => setShowPopup(false)}
          >
            &times;
          </button>
          
          <p className="text-gray-900 font-medium mr-2">
            Recruit top talent with customizable hiring plans.
          </p>
          
          <span className="text-blue-700 font-bold mx-2 hidden sm:inline">|</span>
          
          <Link
            className="text-blue-700 font-bold hover:text-blue-800 underline transition-colors duration-200"
            to="/Register"  
            onClick={() => setShowPopup(false)}
          >
            Sign up With CareerFinders ✚ ➔
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Popup;