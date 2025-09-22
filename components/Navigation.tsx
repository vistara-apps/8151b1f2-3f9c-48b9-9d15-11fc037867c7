'use client';

import { Home, Search, TrendingUp, User, BarChart3 } from 'lucide-react';

export function Navigation() {
  const navItems = [
    { icon: Home, label: 'Home', active: true },
    { icon: Search, label: 'Search', active: false },
    { icon: TrendingUp, label: 'Discover', active: false },
    { icon: BarChart3, label: 'Portfolio', active: false },
    { icon: User, label: 'Profile', active: false },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-dark-surface border-t border-gray-800">
      <div className="max-w-md mx-auto px-4">
        <div className="flex justify-around py-2">
          {navItems.map(({ icon: Icon, label, active }) => (
            <button
              key={label}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors duration-200 ${
                active 
                  ? 'text-dark-accent bg-dark-accent/10' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Icon size={20} />
              <span className="text-xs mt-1">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
