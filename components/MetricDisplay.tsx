'use client';

import { cn } from '../lib/utils';

interface MetricDisplayProps {
  label: string;
  value: string;
  variant?: 'positive' | 'negative' | 'neutral';
  className?: string;
}

export function MetricDisplay({ 
  label, 
  value, 
  variant = 'neutral', 
  className 
}: MetricDisplayProps) {
  const variantClasses = {
    positive: 'text-dark-success',
    negative: 'text-dark-danger',
    neutral: 'text-gray-400',
  };

  return (
    <div className="space-y-1">
      <p className="text-gray-500 text-xs">{label}</p>
      <p className={cn(
        'font-semibold text-sm',
        className || variantClasses[variant]
      )}>
        {value}
      </p>
    </div>
  );
}
