import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Lock, Mail, Eye, EyeOff, AlertCircle, User, Building2, ArrowLeft } from 'lucide-react';

interface SignUpPageProps {
  onSignUp: (data: SignUpData) => void;
  onBackToLanding: () => void;
  onSignIn: () => void;
  showToast: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

export interface SignUpData {
  firstName: string;
  lastName: string;
  email: string;
  college: string;
  role: string;
  password: string;
}

export function SignUpPage({ onSignUp, onBackToLanding, onSignIn, showToast }: SignUpPageProps) {
  const [formData, setFormData] = useState<SignUpData>({
    firstName: '',
    lastName: '',
    email: '',
    college: '',
    role: '',
    password: ''
  });
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof SignUpData | 'confirmPassword', string>>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const colleges = [
    'College of Engineering and Information Technology',
    'College of Education',
    'College of Agriculture and Forestry',
    'College of Business Administration',
    'College of Arts and Sciences',
    'College of Nursing',
    'College of Fisheries and Aquatic Sciences',
    'College of Forestry and Environmental Sciences'
  ];

  const roles = [
    'Administrator',
    'Staff',
    'Faculty',
    'Dean',
    'Disciplinary Officer'
  ];

  const validateForm = () => {
    const newErrors: Partial<Record<keyof SignUpData | 'confirmPassword', string>> = {};
    
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    } else if (!formData.email.endsWith('@csu.edu.ph')) {
      newErrors.email = 'Please use your CSU email address';
    }
    
    if (!formData.college) {
      newErrors.college = 'Please select a college';
    }
    
    if (!formData.role) {
      newErrors.role = 'Please select a role';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain uppercase, lowercase, and number';
    }
    
    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (confirmPassword !== formData.password) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (!agreedToTerms) {
      showToast('Please agree to the terms and conditions', 'warning');
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0 && agreedToTerms;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      showToast('Please check the form for errors', 'error');
      return;
    }
    
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      showToast('Account created successfully! Please sign in.', 'success');
      onSignUp(formData);
    }, 1500);
  };

  const handleInputChange = (field: keyof SignUpData, value: string) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: undefined });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8F5F0] via-white to-[#F7F7F7] flex items-center justify-center p-4 overflow-y-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-2xl my-8"
      >
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Header with Branding */}
          <div className="relative bg-gradient-to-br from-[#0A3D2E] via-[#0D3B2E] to-[#0F4935] text-white p-8 text-center overflow-hidden">
            {/* Back Button */}
            <button
              onClick={onBackToLanding}
              className="absolute top-6 left-6 flex items-center gap-2 text-white/80 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm">Back</span>
            </button>

            {/* Decorative Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-64 h-64 bg-[#73A38D] rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#F2C94C] rounded-full blur-3xl transform translate-x-1/2 translate-y-1/2" />
            </div>

            {/* Logo and Title */}
            <div className="relative z-10">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="inline-flex items-center justify-center w-16 h-16 bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl mb-4"
              >
                <ShieldCheck className="w-9 h-9 text-[#F2C94C]" />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <h1 className="text-2xl mb-2 text-white">Create Your Account</h1>
                <p className="text-sm text-[#73A38D]">
                  Join the CSU Violation & Ticketing System
                </p>
              </motion.div>
            </div>
          </div>

          {/* Sign Up Form */}
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-[#0D3B2E] mb-2">
                    First Name
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#73A38D]">
                      <User className="w-5 h-5" />
                    </div>
                    <input
                      id="firstName"
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      className={`w-full pl-12 pr-4 py-3 bg-[#F7F7F7] border-2 rounded-xl transition-all duration-200 outline-none ${
                        errors.firstName 
                          ? 'border-red-300 focus:border-red-500 focus:bg-red-50' 
                          : 'border-transparent focus:border-[#73A38D] focus:bg-white'
                      }`}
                      placeholder="Juan"
                    />
                  </div>
                  {errors.firstName && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-1.5 mt-1.5 text-red-600 text-sm"
                    >
                      <AlertCircle className="w-4 h-4" />
                      <span>{errors.firstName}</span>
                    </motion.div>
                  )}
                </div>

                <div>
                  <label htmlFor="lastName" className="block text-[#0D3B2E] mb-2">
                    Last Name
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    className={`w-full px-4 py-3 bg-[#F7F7F7] border-2 rounded-xl transition-all duration-200 outline-none ${
                      errors.lastName 
                        ? 'border-red-300 focus:border-red-500 focus:bg-red-50' 
                        : 'border-transparent focus:border-[#73A38D] focus:bg-white'
                    }`}
                    placeholder="Dela Cruz"
                  />
                  {errors.lastName && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-1.5 mt-1.5 text-red-600 text-sm"
                    >
                      <AlertCircle className="w-4 h-4" />
                      <span>{errors.lastName}</span>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-[#0D3B2E] mb-2">
                  CSU Email Address
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#73A38D]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className={`w-full pl-12 pr-4 py-3 bg-[#F7F7F7] border-2 rounded-xl transition-all duration-200 outline-none ${
                      errors.email 
                        ? 'border-red-300 focus:border-red-500 focus:bg-red-50' 
                        : 'border-transparent focus:border-[#73A38D] focus:bg-white'
                    }`}
                    placeholder="your.name@csu.edu.ph"
                  />
                </div>
                {errors.email && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-1.5 mt-1.5 text-red-600 text-sm"
                  >
                    <AlertCircle className="w-4 h-4" />
                    <span>{errors.email}</span>
                  </motion.div>
                )}
              </div>

              {/* College and Role */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="college" className="block text-[#0D3B2E] mb-2">
                    College
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#73A38D] z-10 pointer-events-none">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <select
                      id="college"
                      value={formData.college}
                      onChange={(e) => handleInputChange('college', e.target.value)}
                      className={`w-full pl-12 pr-4 py-3 bg-[#F7F7F7] border-2 rounded-xl transition-all duration-200 outline-none appearance-none ${
                        errors.college 
                          ? 'border-red-300 focus:border-red-500 focus:bg-red-50' 
                          : 'border-transparent focus:border-[#73A38D] focus:bg-white'
                      }`}
                    >
                      <option value="">Select College</option>
                      {colleges.map(college => (
                        <option key={college} value={college}>{college}</option>
                      ))}
                    </select>
                  </div>
                  {errors.college && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-1.5 mt-1.5 text-red-600 text-sm"
                    >
                      <AlertCircle className="w-4 h-4" />
                      <span>{errors.college}</span>
                    </motion.div>
                  )}
                </div>

                <div>
                  <label htmlFor="role" className="block text-[#0D3B2E] mb-2">
                    Role
                  </label>
                  <select
                    id="role"
                    value={formData.role}
                    onChange={(e) => handleInputChange('role', e.target.value)}
                    className={`w-full px-4 py-3 bg-[#F7F7F7] border-2 rounded-xl transition-all duration-200 outline-none appearance-none ${
                      errors.role 
                        ? 'border-red-300 focus:border-red-500 focus:bg-red-50' 
                        : 'border-transparent focus:border-[#73A38D] focus:bg-white'
                    }`}
                  >
                    <option value="">Select Role</option>
                    {roles.map(role => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                  {errors.role && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-1.5 mt-1.5 text-red-600 text-sm"
                    >
                      <AlertCircle className="w-4 h-4" />
                      <span>{errors.role}</span>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Password Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="password" className="block text-[#0D3B2E] mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#73A38D]">
                      <Lock className="w-5 h-5" />
                    </div>
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      className={`w-full pl-12 pr-12 py-3 bg-[#F7F7F7] border-2 rounded-xl transition-all duration-200 outline-none ${
                        errors.password 
                          ? 'border-red-300 focus:border-red-500 focus:bg-red-50' 
                          : 'border-transparent focus:border-[#73A38D] focus:bg-white'
                      }`}
                      placeholder="Min. 8 characters"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#73A38D] hover:text-[#0D3B2E] transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {errors.password && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-1.5 mt-1.5 text-red-600 text-sm"
                    >
                      <AlertCircle className="w-4 h-4" />
                      <span>{errors.password}</span>
                    </motion.div>
                  )}
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="block text-[#0D3B2E] mb-2">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#73A38D]">
                      <Lock className="w-5 h-5" />
                    </div>
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        if (errors.confirmPassword) {
                          setErrors({ ...errors, confirmPassword: undefined });
                        }
                      }}
                      className={`w-full pl-12 pr-12 py-3 bg-[#F7F7F7] border-2 rounded-xl transition-all duration-200 outline-none ${
                        errors.confirmPassword 
                          ? 'border-red-300 focus:border-red-500 focus:bg-red-50' 
                          : 'border-transparent focus:border-[#73A38D] focus:bg-white'
                      }`}
                      placeholder="Re-enter password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#73A38D] hover:text-[#0D3B2E] transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-1.5 mt-1.5 text-red-600 text-sm"
                    >
                      <AlertCircle className="w-4 h-4" />
                      <span>{errors.confirmPassword}</span>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Terms and Conditions */}
              <div className="flex items-start gap-2">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="w-4 h-4 mt-1 rounded border-2 border-[#73A38D] text-[#0D3B2E] focus:ring-2 focus:ring-[#73A38D] focus:ring-offset-0 transition-all"
                />
                <label htmlFor="terms" className="text-sm text-[#0D3B2E] cursor-pointer">
                  I agree to the{' '}
                  <button type="button" className="text-[#73A38D] hover:underline">
                    Terms and Conditions
                  </button>
                  {' '}and{' '}
                  <button type="button" className="text-[#73A38D] hover:underline">
                    Privacy Policy
                  </button>
                </label>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className={`w-full py-4 rounded-xl text-white transition-all duration-300 shadow-lg ${
                  isLoading
                    ? 'bg-[#73A38D] cursor-not-allowed'
                    : 'bg-gradient-to-r from-[#0A3D2E] to-[#0D3B2E] hover:shadow-xl hover:shadow-[#0D3B2E]/30'
                }`}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Creating Account...</span>
                  </div>
                ) : (
                  'Create Account'
                )}
              </motion.button>
            </form>

            {/* Sign In Link */}
            <div className="mt-6 text-center">
              <p className="text-sm text-[#73A38D]">
                Already have an account?{' '}
                <button
                  onClick={onSignIn}
                  className="text-[#0D3B2E] hover:underline"
                >
                  Sign In
                </button>
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
