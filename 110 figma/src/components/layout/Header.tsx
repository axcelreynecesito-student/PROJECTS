import React from 'react';
import { Bell, Home, ArrowLeft, LogOut, User } from 'lucide-react';

interface HeaderProps {
  title: string;
  subtitle?: string;
  onHomeClick?: () => void;
  onLogout?: () => void;
  userEmail?: string;
}

export function Header({ title, subtitle, onHomeClick, onLogout, userEmail }: HeaderProps) {
  const [showUserMenu, setShowUserMenu] = React.useState(false);

  return (
    <div className="bg-white border-b border-[var(--gray-200)] px-4 sm:px-6 lg:px-8 py-4 sm:py-5 sticky top-0 z-10 shadow-sm">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
          {/* Home Button */}
          {onHomeClick && (
            <button
              onClick={onHomeClick}
              className="flex items-center gap-2 px-3 sm:px-4 py-2 text-[var(--csu-deep-green)] hover:bg-[var(--gray-100)] rounded-xl transition-colors text-sm"
              title="Back to Dashboard"
            >
              <Home className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">Home</span>
            </button>
          )}
          
          <div className="flex-1 sm:flex-none">
            <h1 className="text-[var(--csu-deep-green)] text-lg sm:text-xl lg:text-2xl">{title}</h1>
            {subtitle && <p className="text-[var(--gray-600)] mt-0.5 sm:mt-1 text-xs sm:text-sm">{subtitle}</p>}
          </div>
        </div>
        
        <div className="hidden sm:flex items-center gap-3 sm:gap-4">
          {/* Notifications */}
          <button className="relative p-2 rounded-lg hover:bg-[var(--gray-100)] transition-colors">
            <Bell className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--gray-600)]" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-[var(--danger)] rounded-full"></span>
          </button>
          
          {/* User Profile */}
          {userEmail && (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 px-4 py-2 bg-[var(--csu-mint-tint)] text-[var(--csu-deep-green)] hover:bg-[var(--csu-light-green)]/20 rounded-xl transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--csu-deep-green)] to-[var(--csu-light-green)] flex items-center justify-center text-white">
                  <User className="w-4 h-4" />
                </div>
                <span className="hidden lg:inline max-w-[150px] truncate">{userEmail}</span>
              </button>
              
              {onLogout && showUserMenu && (
                <div className="absolute top-12 right-0 bg-white border border-[var(--gray-200)] rounded-xl shadow-lg overflow-hidden min-w-[200px]">
                  <div className="px-4 py-3 border-b border-[var(--gray-200)]">
                    <p className="text-xs text-[var(--gray-500)]">Signed in as</p>
                    <p className="text-sm text-[var(--csu-deep-green)] truncate">{userEmail}</p>
                  </div>
                  <button
                    onClick={() => {
                      setShowUserMenu(false);
                      onLogout();
                    }}
                    className="w-full flex items-center gap-2 px-4 py-3 text-[var(--gray-700)] hover:bg-[var(--gray-100)] transition-colors text-left"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
