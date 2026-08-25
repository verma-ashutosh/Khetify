import React from 'react';
import { useApp } from '../state/AppContext';
import { Sprout, Clock, History, User, LayoutDashboard, IndianRupee, ShieldCheck, Tractor, AlertTriangle } from 'lucide-react';
import { clsx } from 'clsx';

export interface BottomNavProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentPath, onNavigate }) => {
  const { role, bookings, t } = useApp();

  const activeBookingsCount = bookings.filter(
    (b) => !['FARMER_CONFIRMED', 'CANCELLED'].includes(b.status)
  ).length;

  if (role === 'farmer') {
    const navItems = [
      {
        path: '/farmer',
        label: t('nav.bookService'),
        icon: <Sprout className="w-5 h-5" />
      },
      {
        path: '/farmer/tracking',
        label: t('nav.trackJob'),
        icon: <Clock className="w-5 h-5" />,
        badge: activeBookingsCount > 0 ? activeBookingsCount : undefined
      },
      {
        path: '/farmer/past-bookings',
        label: t('nav.history'),
        icon: <History className="w-5 h-5" />
      },
      {
        path: '/farmer/profile',
        label: t('nav.profile'),
        icon: <User className="w-5 h-5" />
      }
    ];

    return (
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-lg">
        <div className="max-w-md mx-auto flex items-center justify-around h-16 px-2">
          {navItems.map((item) => {
            const isActive = currentPath === item.path || (item.path !== '/farmer' && currentPath.startsWith(item.path));
            return (
              <button
                key={item.path}
                onClick={() => onNavigate(item.path)}
                className={clsx(
                  'flex flex-col items-center justify-center flex-1 h-full relative transition-all touch-target',
                  isActive ? 'text-[#36513D] font-bold' : 'text-slate-500 hover:text-slate-800'
                )}
              >
                <div className="relative">
                  {item.icon}
                  {item.badge && (
                    <span className="absolute -top-1 -right-2.5 bg-[#F2A33C] text-[#273C2D] text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center shadow">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className="text-[11px] mt-1 tracking-tight">{item.label}</span>
                {isActive && <span className="absolute bottom-1 w-8 h-1 bg-[#36513D] rounded-full" />}
              </button>
            );
          })}
        </div>
      </nav>
    );
  }

  if (role === 'provider') {
    const navItems = [
      {
        path: '/provider',
        label: 'Requests & Jobs',
        icon: <LayoutDashboard className="w-5 h-5" />,
        badge: activeBookingsCount > 0 ? activeBookingsCount : undefined
      },
      {
        path: '/provider/earnings',
        label: 'Earnings',
        icon: <IndianRupee className="w-5 h-5" />
      }
    ];

    return (
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-lg">
        <div className="max-w-md mx-auto flex items-center justify-around h-16 px-2">
          {navItems.map((item) => {
            const isActive = currentPath === item.path || (item.path !== '/provider' && currentPath.startsWith(item.path));
            return (
              <button
                key={item.path}
                onClick={() => onNavigate(item.path)}
                className={clsx(
                  'flex flex-col items-center justify-center flex-1 h-full relative transition-all touch-target',
                  isActive ? 'text-[#36513D] font-bold' : 'text-slate-500 hover:text-slate-800'
                )}
              >
                <div className="relative">
                  {item.icon}
                  {item.badge && (
                    <span className="absolute -top-1 -right-2.5 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow">
                      {item.badge}
                    </span>
                  )}
                </div>
                <span className="text-[11px] mt-1 tracking-tight">{item.label}</span>
                {isActive && <span className="absolute bottom-1 w-8 h-1 bg-[#36513D] rounded-full" />}
              </button>
            );
          })}
        </div>
      </nav>
    );
  }

  if (role === 'admin') {
    const navItems = [
      {
        path: '/admin',
        label: 'Bookings',
        icon: <LayoutDashboard className="w-5 h-5" />
      },
      {
        path: '/admin/providers',
        label: 'Providers',
        icon: <ShieldCheck className="w-5 h-5" />
      },
      {
        path: '/admin/equipment',
        label: 'Equipment',
        icon: <Tractor className="w-5 h-5" />
      },
      {
        path: '/admin/disputes',
        label: 'Disputes',
        icon: <AlertTriangle className="w-5 h-5" />
      }
    ];

    return (
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-slate-900 text-white border-t border-slate-800 shadow-xl">
        <div className="max-w-xl mx-auto flex items-center justify-around h-16 px-2">
          {navItems.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <button
                key={item.path}
                onClick={() => onNavigate(item.path)}
                className={clsx(
                  'flex flex-col items-center justify-center flex-1 h-full relative transition-all touch-target',
                  isActive ? 'text-[#F2A33C] font-bold' : 'text-slate-400 hover:text-white'
                )}
              >
                {item.icon}
                <span className="text-[10px] sm:text-[11px] mt-1">{item.label}</span>
                {isActive && <span className="absolute bottom-1 w-8 h-1 bg-[#F2A33C] rounded-full" />}
              </button>
            );
          })}
        </div>
      </nav>
    );
  }

  return null;
};
