'use client';

import { useMiniKit } from '@coinbase/minikit';
import { Avatar, Name } from '@coinbase/onchainkit/identity';
import { Wallet, ConnectWallet } from '@coinbase/onchainkit/wallet';
import { Search, Bell } from 'lucide-react';

export function UserProfile() {
  const { user } = useMiniKit();

  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
          {user?.displayName ? (
            <Avatar address={user.displayName} />
          ) : (
            <span className="text-white font-semibold text-sm">AI</span>
          )}
        </div>
        <div>
          <p className="text-gray-400 text-sm">Profiles</p>
          <h1 className="text-white font-semibold">
            {user?.displayName ? (
              <Name address={user.displayName} />
            ) : (
              'AI-Elite Trading'
            )}
          </h1>
          <p className="text-gray-500 text-xs">Dexter Farcaster</p>
        </div>
      </div>
      
      <div className="flex items-center space-x-3">
        <div className="bg-dark-success text-white px-3 py-1 rounded-full text-sm font-medium">
          $330
        </div>
        <button className="p-2 rounded-full bg-dark-surface">
          <Search size={20} className="text-gray-400" />
        </button>
        <button className="p-2 rounded-full bg-dark-surface">
          <Bell size={20} className="text-gray-400" />
        </button>
      </div>
    </div>
  );
}
