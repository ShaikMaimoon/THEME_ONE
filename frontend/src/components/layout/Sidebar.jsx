import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Clock, 
  CheckSquare, 
  FolderKanban, 
  Building2, 
  Users, 
  UsersRound, 
  BarChart3, 
  Shield, 
  UserCog, 
  Database,
  Contact
} from 'lucide-react';
import { cn } from '../../utils/cn';

const navigationItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/timesheet', icon: Clock, label: 'Track' },
  { path: '/approvals', icon: CheckSquare, label: 'Approvals' },
  { path: '/projects', icon: FolderKanban, label: 'Projects' },
  { path: '/clients', icon: Building2, label: 'Clients' },
  { path: '/contacts', icon: Contact, label: 'Contacts' },
  { path: '/employees', icon: Users, label: 'Employees' },
  { path: '/reports', icon: BarChart3, label: 'Reports' },
];

const adminItems = [
  { path: '/admin/roles', icon: Shield, label: 'Roles' },
  { path: '/admin/users', icon: UserCog, label: 'Users' },
  { path: '/admin/lookups', icon: Database, label: 'Lookups' },
];

const Sidebar = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isAdminExpanded, setIsAdminExpanded] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 h-screen bg-white border-r border-[#E7ECF2] transition-all duration-300 z-40',
        isExpanded ? 'w-60' : 'w-16'
      )}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => {
        setIsExpanded(false);
        setIsAdminExpanded(false);
      }}
    >
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-[#E7ECF2]">
          {isExpanded ? (
            <span className="text-xl font-semibold text-[#1E1E1E]">TimeTracker</span>
          ) : (
            <span className="text-xl font-bold text-[#1E1E1E]">TT</span>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          <div className="space-y-1 px-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors',
                    active
                      ? 'bg-[#1E1E1E] text-white'
                      : 'text-[#5A5A5A] hover:bg-[#F8F9FB]'
                  )}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {isExpanded && (
                    <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Admin Section */}
          <div className="mt-6 pt-6 border-t border-[#E7ECF2]">
            <div className="px-2 space-y-1">
              <button
                onClick={() => setIsAdminExpanded(!isAdminExpanded)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#5A5A5A] hover:bg-[#F8F9FB] transition-colors"
              >
                <UsersRound className="w-5 h-5 flex-shrink-0" />
                {isExpanded && (
                  <span className="text-sm font-medium whitespace-nowrap">Admin</span>
                )}
              </button>
              {isExpanded && isAdminExpanded && (
                <div className="ml-4 space-y-1">
                  {adminItems.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.path);
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        className={cn(
                          'flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sm',
                          active
                            ? 'bg-[#1E1E1E] text-white'
                            : 'text-[#5A5A5A] hover:bg-[#F8F9FB]'
                        )}
                      >
                        <Icon className="w-4 h-4 flex-shrink-0" />
                        <span className="whitespace-nowrap">{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
