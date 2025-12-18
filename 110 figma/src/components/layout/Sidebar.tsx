import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  Building2, 
  AlertTriangle, 
  FileText, 
  MessageSquare, 
  Scale,
  ShieldAlert,
  LogOut
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'System Overview', icon: LayoutDashboard },
    { id: 'violations', label: 'Violations', icon: AlertTriangle },
    { id: 'tickets', label: 'Tickets', icon: FileText },
    { id: 'appeals', label: 'Appeals', icon: MessageSquare },
    { id: 'sanctions', label: 'Sanctions', icon: Scale },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'colleges', label: 'Colleges', icon: Building2 },
    { id: 'students', label: 'Students', icon: GraduationCap },
    { id: 'violation-types', label: 'Violation Types', icon: ShieldAlert }
  ];

  return (
    <div className="w-64 h-screen bg-[var(--csu-deep-green)] text-white flex flex-col fixed left-0 top-0">
      {/* Logo/Header */}
      <div className="px-6 py-6 border-b border-white border-opacity-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[var(--csu-gold)] rounded-lg flex items-center justify-center">
            <ShieldAlert className="w-6 h-6 text-[var(--csu-deep-green)]" />
          </div>
          <div>
            <h2 className="text-white">CSU Violation</h2>
            <p className="text-xs text-[var(--csu-light-green)]">Ticketing System</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onTabChange(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-[var(--csu-gold)] text-[var(--csu-deep-green)]'
                      : 'text-white hover:bg-white hover:bg-opacity-10'
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Info */}
      <div className="px-3 py-4 border-t border-white border-opacity-20">
        <div className="px-4 py-3 rounded-lg bg-white bg-opacity-10">
          <p className="text-sm">Admin User</p>
          <p className="text-xs text-[var(--csu-light-green)]">admin@csu.edu.ph</p>
        </div>
        <button className="w-full flex items-center gap-3 px-4 py-3 mt-2 rounded-lg text-white hover:bg-white hover:bg-opacity-10 transition-all duration-200">
          <LogOut className="w-5 h-5" />
          <span className="text-sm">Logout</span>
        </button>
      </div>
    </div>
  );
}
