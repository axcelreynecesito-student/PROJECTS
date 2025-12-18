import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Lock, Mail, Eye, EyeOff, AlertCircle } from 'lucide-react';

interface LoginPageProps {
  onLogin: (email: string, password: string) => void;
  showToast: (message: string, type: 'success' | 'error' | 'warning' | 'info') => void;
}

export function LoginPage({ onLogin, showToast }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors: { email?: string; password?: string } = {};
    
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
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
      
      // For demo purposes, accept any valid email/password
      if (email && password) {
        showToast('Login successful! Welcome back.', 'success');
        onLogin(email, password);
      } else {
        showToast('Invalid email or password', 'error');
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8F5F0] via-white to-[#F7F7F7] flex items-center justify-center p-4 overflow-y-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md my-8"
      >
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Header with Branding */}
          <div className="relative bg-gradient-to-br from-[#0A3D2E] via-[#0D3B2E] to-[#0F4935] text-white p-8 sm:p-10 text-center overflow-hidden">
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
                className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl mb-4"
              >
                <ShieldCheck className="w-11 h-11 text-[#F2C94C]" />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                <h1 className="text-2xl sm:text-3xl mb-2 text-white">Caraga State University</h1>
                <div className="w-12 h-1 bg-[#F2C94C] mx-auto mb-4 rounded-full" />
                <h2 className="text-lg sm:text-xl mb-2 text-[#E8F5F0]">Student Violation & Ticketing System</h2>
                <p className="text-sm text-[#73A38D]">
                  Sign in to access the system
                </p>
              </motion.div>
            </div>
          </div>

          {/* Login Form */}
          <div className="p-8 sm:p-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-[#0D3B2E] mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#73A38D]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    className={`w-full pl-12 pr-4 py-3.5 bg-[#F7F7F7] border-2 rounded-xl transition-all duration-200 outline-none ${
                      errors.email 
                        ? 'border-red-300 focus:border-red-500 focus:bg-red-50' 
                        : 'border-transparent focus:border-[#73A38D] focus:bg-white'
                    }`}
                    placeholder="your.email@csu.edu.ph"
                  />
                </div>
                {errors.email && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-1.5 mt-2 text-red-600 text-sm"
                  >
                    <AlertCircle className="w-4 h-4" />
                    <span>{errors.email}</span>
                  </motion.div>
                )}
              </div>

              {/* Password Field */}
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
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors({ ...errors, password: undefined });
                    }}
                    className={`w-full pl-12 pr-12 py-3.5 bg-[#F7F7F7] border-2 rounded-xl transition-all duration-200 outline-none ${
                      errors.password 
                        ? 'border-red-300 focus:border-red-500 focus:bg-red-50' 
                        : 'border-transparent focus:border-[#73A38D] focus:bg-white'
                    }`}
                    placeholder="Enter your password"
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
                    className="flex items-center gap-1.5 mt-2 text-red-600 text-sm"
                  >
                    <AlertCircle className="w-4 h-4" />
                    <span>{errors.password}</span>
                  </motion.div>
                )}
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-2 border-[#73A38D] text-[#0D3B2E] focus:ring-2 focus:ring-[#73A38D] focus:ring-offset-0 transition-all"
                  />
                  <span className="text-sm text-[#0D3B2E] group-hover:text-[#73A38D] transition-colors">
                    Remember me
                  </span>
                </label>
                <button
                  type="button"
                  className="text-sm text-[#73A38D] hover:text-[#0D3B2E] transition-colors"
                  onClick={() => showToast('Password reset feature coming soon', 'info')}
                >
                  Forgot password?
                </button>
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
                    <span>Signing in...</span>
                  </div>
                ) : (
                  'Sign In'
                )}
              </motion.button>
            </form>

            {/* Footer */}
            <div className="mt-8 pt-6 border-t border-[#E8F5F0]">
              <p className="text-center text-sm text-[#73A38D]">
                Need help? Contact{' '}
                <a href="mailto:support@csu.edu.ph" className="text-[#0D3B2E] hover:underline">
                  support@csu.edu.ph
                </a>
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
