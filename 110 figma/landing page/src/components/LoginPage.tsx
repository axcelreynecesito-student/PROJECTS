import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, EyeOff, ShieldCheck, Users, FileText, TrendingUp, Lock, Mail, GraduationCap } from 'lucide-react';

interface LoginPageProps {
  onLogin: (email: string, password: string) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      onLogin(email, password);
      setIsLoading(false);
    }, 1000);
  };

  const features = [
    {
      icon: ShieldCheck,
      title: 'Secure Violation Tracking',
      description: 'Comprehensive tracking and management of student violations with full audit trails'
    },
    {
      icon: Users,
      title: 'Multi-Role Access',
      description: 'Role-based permissions for administrators, faculty, and staff members'
    },
    {
      icon: FileText,
      title: 'Digital Ticketing',
      description: 'Automated ticket generation and processing with appeals management'
    },
    {
      icon: TrendingUp,
      title: 'Real-time Analytics',
      description: 'Live dashboards and insights for data-driven decision making'
    }
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding & Features */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#0D3B2E] via-[#0A3D2E] to-[#073529] relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#73A38D] rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#F2C94C] rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10 flex flex-col justify-between p-12 text-white w-full">
          {/* Logo & Title */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-14 h-14 bg-gradient-to-br from-[#F2C94C] to-[#D4A938] rounded-lg flex items-center justify-center shadow-lg">
                <GraduationCap className="w-8 h-8 text-[#0D3B2E]" />
              </div>
              <div>
                <h1 className="text-white text-2xl">CSU</h1>
                <p className="text-[#73A38D] text-sm">Caraga State University</p>
              </div>
            </div>
            <h2 className="text-white mt-8 text-3xl mb-3">
              Student Violation &<br />Ticketing System
            </h2>
            <p className="text-[#73A38D]">
              Streamlined management of student conduct and disciplinary processes
            </p>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-6 mb-12"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="w-10 h-10 bg-[#F2C94C]/20 rounded-lg flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-[#F2C94C]" />
                  </div>
                  <h3 className="text-white mb-1.5">{feature.title}</h3>
                  <p className="text-[#73A38D] text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-[#73A38D] text-sm"
          >
            © 2024 Caraga State University. All rights reserved.
          </motion.div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 bg-gradient-to-br from-[#F7F7F7] via-white to-[#E8F5F0]">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center mb-8">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#F2C94C] to-[#D4A938] rounded-lg flex items-center justify-center shadow-lg">
                <GraduationCap className="w-7 h-7 text-[#0D3B2E]" />
              </div>
              <div>
                <h1 className="text-[#0D3B2E] text-xl">CSU SVTS</h1>
                <p className="text-[#73A38D] text-xs">Violation System</p>
              </div>
            </div>
          </div>

          {/* Login Card */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
            {/* Header */}
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-[#0D3B2E] to-[#0A3D2E] rounded-xl mb-4 shadow-lg">
                <Lock className="w-7 h-7 text-[#F2C94C]" />
              </div>
              <h2 className="text-[#0D3B2E] mb-2">Welcome Back</h2>
              <p className="text-gray-600">Sign in to access the violation management system</p>
            </div>

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Input */}
              <div>
                <label htmlFor="email" className="block mb-2 text-gray-700">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="w-5 h-5 text-gray-400" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@csu.edu.ph"
                    required
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D3B2E] focus:border-transparent transition-all duration-200"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <label htmlFor="password" className="block mb-2 text-gray-700">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="w-5 h-5 text-gray-400" />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0D3B2E] focus:border-transparent transition-all duration-200"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-200"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-[#0D3B2E] border-gray-300 rounded focus:ring-[#0D3B2E] cursor-pointer"
                  />
                  <span className="ml-2 text-sm text-gray-600">Remember me</span>
                </label>
                <button
                  type="button"
                  className="text-sm text-[#0D3B2E] hover:text-[#0A3D2E] transition-colors duration-200"
                >
                  Forgot password?
                </button>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-[#0D3B2E] to-[#0A3D2E] text-white py-3.5 rounded-xl hover:shadow-lg hover:shadow-[#0D3B2E]/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Signing in...
                  </span>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">Need access?</span>
              </div>
            </div>

            {/* Help Text */}
            <div className="text-center">
              <p className="text-sm text-gray-600">
                Contact your system administrator or the Office of Student Affairs
              </p>
              <p className="text-sm text-[#0D3B2E] mt-2">
                osa@csu.edu.ph
              </p>
            </div>
          </div>

          {/* Demo Credentials Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 bg-[#E8F5F0] border border-[#73A38D]/30 rounded-xl p-4"
          >
            <p className="text-sm text-[#0D3B2E] mb-2">Demo Credentials:</p>
            <div className="text-sm text-gray-700 space-y-1">
              <p>Email: <span className="text-[#0D3B2E]">admin@csu.edu.ph</span></p>
              <p>Password: <span className="text-[#0D3B2E]">demo123</span></p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
