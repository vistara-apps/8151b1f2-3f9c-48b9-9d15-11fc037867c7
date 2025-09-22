'use client';

import { MOCK_TOP_TRADES } from '../lib/constants';
import { formatCurrency, formatPercentage, getPerformanceColor } from '../lib/utils';
import { TrendingUp, TrendingDown } from 'lucide-react';

export function TopTrades() {
  return (
    <div className="space-y-4">
      <h2 className="text-white font-semibold text-lg">Top Trades</h2>
      
      <div className="grid grid-cols-2 gap-3">
        {MOCK_TOP_TRADES.map((trade) => (
          <div key={trade.symbol} className="strategy-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${
                  trade.trend === 'up' ? 'bg-dark-success' : 'bg-dark-danger'
                }`} />
                <span className="text-white font-medium text-sm">{trade.symbol}</span>
              </div>
              {trade.trend === 'up' ? (
                <TrendingUp size={16} className="text-dark-success" />
              ) : (
                <TrendingDown size={16} className="text-dark-danger" />
              )}
            </div>
            
            <div className="space-y-1">
              <p className="text-gray-400 text-xs">
                {trade.symbol === 'BTC' ? 'Bitcoin' : 
                 trade.symbol === 'AAPL' ? 'Apple Inc.' :
                 trade.symbol === 'TSLA' ? 'Tesla Inc.' : 'NVIDIA Corp.'}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-white font-semibold text-sm">
                  {formatCurrency(trade.price)}
                </span>
                <span className={`text-xs font-medium ${getPerformanceColor(trade.changePercent)}`}>
                  {formatPercentage(trade.changePercent)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
