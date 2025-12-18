import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Bell, FileText, BarChart3, Users, Clock, CheckCircle, ArrowRight, Shield, Zap, Lock } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onSignIn: () => void;
}

export function LandingPage({ onGetStarted, onSignIn }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-white overflow-y-auto">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-lg border-b border-[#E8F5F0] z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#0A3D2E] to-[#0D3B2E] rounded-xl flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-[#F2C94C]" />
              </div>
              <div>
                <h3 className="text-[#0D3B2E]">CSU</h3>
                <p className="text-xs text-[#73A38D]">Violation System</p>
              </div>
            </div>
            <button
              onClick={onSignIn}
              className="px-6 py-2.5 text-[#0D3B2E] hover:bg-[#E8F5F0] rounded-xl transition-colors"
            >
              Sign In
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#E8F5F0] via-white to-[#F7F7F7] overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 overflow-hidden opacity-30">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#73A38D] rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#F2C94C] rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-lg mb-8"
            >
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm text-[#0D3B2E]">Now Live at Caraga State University</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl text-[#0D3B2E] mb-6"
            >
              Student Violation &<br />
              <span className="text-[#73A38D]">Ticketing System</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-[#73A38D] mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              A comprehensive platform for managing student conduct, violations, and disciplinary processes with transparency, efficiency, and fairness.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <button
                onClick={onGetStarted}
                className="group px-8 py-4 bg-gradient-to-r from-[#0A3D2E] to-[#0D3B2E] text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
              >
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-white text-[#0D3B2E] rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-[#E8F5F0]"
              >
                Learn More
              </button>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto"
          >
            {[
              { label: 'Active Users', value: '500+', icon: Users },
              { label: 'Violations Tracked', value: '1,200+', icon: FileText },
              { label: 'Response Time', value: '<2min', icon: Clock }
            ].map((stat, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg text-center">
                <stat.icon className="w-8 h-8 text-[#73A38D] mx-auto mb-3" />
                <div className="text-3xl text-[#0D3B2E] mb-1">{stat.value}</div>
                <div className="text-sm text-[#73A38D]">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl text-[#0D3B2E] mb-4">Powerful Features</h2>
            <p className="text-xl text-[#73A38D] max-w-2xl mx-auto">
              Everything you need to manage student violations efficiently and transparently
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: 'Violation Management',
                description: 'Record, track, and manage student violations with detailed documentation and categorization.',
                color: 'from-emerald-500 to-teal-600'
              },
              {
                icon: FileText,
                title: 'Ticket Issuance',
                description: 'Generate and manage violation tickets with automated workflows and due date tracking.',
                color: 'from-blue-500 to-cyan-600'
              },
              {
                icon: Bell,
                title: 'Real-time Alerts',
                description: 'Get instant notifications for new violations, appeals, and important updates.',
                color: 'from-amber-500 to-orange-600'
              },
              {
                icon: BarChart3,
                title: 'Analytics Dashboard',
                description: 'Visualize trends, patterns, and statistics with comprehensive reporting tools.',
                color: 'from-purple-500 to-pink-600'
              },
              {
                icon: Users,
                title: 'Appeals Processing',
                description: 'Streamlined appeal submission and review workflow with transparent decision tracking.',
                color: 'from-rose-500 to-red-600'
              },
              {
                icon: Lock,
                title: 'Secure & Private',
                description: 'Role-based access control and encrypted data storage for maximum security.',
                color: 'from-slate-600 to-gray-700'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-gradient-to-br from-white to-[#F7F7F7] rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-[#E8F5F0]"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl text-[#0D3B2E] mb-3">{feature.title}</h3>
                <p className="text-[#73A38D] leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#E8F5F0] to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl text-[#0D3B2E] mb-4">How It Works</h2>
            <p className="text-xl text-[#73A38D] max-w-2xl mx-auto">
              Simple, efficient workflow from violation to resolution
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Report Violation', description: 'Staff records violation with details and evidence' },
              { step: '02', title: 'Generate Ticket', description: 'System automatically creates violation ticket' },
              { step: '03', title: 'Student Review', description: 'Student receives notification and can file appeal' },
              { step: '04', title: 'Resolution', description: 'Appeal reviewed and final decision documented' }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="text-5xl text-[#F2C94C] opacity-20 mb-4">{step.step}</div>
                  <h3 className="text-xl text-[#0D3B2E] mb-2">{step.title}</h3>
                  <p className="text-[#73A38D]">{step.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                    <ArrowRight className="w-6 h-6 text-[#73A38D]" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl sm:text-5xl text-[#0D3B2E] mb-6">
                Why Choose Our System?
              </h2>
              <p className="text-xl text-[#73A38D] mb-8">
                Built specifically for Caraga State University to modernize student conduct management.
              </p>
              <div className="space-y-4">
                {[
                  'Transparent and fair disciplinary process',
                  'Automated workflows save time and reduce errors',
                  'Complete audit trail for accountability',
                  'Mobile-friendly access anywhere, anytime',
                  'Comprehensive reporting and analytics',
                  'Secure data storage with role-based access'
                ].map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-lg text-[#0D3B2E]">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: Shield, label: 'Secure', value: '100%' },
                { icon: Zap, label: 'Fast', value: '<2min' },
                { icon: Users, label: 'Users', value: '500+' },
                { icon: BarChart3, label: 'Uptime', value: '99.9%' }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-[#0A3D2E] to-[#0D3B2E] rounded-2xl p-6 text-center text-white"
                >
                  <item.icon className="w-10 h-10 mx-auto mb-3 text-[#F2C94C]" />
                  <div className="text-3xl mb-1">{item.value}</div>
                  <div className="text-sm text-[#73A38D]">{item.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#0A3D2E] via-[#0D3B2E] to-[#0F4935] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#73A38D] rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#F2C94C] rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl mb-6">Ready to Get Started?</h2>
            <p className="text-xl text-[#73A38D] mb-10 max-w-2xl mx-auto">
              Join hundreds of CSU staff and administrators using our platform to manage student conduct more effectively.
            </p>
            <button
              onClick={onGetStarted}
              className="group px-10 py-5 bg-[#F2C94C] text-[#0D3B2E] rounded-xl shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center gap-2 mx-auto"
            >
              <span className="text-lg">Create Your Account</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-[#E8F5F0] py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#0A3D2E] to-[#0D3B2E] rounded-xl flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-[#F2C94C]" />
              </div>
              <div>
                <h4 className="text-[#0D3B2E]">CSU Violation System</h4>
                <p className="text-sm text-[#73A38D]">© 2025 Caraga State University</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <a href="mailto:support@csu.edu.ph" className="text-sm text-[#73A38D] hover:text-[#0D3B2E] transition-colors">
                Support
              </a>
              <button onClick={onSignIn} className="text-sm text-[#73A38D] hover:text-[#0D3B2E] transition-colors">
                Sign In
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
