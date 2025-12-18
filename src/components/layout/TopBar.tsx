import { Bell, Search } from 'lucide-react';

interface TopBarProps {
  title: string;
  userName?: string;
  userRole?: string;
}

export function TopBar({ title, userName = 'Admin User', userRole = 'Administrator' }: TopBarProps) {
  return (
    <div className="h-16 bg-white border-b border-[#EFEFEF] flex items-center justify-between px-8">
      <div>
        <h1 className="text-[#1A1A1A]">{title}</h1>
      </div>

      <div className="flex items-center gap-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 border border-[#EFEFEF] rounded-lg bg-[#F9F9F9] focus:outline-none focus:ring-2 focus:ring-[#73A38D] w-64"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg hover:bg-[#F9F9F9] transition-colors">
          <Bell className="w-5 h-5 text-[#1A1A1A]" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-[#EF4444] rounded-full"></span>
        </button>

        {/* User */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#73A38D] flex items-center justify-center">
            <span className="text-white">{userName.charAt(0)}</span>
          </div>
          <div>
            <p className="text-sm text-[#1A1A1A]">{userName}</p>
            <p className="text-xs text-gray-500">{userRole}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
