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
  ShieldCheck
} from 'lucide-react';
import { motion } from 'motion/react';

interface NavigationCard {
  id: string;
  label: string;
  icon: any;
}

interface CardNavigationDashboardProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
  userName?: string;
  userRole?: string;
}

export function CardNavigationDashboard({ 
  activeTab, 
  onNavigate,
  userName = 'Admin User',
  userRole = 'System Administrator'
}: CardNavigationDashboardProps) {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const navigationCards: NavigationCard[] = [
    { 
      id: 'dashboard', 
      label: 'System Overview', 
      icon: LayoutGrid
    },
    { 
      id: 'violations', 
      label: 'Violations', 
      icon: ShieldAlert
    },
    { 
      id: 'tickets', 
      label: 'Tickets', 
      icon: Ticket
    },
    { 
      id: 'appeals', 
      label: 'Appeals', 
      icon: MessageCircle
    },
    { 
      id: 'sanctions', 
      label: 'Sanctions', 
      icon: Scale
    },
    { 
      id: 'users', 
      label: 'Users', 
      icon: Users
    },
    { 
      id: 'colleges', 
      label: 'Colleges', 
      icon: Building
    },
    { 
      id: 'students', 
      label: 'Students', 
      icon: GraduationCap
    },
    { 
      id: 'violation-types', 
      label: 'Violation Types', 
      icon: ListChecks
    }
  ];

  const handleCardClick = (cardId: string) => {
    onNavigate(cardId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header Section with Logo */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mb-16"
        >
          {/* CSU Logo/Branding */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-16 h-16 bg-[var(--csu-deep-green)] rounded-2xl flex items-center justify-center shadow-lg">
              <ShieldCheck className="w-10 h-10 text-[var(--csu-gold)]" />
            </div>
            <div className="text-left">
              <h1 className="text-[var(--csu-deep-green)] leading-tight">CSU Violation System</h1>
              <p className="text-[var(--csu-light-green)]">Ticketing & Management</p>
            </div>
          </div>

          {/* Welcome Message */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-5"
          >
            <h2 className="text-[var(--gray-900)] mb-2">
              Welcome back, {userName}
            </h2>
            <p className="text-[var(--gray-600)]">{userRole}</p>
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-24 h-1 bg-[var(--csu-gold)] mx-auto rounded-full"
          />
        </motion.div>

        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mb-12 text-center"
        >
          <h2 className="text-[var(--csu-deep-green)] mb-2">System Modules</h2>
          <p className="text-[var(--gray-600)]">Select a module to begin</p>
        </motion.div>

        {/* Navigation Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-7 mb-16 max-w-6xl mx-auto px-2 sm:px-0">
          {navigationCards.map((card, index) => {
            const Icon = card.icon;
            const isActive = activeTab === card.id;
            const isHovered = hoveredCard === card.id;
            
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.5, 
                  delay: 0.45 + (index * 0.05),
                  ease: [0.25, 0.1, 0.25, 1]
                }}
                onMouseEnter={() => setHoveredCard(card.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="w-full"
              >
                <button
                  onClick={() => handleCardClick(card.id)}
                  className={`
                    relative w-full h-[170px]
                    bg-white rounded-xl
                    shadow-[0_2px_8px_rgba(0,0,0,0.08)]
                    p-6
                    flex flex-col items-center justify-center
                    border-b-4
                    transition-all duration-200 ease-out
                    ${isActive 
                      ? 'border-[var(--csu-gold)] bg-gradient-to-br from-white to-[#F2C94C]/5' 
                      : 'border-transparent'
                    }
                    ${isHovered && !isActive
                      ? 'border-[var(--csu-gold)] shadow-[0_8px_24px_rgba(0,0,0,0.12)] scale-[1.04]'
                      : ''
                    }
                  `}
                >
                  {/* Icon */}
                  <div className="mb-5">
                    <Icon 
                      className={`w-12 h-12 transition-all duration-200 ${
                        isActive 
                          ? 'text-[var(--csu-deep-green)]' 
                          : isHovered 
                            ? 'text-[var(--csu-light-green)]' 
                            : 'text-[var(--csu-deep-green)]'
                      }`}
                      strokeWidth={1.5}
                    />
                  </div>

                  {/* Label */}
                  <h3 className="text-[var(--csu-deep-green)] text-center leading-tight px-2">
                    {card.label}
                  </h3>

                  {/* Active Indicator Dot */}
                  {isActive && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3 }}
                      className="absolute top-4 right-4 w-2.5 h-2.5 bg-[var(--csu-gold)] rounded-full shadow-sm"
                    />
                  )}
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center pt-8 border-t border-[var(--gray-200)]"
        >
          <p className="text-sm text-[var(--gray-500)] mb-2">
            Caraga State University
          </p>
          <p className="text-xs text-[var(--gray-400)]">
            Violation & Ticketing Management System
          </p>
        </motion.div>
      </div>
    </div>
  );
}
