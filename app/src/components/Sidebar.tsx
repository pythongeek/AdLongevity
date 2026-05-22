import { useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import {
  Home,
  ShoppingBag,
  PlusCircle,
  BarChart3,
  Sparkles,
  Layers,
  Settings,
  Menu,
  X,
  LogOut,
  Zap,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { icon: Home, label: 'Home', path: '/dashboard' },
  { icon: ShoppingBag, label: 'Products', path: '/dashboard/products' },
  { icon: PlusCircle, label: 'Create Listing', path: '/dashboard/create-listing' },
  { icon: BarChart3, label: 'Analytics', path: '/dashboard/analytics' },
  { icon: Sparkles, label: 'AI Chat', path: '/dashboard/ai-chat' },
  { icon: Layers, label: 'Pipeline', path: '/dashboard/pipeline' },
];

const bottomItems = [
  { icon: Settings, label: 'Settings', path: '/dashboard/settings' },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { sidebarCollapsed, toggleSidebar, logout, user } = useAuthStore();
  const isActive = (path: string) => location.pathname === path;

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 h-screen bg-[#0A0A0B] border-r border-[#27272A] flex flex-col z-50 transition-all duration-300',
        sidebarCollapsed ? 'w-[72px]' : 'w-[260px]'
      )}
    >
      {/* Logo Area */}
      <div className="h-16 flex items-center px-4 border-b border-[#27272A]">
        {sidebarCollapsed ? (
          <button onClick={toggleSidebar} className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-[#27272A] transition-colors">
            <Menu className="w-5 h-5 text-white" />
          </button>
        ) : (
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#2DD4A0] rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-[#0A0A0B]" />
              </div>
              <span className="text-lg font-bold tracking-tight">AdLongevity</span>
            </div>
            <button onClick={toggleSidebar} className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-[#27272A] transition-colors">
              <X className="w-4 h-4 text-[#A0A0A5]" />
            </button>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const active = isActive(item.path);
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative',
                active
                  ? 'bg-[#27272A] text-white'
                  : 'text-[#A0A0A5] hover:bg-[#1A1A1C] hover:text-white'
              )}
            >
              <item.icon className={cn('w-5 h-5 flex-shrink-0', active && 'text-[#2DD4A0]')} />
              {!sidebarCollapsed && (
                <span className="text-sm font-medium">{item.label}</span>
              )}
              {sidebarCollapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-[#27272A] text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50">
                  {item.label}
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="py-3 px-2 space-y-1 border-t border-[#27272A]">
        {bottomItems.map((item) => {
          const active = isActive(item.path);
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative',
                active
                  ? 'bg-[#27272A] text-white'
                  : 'text-[#A0A0A5] hover:bg-[#1A1A1C] hover:text-white'
              )}
            >
              <item.icon className={cn('w-5 h-5 flex-shrink-0', active && 'text-[#2DD4A0]')} />
              {!sidebarCollapsed && <span className="text-sm font-medium">{item.label}</span>}
              {sidebarCollapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-[#27272A] text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50">
                  {item.label}
                </div>
              )}
            </button>
          );
        })}

        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#A0A0A5] hover:bg-[#1A1A1C] hover:text-[#FF4D4D] transition-all duration-200 group relative"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!sidebarCollapsed && <span className="text-sm font-medium">Logout</span>}
          {sidebarCollapsed && (
            <div className="absolute left-full ml-2 px-2 py-1 bg-[#27272A] text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50">
              Logout
            </div>
          )}
        </button>

        {/* User Profile */}
        {!sidebarCollapsed && user && (
          <div className="mt-3 px-3 py-3 rounded-lg bg-[#141415] border border-[#27272A]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#2DD4A0] flex items-center justify-center text-xs font-bold text-[#0A0A0B]">
                {user.fullName?.charAt(0) || 'U'}
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-medium truncate">{user.fullName}</p>
                <p className="text-xs text-[#A0A0A5] capitalize">{user.role} Plan</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
