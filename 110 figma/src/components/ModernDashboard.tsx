import React, { useState } from 'react';
import { 
  LayoutGrid, 
  Users, 
  GraduationCap, 
  Building, 
  ListChecks, 
  ShieldAlert, 
  Ticket, 
  MessageCircle, 
  Scale,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';

interface NavigationCard {
  id: string;
  label: string;
  subtitle: string;
  icon: any;
  gradient: string;
  iconColor: string;
}

interface ModernDashboardProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
  userName?: string;
  userRole?: string;
}

export function ModernDashboard({ 
  activeTab, 
  onNavigate,
  userName = 'Admin User',
  userRole = 'System Administrator'
}: ModernDashboardProps) {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const navigationCards: NavigationCard[] = [
    { 
      id: 'dashboard', 
      label: 'System Overview', 
      subtitle: 'Violation & ticketing summary',
      icon: LayoutGrid,
      gradient: 'from-white to-[#E8F5F0]',
      iconColor: '#0A3D2E'
    },
    { 
      id: 'violations', 
      label: 'Violations', 
      subtitle: 'Track infractions',
      icon: ShieldAlert,
      gradient: 'from-white to-[#E8F5F0]',
      iconColor: '#0A3D2E'
    },
    { 
      id: 'tickets', 
      label: 'Tickets', 
      subtitle: 'Issued tickets',
      icon: Ticket,
      gradient: 'from-white to-[#E8F5F0]',
      iconColor: '#0A3D2E'
    },
    { 
      id: 'appeals', 
      label: 'Appeals', 
      subtitle: 'Review requests',
      icon: MessageCircle,
      gradient: 'from-white to-[#E8F5F0]',
      iconColor: '#0A3D2E'
    },
    { 
      id: 'sanctions', 
      label: 'Sanctions', 
      subtitle: 'Disciplinary actions',
      icon: Scale,
      gradient: 'from-white to-[#E8F5F0]',
      iconColor: '#0A3D2E'
    },
    { 
      id: 'users', 
      label: 'Users', 
      subtitle: 'Manage staff & admins',
      icon: Users,
      gradient: 'from-white to-[#E8F5F0]',
      iconColor: '#0A3D2E'
    },
    { 
      id: 'colleges', 
      label: 'Colleges', 
      subtitle: 'Manage departments',
      icon: Building,
      gradient: 'from-white to-[#E8F5F0]',
      iconColor: '#0A3D2E'
    },
    { 
      id: 'students', 
      label: 'Students', 
      subtitle: 'Student records',
      icon: GraduationCap,
      gradient: 'from-white to-[#E8F5F0]',
      iconColor: '#0A3D2E'
    },
    { 
      id: 'violation-types', 
      label: 'Violation Types', 
      subtitle: 'Define categories',
      icon: ListChecks,
      gradient: 'from-white to-[#E8F5F0]',
      iconColor: '#0A3D2E'
    }
  ];

  const handleCardClick = (cardId: string) => {
    onNavigate(cardId);
  };

  return (
    <div className="min-h-screen">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-8 sm:mb-16"
        >
          {/* CSU Logo/Branding */}
          <div className="flex flex-col items-center sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6 mb-6 sm:mb-8">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-[#0A3D2E] to-[#0D3B2E] rounded-2xl flex items-center justify-center shadow-lg shadow-[#0A3D2E]/20">
                <ShieldCheck className="w-7 h-7 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-[#F2C94C]" strokeWidth={2} />
              </div>
              <div className="text-center sm:text-left">
                <h1 className="text-[#0A3D2E] leading-tight text-lg sm:text-xl lg:text-2xl">CSU Violation System</h1>
                <p className="text-[#73A38D] text-xs sm:text-sm lg:text-base">Ticketing & Management</p>
              </div>
            </div>

            {/* User Info Badge */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-2xl px-4 sm:px-5 py-2.5 sm:py-3 shadow-md border border-[var(--gray-200)]"
            >
              <div className="text-center sm:text-right">
                <p className="text-xs sm:text-sm text-[var(--gray-900)]">{userName}</p>
                <p className="text-[10px] sm:text-xs text-[var(--gray-500)]">{userRole}</p>
              </div>
            </motion.div>
          </div>

          {/* Section Title */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center sm:text-left"
          >
            <h2 className="text-[#0A3D2E] mb-1 sm:mb-2 text-xl sm:text-2xl">System Modules</h2>
            <p className="text-[var(--gray-600)] text-sm sm:text-base">Select a module to manage</p>
          </motion.div>
        </motion.div>

        {/* Navigation Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 mb-12 sm:mb-16">
          {navigationCards.map((card, index) => {
            const Icon = card.icon;
            const isActive = activeTab === card.id;
            const isHovered = hoveredCard === card.id;
            
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.5, 
                  delay: 0.4 + (index * 0.05),
                  ease: [0.25, 0.1, 0.25, 1]
                }}
                onMouseEnter={() => setHoveredCard(card.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="w-full"
              >
                <button
                  onClick={() => handleCardClick(card.id)}
                  className={`
                    relative w-full h-[160px] sm:h-[180px]
                    bg-gradient-to-br ${card.gradient}
                    rounded-2xl
                    shadow-[0_4px_16px_rgba(0,0,0,0.06)]
                    p-5 sm:p-6
                    flex flex-col items-start justify-between
                    border border-[var(--gray-200)]
                    transition-all duration-300 ease-out
                    overflow-hidden
                    group
                    ${isActive 
                      ? 'ring-2 ring-[#F2C94C] ring-offset-2' 
                      : ''
                    }
                    ${isHovered && !isActive
                      ? 'shadow-[0_12px_32px_rgba(10,61,46,0.15)] scale-[1.03] -translate-y-1'
                      : ''
                    }
                  `}
                >
                  {/* Background Gradient Overlay on Hover */}
                  <div className={`
                    absolute inset-0 bg-gradient-to-br from-[#0A3D2E]/0 to-[#0A3D2E]/5
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300
                  `} />

                  {/* Content */}
                  <div className="relative z-10 w-full">
                    {/* Icon */}
                    <div className={`
                      w-12 h-12 sm:w-14 sm:h-14 rounded-xl 
                      bg-gradient-to-br from-white to-[#E8F5F0]
                      flex items-center justify-center
                      shadow-sm
                      transition-all duration-300
                      ${isHovered ? 'scale-110 shadow-md' : ''}
                    `}>
                      <Icon 
                        className="w-6 h-6 sm:w-7 sm:h-7 transition-colors duration-300"
                        style={{ 
                          color: isHovered ? '#73A38D' : card.iconColor 
                        }}
                        strokeWidth={1.8}
                      />
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className="relative z-10 w-full">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-[#0A3D2E] text-left leading-tight text-base sm:text-lg">
                        {card.label}
                      </h3>
                      <ArrowRight 
                        className={`
                          w-4 h-4 sm:w-5 sm:h-5 text-[#73A38D] 
                          transition-all duration-300
                          ${isHovered ? 'translate-x-1 opacity-100' : 'opacity-0'}
                        `}
                        strokeWidth={2}
                      />
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--gray-600)] text-left">
                      {card.subtitle}
                    </p>
                  </div>

                  {/* Active Indicator */}
                  {isActive && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ duration: 0.4, type: 'spring' }}
                      className="absolute top-3 right-3 sm:top-4 sm:right-4 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-[#F2C94C] rounded-full shadow-md"
                    />
                  )}

                  {/* Bottom Accent Line */}
                  <div className={`
                    absolute bottom-0 left-0 right-0 h-1
                    bg-gradient-to-r from-[#F2C94C] to-[#0A3D2E]
                    transform origin-left transition-transform duration-300
                    ${isHovered ? 'scale-x-100' : 'scale-x-0'}
                  `} />
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="text-center pt-6 sm:pt-8 border-t border-[var(--gray-200)]"
        >
          <p className="text-xs sm:text-sm text-[var(--gray-500)] mb-1 sm:mb-2">
            Caraga State University
          </p>
          <p className="text-[10px] sm:text-xs text-[var(--gray-400)]">
            Violation & Ticketing Management System &copy; 2025
          </p>
        </motion.div>
      </div>
    </div>
  );
}
