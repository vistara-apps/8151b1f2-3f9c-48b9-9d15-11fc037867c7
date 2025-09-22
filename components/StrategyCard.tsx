'use client';

import { Strategy } from '../lib/types';
import { formatPercentage, getRiskColor, getPerformanceColor } from '../lib/utils';
import { CopyButton } from './CopyButton';
import { MetricDisplay } from './MetricDisplay';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StrategyCardProps {
  strategy: Strategy;
  rank?: number;
  variant?: 'list-item' | 'detail';
}

export function StrategyCard({ strategy, rank, variant = 'list-item' }: StrategyCardProps) {
  const { performanceMetrics, riskProfile } = strategy;
  
  const getTrendIcon = (value: number) => {
    if (value > 0) return <TrendingUp size={16} className="text-dark-success" />;
    if (value < 0) return <TrendingDown size={16} className="text-dark-danger" />;
    return <Minus size={16} className="text-gray-400" />;
  };

  if (variant === 'detail') {
    return (
      <div className="strategy-card space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-white font-semibold text-lg">{strategy.name}</h3>
            <p className="text-gray-400 text-sm">{strategy.description}</p>
          </div>
          <div className="flex items-center space-x-2">
            {getTrendIcon(performanceMetrics.totalReturn)}
            <span className={`font-semibold ${getPerformanceColor(performanceMetrics.totalReturn)}`}>
              {formatPercentage(performanceMetrics.totalReturn)}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <MetricDisplay
            label="Sharpe Ratio"
            value={performanceMetrics.sharpeRatio.toFixed(2)}
            variant="neutral"
          />
          <MetricDisplay
            label="Win Rate"
            value={`${performanceMetrics.winRate.toFixed(1)}%`}
            variant={performanceMetrics.winRate > 70 ? 'positive' : 'neutral'}
          />
          <MetricDisplay
            label="Max Drawdown"
            value={formatPercentage(performanceMetrics.maxDrawdown)}
            variant="negative"
          />
          <MetricDisplay
            label="Risk Level"
            value={riskProfile.riskLevel.toUpperCase()}
            variant="neutral"
            className={getRiskColor(riskProfile.riskLevel)}
          />
        </div>

        <CopyButton strategy={strategy} variant="primary" />
      </div>
    );
  }

  return (
    <div className="strategy-card">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          {rank && (
            <div className="w-6 h-6 rounded-full bg-dark-accent flex items-center justify-center">
              <span className="text-white text-xs font-bold">{rank}</span>
            </div>
          )}
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
            <span className="text-white text-xs font-bold">
              {strategy.name.charAt(0)}
            </span>
          </div>
          <div>
            <h3 className="text-white font-medium text-sm">{strategy.name}</h3>
            <p className="text-gray-400 text-xs">
              {strategy.riskProfile.riskLevel} risk
            </p>
          </div>
        </div>
        
        <div className="text-right">
          <div className="flex items-center space-x-1">
            {getTrendIcon(performanceMetrics.totalReturn)}
            <span className={`font-semibold text-sm ${getPerformanceColor(performanceMetrics.totalReturn)}`}>
              {formatPercentage(performanceMetrics.totalReturn)}
            </span>
          </div>
          <p className="text-gray-400 text-xs">
            {formatPercentage(performanceMetrics.sharpeRatio)} Sharpe
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex space-x-4 text-xs">
          <span className="text-gray-400">
            Win: <span className="text-dark-success">{performanceMetrics.winRate.toFixed(0)}%</span>
          </span>
          <span className="text-gray-400">
            DD: <span className="text-dark-danger">{formatPercentage(performanceMetrics.maxDrawdown)}</span>
          </span>
        </div>
        
        <CopyButton strategy={strategy} variant="secondary" size="sm" />
      </div>
    </div>
  );
}
