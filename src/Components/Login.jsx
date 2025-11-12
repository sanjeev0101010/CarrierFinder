import React, { useState } from "react";
import axios from "axios";
import Logo from '../assets/Images/di.png';
import Google from '../assets/Images/google.png';
import { useLocation, useNavigate } from "react-router-dom";
import { Link } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();
  const role = location.state?.role || "candidate"; // Default to candidate

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setErrors({});

    try {
      // For testing - remove this when backend is ready
      console.log("Login attempt:", { email: formData.email, password: formData.password });
      
      // Mock successful login for testing
      setTimeout(() => {
        const mockUser = {
          id: 1,
          email: formData.email,
          role: role,
          name: formData.email.split('@')[0]
        };
        
        localStorage.setItem("user", JSON.stringify(mockUser));
        localStorage.setItem("token", "mock-jwt-token");
        
        setIsLoading(false);
        
        if (role === "candidate") {
          navigate("/Candidate-Dashboard");
        } else if (role === "employer") {
          navigate("/Employer-Dashboard");
        } else {
          navigate("/");
        }
      }, 1500);

      /*
      // UNCOMMENT THIS WHEN YOUR BACKEND IS READY
      const response = await axios.post("http://localhost:5000/api/auth/login", {
        email: formData.email,
        password: formData.password,
        role: role
      });

      if (response.data.success) {
        // Save user data and token
        localStorage.setItem("user", JSON.stringify(response.data.user));
        localStorage.setItem("token", response.data.token);
        
        // Navigate based on user role
        if (response.data.user.role === "candidate") {
          navigate("/Candidate-Dashboard");
        } else if (response.data.user.role === "employer") {
          navigate("/Employer-Dashboard");
        } else {
          navigate("/");
        }
      }
      */

    } catch (error) {
      console.error("Login error:", error);
      let errorMessage = "Login failed. Please try again.";
      
      if (error.response) {
        // Server responded with error status
        errorMessage = error.response.data?.message || error.response.data?.error || errorMessage;
      } else if (error.request) {
        // Request made but no response received
        errorMessage = "Cannot connect to server. Please check your connection.";
      }
      
      setErrors({ submit: errorMessage });
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    alert("Google login will be implemented soon!");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-8 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-md p-6">
        {/* Logo */}
        <div className="text-center mb-6">
          <img src={Logo} className="h-12 mx-auto mb-4" alt="Logo" />
          <h2 className="text-2xl font-bold text-gray-800">
            {role === "employer" ? "Employer Login" : "Candidate Login"}
          </h2>
          <p className="text-gray-600 mt-2">Welcome back! Please sign in to your account.</p>
        </div>

        {/* Error Message */}
        {errors.submit && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
            {errors.submit}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                errors.email ? "border-red-500 bg-red-50" : "border-gray-300"
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password *
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                errors.password ? "border-red-500 bg-red-50" : "border-gray-300"
              }`}
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <Link 
              to="/forgot-password" 
              className="text-sm text-blue-600 hover:text-blue-800 transition"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 px-4 rounded-lg font-semibold transition-all ${
              isLoading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg"
            }`}
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Signing in...
              </div>
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center">
          <div className="flex-1 border-t border-gray-300"></div>
          <span className="px-3 text-gray-500 text-sm">OR</span>
          <div className="flex-1 border-t border-gray-300"></div>
        </div>

        {/* Google Login */}
        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition shadow-sm"
        >
          <img src={Google} className="h-5 w-5" alt="Google" />
          <span className="text-gray-700 font-medium">Continue with Google</span>
        </button>

        {/* Sign Up Link */}
        <div className="text-center mt-6 pt-4 border-t border-gray-200">
          <p className="text-gray-600">
            Don't have an account?{" "}
            <Link 
              to="/register" 
              state={{ role: role }}
              className="text-blue-600 hover:text-blue-800 font-semibold transition"
            >
              Sign up here
            </Link>
          </p>
        </div>

        {/* Role Switch */}
        <div className="text-center mt-4">
          <p className="text-sm text-gray-500">
            Are you a {role === "employer" ? "candidate" : "employer"}?{" "}
            <Link 
              to="/login" 
              state={{ role: role === "employer" ? "candidate" : "employer" }}
              className="text-blue-600 hover:text-blue-800 font-medium transition"
            >
              Login as {role === "employer" ? "candidate" : "employer"}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;