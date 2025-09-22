import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatCurrency(value: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatPercentage(value: number, decimals = 2): string {
  return `${value >= 0 ? '+' : ''}${value.toFixed(decimals)}%`;
}

export function formatNumber(value: number, decimals = 2): string {
  if (value >= 1e9) {
    return `${(value / 1e9).toFixed(decimals)}B`;
  }
  if (value >= 1e6) {
    return `${(value / 1e6).toFixed(decimals)}M`;
  }
  if (value >= 1e3) {
    return `${(value / 1e3).toFixed(decimals)}K`;
  }
  return value.toFixed(decimals);
}

export function getRiskColor(riskLevel: string): string {
  switch (riskLevel) {
    case 'low':
      return 'text-dark-success';
    case 'medium':
      return 'text-dark-warning';
    case 'high':
      return 'text-dark-danger';
    default:
      return 'text-gray-400';
  }
}

export function getPerformanceColor(value: number): string {
  if (value > 0) return 'text-dark-success';
  if (value < 0) return 'text-dark-danger';
  return 'text-gray-400';
}

export function generateMockChartData(days = 30): Array<{ timestamp: number; price: number; volume: number }> {
  const data = [];
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;
  let basePrice = 100;

  for (let i = days; i >= 0; i--) {
    const timestamp = now - (i * dayMs);
    const volatility = 0.02;
    const change = (Math.random() - 0.5) * volatility;
    basePrice = Math.max(basePrice * (1 + change), 1);
    
    data.push({
      timestamp,
      price: basePrice,
      volume: Math.random() * 1000000,
    });
  }

  return data;
}
