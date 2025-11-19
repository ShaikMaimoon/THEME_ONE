import React from 'react';
import { Bell, User, LogOut } from 'lucide-react';
import { Button } from '../ui/button';

const TopNav = () => {
  return (
    <header className="fixed top-0 left-16 right-0 h-16 bg-white border-b border-[#E7ECF2] z-30">
      <div className="h-full px-6 flex items-center justify-end gap-4">
        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-5 h-5 text-[#5A5A5A]" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </Button>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-4 border-l border-[#E7ECF2]">
          <div className="text-right">
            <div className="text-sm font-medium text-[#1E1E1E]">Vijay Kumar</div>
            <div className="text-xs text-[#7A7A7A]">Super Admin</div>
          </div>
          <div className="w-9 h-9 rounded-full bg-[#1E1E1E] flex items-center justify-center text-white text-sm font-semibold">
            VK
          </div>
          <Button variant="ghost" size="icon" className="ml-2">
            <LogOut className="w-5 h-5 text-[#5A5A5A]" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default TopNav;
