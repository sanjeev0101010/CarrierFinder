import React, { useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Logo from "../assets/Images/di.png";

const Register = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const role = location.state?.role; // "candidate" or "employer"

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    abn: "",
    acn: "",
    agreeTerms: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Redirect if no role selected
  if (!role) {
    navigate("/");
    return null;
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Basic validations
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    // Role-specific validations
    if (role === "candidate") {
      if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
      if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    }

    if (role === "employer") {
      if (!formData.abn.trim()) {
        newErrors.abn = "ABN is required";
      } else if (formData.abn.replace(/\s/g, '').length !== 11) {
        newErrors.abn = "ABN must be 11 digits";
      }
      
      if (!formData.acn.trim()) {
        newErrors.acn = "ACN is required";
      } else if (formData.acn.replace(/\s/g, '').length !== 9) {
        newErrors.acn = "ACN must be 9 digits";
      }
    }

    if (!formData.agreeTerms) {
      newErrors.agreeTerms = "You must agree to the terms";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // Prepare data for API
      const submissionData = {
        role,
        email: formData.email,
        password: formData.password,
        firstName: formData.firstName,
        lastName: formData.lastName,
        ...(role === "employer" && {
          abn: formData.abn.replace(/\s/g, ''),
          acn: formData.acn.replace(/\s/g, '')
        })
      };

      // For testing - remove this in production
      console.log("Submitting:", submissionData);

      // Mock successful registration for testing
      // Remove this and uncomment the axios call below when your backend is ready
      setTimeout(() => {
        setIsSubmitting(false);
        alert("Registration successful! (This is a mock response)");
        navigate("/login");
      }, 2000);

      /*
      // Uncomment this when your backend is ready
      const response = await axios.post("http://localhost:5000/api/auth/register", submissionData);
      
      if (response.data.success) {
        navigate("/login", { 
          state: { message: "Registration successful! Please login." } 
        });
      }
      */

    } catch (error) {
      console.error("Registration error:", error);
      setErrors({ 
        submit: error.response?.data?.message || "Registration failed. Please try again." 
      });
      setIsSubmitting(false);
    }
  };

  // Format ABN/ACN input
  const formatBusinessNumber = (value, type) => {
    const cleaned = value.replace(/\s/g, '');
    if (type === 'abn') {
      return cleaned.replace(/(\d{2})(\d{3})(\d{3})(\d{3})/, '$1 $2 $3 $4').slice(0, 14);
    }
    if (type === 'acn') {
      return cleaned.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3').slice(0, 11);
    }
    return value;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-8">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-6">
        {/* Header */}
        <div className="text-center mb-6">
          <img src={Logo} alt="Logo" className="h-12 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-800">
            {role === "employer" ? "Company Registration" : "Create Your Account"}
          </h1>
          <p className="text-gray-600 mt-2">
            {role === "employer" 
              ? "Register your company account" 
              : "Start your job search journey"
            }
          </p>
        </div>

        {/* Error Message */}
        {errors.submit && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {errors.submit}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name Fields - for both but required for candidate */}
          {(role === "candidate" || role === "employer") && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  First Name {role === "candidate" && "*"}
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className={`w-full p-2 border rounded ${
                    errors.firstName ? "border-red-500" : "border-gray-300"
                  }`}
                  required={role === "candidate"}
                />
                {errors.firstName && (
                  <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Last Name {role === "candidate" && "*"}
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className={`w-full p-2 border rounded ${
                    errors.lastName ? "border-red-500" : "border-gray-300"
                  }`}
                  required={role === "candidate"}
                />
                {errors.lastName && (
                  <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
                )}
              </div>
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full p-2 border rounded ${
                errors.email ? "border-red-500" : "border-gray-300"
              }`}
              required
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email}</p>
            )}
          </div>

          {/* Passwords */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Password *
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full p-2 border rounded ${
                  errors.password ? "border-red-500" : "border-gray-300"
                }`}
                required
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Confirm Password *
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`w-full p-2 border rounded ${
                  errors.confirmPassword ? "border-red-500" : "border-gray-300"
                }`}
                required
              />
              {errors.confirmPassword && (
                <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>
              )}
            </div>
          </div>

          {/* Business Numbers - Employer only */}
          {role === "employer" && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  ABN *
                </label>
                <input
                  type="text"
                  name="abn"
                  value={formData.abn}
                  onChange={(e) => {
                    const formatted = formatBusinessNumber(e.target.value, 'abn');
                    handleChange({
                      ...e,
                      target: { ...e.target, value: formatted }
                    });
                  }}
                  placeholder="00 000 000 000"
                  className={`w-full p-2 border rounded ${
                    errors.abn ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.abn && (
                  <p className="text-red-500 text-xs mt-1">{errors.abn}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  ACN *
                </label>
                <input
                  type="text"
                  name="acn"
                  value={formData.acn}
                  onChange={(e) => {
                    const formatted = formatBusinessNumber(e.target.value, 'acn');
                    handleChange({
                      ...e,
                      target: { ...e.target, value: formatted }
                    });
                  }}
                  placeholder="000 000 000"
                  className={`w-full p-2 border rounded ${
                    errors.acn ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.acn && (
                  <p className="text-red-500 text-xs mt-1">{errors.acn}</p>
                )}
              </div>
            </>
          )}

          {/* Terms Agreement */}
          <div className="flex items-start space-x-2">
            <input
              type="checkbox"
              name="agreeTerms"
              checked={formData.agreeTerms}
              onChange={handleChange}
              className="mt-1"
              required
            />
            <label className="text-sm text-gray-700">
              I agree to the terms and conditions *
            </label>
          </div>
          {errors.agreeTerms && (
            <p className="text-red-500 text-xs">{errors.agreeTerms}</p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-2 px-4 rounded font-medium ${
              isSubmitting
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 text-white"
            }`}
          >
            {isSubmitting ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center text-sm text-gray-600 mt-4">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;