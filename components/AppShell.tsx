'use client';

import { ReactNode } from 'react';
import { Navigation } from './Navigation';

interface AppShellProps {
  children: ReactNode;
  variant?: 'default' | 'compact';
}

export function AppShell({ children, variant = 'default' }: AppShellProps) {
  return (
    <div className="min-h-screen bg-dark-bg">
      <div className={`mx-auto ${variant === 'compact' ? 'max-w-md' : 'max-w-md'} px-4 py-4`}>
        <main className="space-y-6">
          {children}
        </main>
        <Navigation />
      </div>
    </div>
  );
}
