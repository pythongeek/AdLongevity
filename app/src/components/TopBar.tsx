import { useLocation } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { Search, Bell, ChevronRight, Sparkles } from 'lucide-react';
import { useState } from 'react';

const breadcrumbMap: Record<string, string> = {
  '/dashboard': 'Home',
  '/dashboard/products': 'Winning Products',
  '/dashboard/create-listing': 'Create Listing',
  '/dashboard/analytics': 'Analytics',
  '/dashboard/ai-chat': 'AI Assistant',
  '/dashboard/pipeline': 'Pipeline',
  '/dashboard/settings': 'Settings',
};

export default function TopBar() {
  const location = useLocation();
  const { user, sidebarCollapsed } = useAuthStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  const getBreadcrumbs = () => {
    const path = location.pathname;
    if (path.startsWith('/dashboard/products/') && path !== '/dashboard/products') {
      return ['Home', 'Winning Products', 'Product Detail'];
    }
    const segments = path.split('/').filter(Boolean);
    const crumbs: string[] = [];
    let currentPath = '';
    for (const segment of segments) {
      currentPath += `/${segment}`;
      if (breadcrumbMap[currentPath]) {
        crumbs.push(breadcrumbMap[currentPath]);
      }
    }
    return crumbs.length > 0 ? crumbs : ['Home'];
  };

  const breadcrumbs = getBreadcrumbs();
  const leftOffset = sidebarCollapsed ? '72px' : '260px';

  return (
    <header 
      className="fixed top-0 right-0 h-16 z-40 flex items-center justify-between px-6 bg-[rgba(10,10,11,0.85)] backdrop-blur-xl border-b border-[#27272A]"
      style={{ left: leftOffset }}
    >
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm">
        {breadcrumbs.map((crumb, idx) => (
          <div key={idx} className="flex items-center gap-2">
            {idx > 0 && <ChevronRight className="w-4 h-4 text-[#A0A0A5]" />}
            <span className={idx === breadcrumbs.length - 1 ? 'text-white font-medium' : 'text-[#A0A0A5]'}>
              {crumb}
            </span>
          </div>
        ))}
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        {/* Global Search */}
        <div className="relative">
          {showSearch ? (
            <div className="flex items-center bg-[#141415] border border-[#27272A] rounded-lg overflow-hidden">
              <Search className="w-4 h-4 text-[#A0A0A5] ml-3" />
              <input
                type="text"
                placeholder="Search products, niches..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent px-3 py-2 text-sm text-white placeholder-[#A0A0A5] outline-none w-64"
                autoFocus
                onBlur={() => { if (!searchQuery) setShowSearch(false); }}
              />
            </div>
          ) : (
            <button
              onClick={() => setShowSearch(true)}
              className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-[#27272A] transition-colors"
            >
              <Search className="w-4 h-4 text-[#A0A0A5]" />
            </button>
          )}
        </div>

        {/* AI Badge (Pro) */}
        {user?.role === 'pro' && (
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#C4A77D]/10 border border-[#C4A77D]/20 rounded-lg">
            <Sparkles className="w-3.5 h-3.5 text-[#C4A77D]" />
            <span className="text-xs font-medium text-[#C4A77D]">Pro</span>
          </div>
        )}

        {/* Notifications */}
        <button className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-[#27272A] transition-colors relative">
          <Bell className="w-4 h-4 text-[#A0A0A5]" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#2DD4A0] rounded-full" />
        </button>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-[#2DD4A0] flex items-center justify-center text-xs font-bold text-[#0A0A0B] cursor-pointer hover:ring-2 hover:ring-[#2DD4A0]/50 transition-all">
          {user?.fullName?.charAt(0) || 'U'}
        </div>
      </div>
    </header>
  );
}
