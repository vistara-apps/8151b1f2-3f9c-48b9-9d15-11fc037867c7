'use client';

import { useState } from 'react';
import { MOCK_STRATEGIES } from '../lib/constants';
import { StrategyCard } from './StrategyCard';
import { Strategy } from '../lib/types';

export function StrategyLeaderboard() {
  const [strategies] = useState<Strategy[]>(MOCK_STRATEGIES);

  return (
    <div className="space-y-4 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-white font-semibold text-lg">Top Performers</h2>
        <button className="text-dark-accent text-sm font-medium">View All</button>
      </div>

      <div className="space-y-3">
        {strategies.map((strategy, index) => (
          <StrategyCard 
            key={strategy.strategyId} 
            strategy={strategy} 
            rank={index + 1}
            variant="list-item"
          />
        ))}
      </div>
    </div>
  );
}
