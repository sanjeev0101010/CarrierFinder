import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";

const Navigation = ({ mobile = false }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    const checkAuthStatus = () => {
      const token = localStorage.getItem('token');
      const userData = localStorage.getItem('userData');
      
      setIsLoggedIn(!!token);
      
      if (userData) {
        try {
          const user = JSON.parse(userData);
          setUserRole(user.role);
        } catch (error) {
          console.error('Error parsing user data:', error);
        }
      }
    };

    checkAuthStatus();
    window.addEventListener('storage', checkAuthStatus);
    
    return () => window.removeEventListener('storage', checkAuthStatus);
  }, []);

  // Public navigation for non-logged in users
  const publicMenu = [
    { name: "Home", link: "/", exact: true },
    { name: "Find Jobs", link: "/Find-jobs" },
    { name: "About Us", link: "/About-Us" },
    { name: "For Employers", link: "/Employers" },
    { name: "Blog", link: "/News-Insights" },
  ];

  // Candidate navigation
  const candidateMenu = [
    { name: "Dashboard", link: "/candidate-dashboard", exact: true },
    { name: "Find Jobs", link: "/Find-jobs" },
    { name: "My Applications", link: "/my-applications" },
    { name: "Companies", link: "/companies" },
    { name: "Profile", link: "/candidate-profile" },
  ];

  // Employer navigation
  const employerMenu = [
    { name: "Dashboard", link: "/employer-dashboard", exact: true },
    { name: "Post Job", link: "/post-job" },
    { name: "Manage Jobs", link: "/manage-jobs" },
    { name: "Candidates", link: "/candidates" },
    { name: "Company Profile", link: "/company-profile" },
    { name: "Analytics", link: "/employer-analytics" },
  ];

  const getMenu = () => {
    if (!isLoggedIn) return publicMenu;
    return userRole === 'employer' ? employerMenu : candidateMenu;
  };

  const currentMenu = getMenu();

  const getNavLinkClass = (isActive) => {
    if (mobile) {
      return `block p-3 rounded font-semibold transition ${
        isActive
          ? "bg-blue-600 text-white shadow-md"
          : "text-gray-700 hover:bg-gray-100 hover:text-blue-600"
      }`;
    } else {
      return `text-md font-bold transition px-4 py-2 rounded-lg ${
        isActive
          ? "bg-white text-blue-700 shadow-sm"
          : "text-white hover:bg-blue-600 hover:shadow-md"
      }`;
    }
  };

  return (
    <nav
      className={
        mobile
          ? "flex flex-col space-y-2 p-4 bg-white"
          : "bg-blue-700 hidden md:block text-white p-4"
      }
    >
      <ul
        className={
          mobile
            ? "flex flex-col space-y-2"
            : "flex justify-center items-center space-x-2"
        }
      >
        {currentMenu.map((item, index) => (
          <li key={index}>
            <NavLink
              to={item.link}
              className={({ isActive }) => getNavLinkClass(isActive)}
              end={item.exact || item.link === "/"}
            >
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>
      
      {/* Show login status in mobile view */}
      {mobile && isLoggedIn && (
        <div className="mt-4 p-3 bg-gray-100 rounded-lg">
          <p className="text-sm text-gray-600">
            Logged in as <span className="font-semibold text-blue-600">{userRole || 'User'}</span>
          </p>
        </div>
      )}
    </nav>
  );
};

export default Navigation;