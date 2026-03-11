import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Settings,
  UserCircle,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  CreditCard,
  Briefcase,
  Hammer,
  DollarSign,
  Home,
  Wrench,
  Shield,
  FileText,
} from 'lucide-react';
import { APP_NAME, PARENT_NAV_ITEMS, PROVIDER_NAV_ITEMS, ADMIN_NAV_ITEMS } from '../../utils/constants';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import type { NavItem } from '../../types';

const iconMap: Record<string, React.ElementType> = {
  LayoutDashboard,
  Users,
  Settings,
  UserCircle,
  ClipboardList,
  CreditCard,
  Briefcase,
  Hammer,
  DollarSign,
  FileText,
  Search: Briefcase,
  Calendar: ClipboardList,
};

const NAV_LABEL_KEYS: Record<string, string> = {
  'Dashboard': 'sidebar.dashboard',
  'My Requests': 'sidebar.myRequests',
  'Payments': 'sidebar.payments',
  'Profile': 'sidebar.profile',
  'Settings': 'sidebar.settings',
  'Available Jobs': 'sidebar.availableJobs',
  'Available Requests': 'sidebar.availableRequests',
  'My Jobs': 'sidebar.myJobs',
  'My Sessions': 'sidebar.mySessions',
  'Earnings': 'sidebar.earnings',
  'All Requests': 'sidebar.allRequests',
  'Contracts': 'sidebar.contracts',
  'Users': 'sidebar.users',
  'Find Sessions': 'sidebar.findSessions',
  'Scheduled Sessions': 'sidebar.scheduledSessions',
};

const roleConfig: Record<string, { icon: React.ElementType; color: string; labelKey: string }> = {
  parent: { icon: Home, color: 'bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-400', labelKey: 'sidebar.parent' },
  provider: { icon: Wrench, color: 'bg-accent-100 text-accent-700 dark:bg-accent-900/40 dark:text-accent-400', labelKey: 'sidebar.provider' },
  admin: { icon: Shield, color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-400', labelKey: 'sidebar.admin' },
};

function getNavItems(role?: string): NavItem[] {
  switch (role) {
    case 'provider':
      return PROVIDER_NAV_ITEMS;
    case 'admin':
      return ADMIN_NAV_ITEMS;
    case 'parent':
    default:
      return PARENT_NAV_ITEMS;
  }
}

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export default function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }: SidebarProps) {
  const { user } = useAuth();
  const { t } = useLanguage();
  const navItems = getNavItems(user?.role);
  const role = roleConfig[user?.role || 'parent'] || roleConfig.parent;

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 z-40 h-screen bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700
          transition-all duration-300 ease-in-out flex flex-col
          ${collapsed ? 'w-20' : 'w-64'}
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
        `}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200 dark:border-gray-700">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="text-2xl">🧩</div>
              <span className="text-lg font-bold text-gray-900 dark:text-white">
                {APP_NAME}
              </span>
            </div>
          )}
          {collapsed && (
            <div className="text-2xl mx-auto">🧩</div>
          )}
          <button
            onClick={onToggle}
            className="hidden lg:flex p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400"
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        {/* Role badge */}
        {!collapsed && user && (
          <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
            <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${role.color}`}>
              <role.icon size={12} />
              {t(role.labelKey)}
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = iconMap[item.icon] || LayoutDashboard;
            const translatedLabel = NAV_LABEL_KEYS[item.label] ? t(NAV_LABEL_KEYS[item.label]) : item.label;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onMobileClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150
                  ${
                    isActive
                      ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400 shadow-sm'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-white'
                  }
                  ${collapsed ? 'justify-center' : ''}`
                }
                end={item.path === '/'}
              >
                <Icon size={20} />
                {!collapsed && <span>{translatedLabel}</span>}
              </NavLink>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-gray-200 dark:border-gray-700">
          {!collapsed && (
            <p className="text-xs text-gray-400 dark:text-gray-500 text-center">
              {APP_NAME} v1.0.0
            </p>
          )}
        </div>
      </aside>
    </>
  );
}
