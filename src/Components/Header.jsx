import logo from '../assets/Images/di.png';
import { useState, useEffect } from "react";
import { IoMdMenu } from "react-icons/io";
import { UserCircleIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import Navigation from "../Components/Navbar.jsx";
import Search from "../Components/Search";
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import Popup from '../Components/popup';
import Button from './Button.jsx';

const Header = () => {
  const navigation = useNavigate();
  const [modelOpen, setModelOpen] = useState(false);
  const [loginmodelOpen, setloginModelOpen] = useState(false);
  const [Menutoggleopen, setMenutoggle] = useState(false);
  const [userProfileOpen, setUserProfileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);

  // Check login status on component mount
  useEffect(() => {
    checkLoginStatus();
  }, []);

  const checkLoginStatus = () => {
    // Check different storage locations for login status
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    const userDataFromStorage = localStorage.getItem('userData');
    
    if (token || user) {
      setIsLoggedIn(true);
      // Parse user data if available
      if (userDataFromStorage) {
        try {
          setUserData(JSON.parse(userDataFromStorage));
        } catch (error) {
          console.error('Error parsing user data:', error);
        }
      }
    } else {
      setIsLoggedIn(false);
      setUserData(null);
    }
  };

  const handleLogout = () => {
    // Clear all auth-related data
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('userData');
    localStorage.removeItem('isAuthenticated');
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    
    setIsLoggedIn(false);
    setUserData(null);
    setUserProfileOpen(false);
    
    // Redirect to home page
    navigation('/');
    
    // Reload the page to reset state completely
    window.location.reload();
  };

  const getUserInitials = () => {
    if (userData?.firstName && userData?.lastName) {
      return `${userData.firstName.charAt(0)}${userData.lastName.charAt(0)}`.toUpperCase();
    }
    if (userData?.firstName) {
      return userData.firstName.charAt(0).toUpperCase();
    }
    if (userData?.email) {
      return userData.email.charAt(0).toUpperCase();
    }
    return 'U';
  };

  const getUserDisplayName = () => {
    if (userData?.firstName && userData?.lastName) {
      return `${userData.firstName} ${userData.lastName}`;
    }
    if (userData?.firstName) {
      return userData.firstName;
    }
    if (userData?.email) {
      return userData.email;
    }
    return 'User';
  };

  return (
    <div className="min-w-full">
      {/* Popup - Only show when user is not logged in */}
      {!isLoggedIn && <Popup />}

      {/* Header Row */}
      <div className="flex justify-between items-center h-17">
        {/* Logo Section */}
        <div className="logo float-left">
          <img
            onClick={() => navigation("/")}
            src={logo} 
            alt="Logo" 
            className="h-12 cursor-pointer"
          />
        </div>

        {/* Search */}
        <div className='hidden md:inline w-130'>
           <Search />

        </div>
       

        {/* User Profile or Auth Buttons */}
        <div className="hidden md:flex mr-2 items-center">
          {isLoggedIn ? (
            // User is logged in - Show profile dropdown
            <div className="relative">
              <button
                className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 rounded-full px-4 py-2 transition duration-200"
                onClick={() => setUserProfileOpen(!userProfileOpen)}
              >
                {userData ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                      {getUserInitials()}
                    </div>
                    <span className="text-gray-700 font-medium hidden lg:block">
                      {getUserDisplayName()}
                    </span>
                    <ChevronDownIcon className="h-4 w-4 text-gray-600" />
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <UserCircleIcon className="h-8 w-8 text-gray-600" />
                    <span className="text-gray-700 font-medium">Profile</span>
                    <ChevronDownIcon className="h-4 w-4 text-gray-600" />
                  </div>
                )}
              </button>

              {/* User Profile Dropdown */}
              {userProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                  <div className="p-4 border-b border-gray-200">
                    <p className="font-semibold text-gray-900">{getUserDisplayName()}</p>
                    <p className="text-sm text-gray-600">{userData?.role || 'User'}</p>
                  </div>
                  
                  <div className="p-2">
                    <Link
                      to={userData?.role === 'employer' ? '/employer-dashboard' : '/candidate-dashboard'}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded transition duration-200"
                      onClick={() => setUserProfileOpen(false)}
                    >
                      Dashboard
                    </Link>
                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded transition duration-200"
                      onClick={() => setUserProfileOpen(false)}
                    >
                      My Profile
                    </Link>
                    <Link
                      to="/settings"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded transition duration-200"
                      onClick={() => setUserProfileOpen(false)}
                    >
                      Settings
                    </Link>
                  </div>
                  
                  <div className="p-2 border-t border-gray-200">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded transition duration-200 font-medium"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            // User is not logged in - Show auth buttons
            <>
              <Button
                className="bg-blue-700 text-white p-2 rounded-md font-bold lg:m-3 m-1 hover:bg-blue-800 transition duration-200"
                onClick={() => setModelOpen(true)}
              >
                Sign Up
              </Button>
              <Button
                className="text-black border font-bold border-gray-500 p-2 rounded-sm lg:m-3 m-1 hover:bg-blue-700 hover:text-white transition duration-200"
                onClick={() => setloginModelOpen(true)}
              >
                Login
              </Button>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden flex items-center rounded-sm w-12 mr-4 h-10 bg-blue-700 hover:bg-blue-800 transition duration-200"
          onClick={() => setMenutoggle(true)}
        >
          <IoMdMenu className="text-white text-3xl pl-2 w-10" />
        </button>
      </div>

      {/* Mobile Overlay */}
      {Menutoggleopen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setMenutoggle(false)}
        ></div>
      )}

      {/* Mobile Sidebar */}
      <div
        className={`md:hidden fixed top-0 right-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
          Menutoggleopen ? "-translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-bold">Menu</h2>
          <button
            onClick={() => setMenutoggle(false)}
            className="text-gray-600 font-extrabold text-3xl hover:text-black"
          >
            &times;
          </button>
        </div>

        {/* Mobile Navigation */}
        <Navigation mobile={true} />

        {/* Mobile Auth Section */}
        <div className="p-4 border-t border-gray-200">
          {isLoggedIn ? (
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                  {getUserInitials()}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{getUserDisplayName()}</p>
                  <p className="text-sm text-gray-600">{userData?.role || 'User'}</p>
                </div>
              </div>
              
              <Link
                to={userData?.role === 'employer' ? '/employer-dashboard' : '/candidate-dashboard'}
                className="block w-full text-center bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition duration-200"
                onClick={() => setMenutoggle(false)}
              >
                Dashboard
              </Link>
              
              <button
                onClick={handleLogout}
                className="block w-full text-center bg-red-600 text-white py-2 rounded-lg font-medium hover:bg-red-700 transition duration-200"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <button
                onClick={() => {
                  setMenutoggle(false);
                  setModelOpen(true);
                }}
                className="block w-full text-center bg-blue-700 text-white py-2 rounded-lg font-medium hover:bg-blue-800 transition duration-200"
              >
                Sign Up
              </button>
              <button
                onClick={() => {
                  setMenutoggle(false);
                  setloginModelOpen(true);
                }}
                className="block w-full text-center border border-gray-500 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-100 transition duration-200"
              >
                Login
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Register Modal */}
      {modelOpen && (
        <div
          className="Model fixed flex justify-center items-center inset-0 bg-black/50 z-40 h-full w-full bg-opacity-50"
          onClick={() => setModelOpen(false)}
        >
          <div 
            className="model-background relative bg-white p-6 rounded-md shadow-black-700 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="model-content flex flex-col justify-center items-center">
              <button
                className="font-extrabold text-black text-3xl absolute rounded-sm top-0 right-2 hover:text-red-600 transition duration-200"
                onClick={() => setModelOpen(false)}
              >
                &times;
              </button>
              <h2 className="text-xl text-center font-bold">Register as a</h2>
              <div className="flex space-y-4 mt-4">
                <Link
                  className="bg-blue-700 text-white text-center hover:bg-white hover:text-black p-2 shadow-xl font-bold rounded-md m-3 w-40 transition duration-200"
                  to="/Register"
                  state={{ role: "candidate" }}
                  onClick={() => setModelOpen(false)}
                >
                  Job Seeker
                </Link>
                <Link
                  className="bg-gray-900 text-white text-center hover:bg-white hover:text-black p-2 shadow-xl font-bold rounded-md m-3 w-40 transition duration-200"
                  to="/Register"
                  state={{ role: "employer" }}
                  onClick={() => setModelOpen(false)}
                >
                  Employer
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Login Modal */}
      {loginmodelOpen && (
        <div
          className="Model fixed flex justify-center items-center inset-0 bg-black/50 z-40 h-full w-full bg-opacity-50"
          onClick={() => setloginModelOpen(false)}
        >
          <div 
            className="model-background relative bg-white p-6 rounded-md shadow-black-700 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="model-content flex flex-col justify-center items-center">
              <button
                className="font-extrabold text-black text-3xl absolute rounded-sm top-0 right-2 hover:text-red-600 transition duration-200"
                onClick={() => setloginModelOpen(false)}
              >
                &times;
              </button>
              <h2 className="text-xl text-center font-bold">Login as a</h2>
              <div className="flex space-y-4 mt-4">
                <Link 
                  className="bg-blue-700 text-white text-center hover:bg-white hover:text-black p-2 shadow-xl font-bold rounded-md m-3 w-40 transition duration-200" 
                  to="/Login" 
                  state={{ role: "jobseeker" }}
                  onClick={() => setloginModelOpen(false)}
                >
                  Job Seeker
                </Link>
                <Link 
                  className="bg-gray-900 text-white text-center hover:bg-white hover:text-black p-2 shadow-xl font-bold rounded-md m-3 w-40 transition duration-200" 
                  to="/Login" 
                  state={{ role: "employer" }}
                  onClick={() => setloginModelOpen(false)}
                >
                  Employer
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Navigation */}
      <Navigation />
    </div>
  );
};

export default Header;