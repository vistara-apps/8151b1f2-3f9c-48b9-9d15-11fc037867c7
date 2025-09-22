export const SUBSCRIPTION_TIERS = {
  FREE: 'free',
  PRO: 'pro',
  CREATOR: 'creator',
} as const;

export const RISK_LEVELS = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
} as const;

export const TRADE_ACTIONS = {
  BUY: 'buy',
  SELL: 'sell',
  HOLD: 'hold',
} as const;

export const STRATEGY_STATUS = {
  ACTIVE: 'active',
  PAUSED: 'paused',
  STOPPED: 'stopped',
} as const;

export const MOCK_STRATEGIES = [
  {
    strategyId: '1',
    creatorId: 'creator1',
    name: 'Crypto Volume',
    description: 'AI-driven volume analysis for crypto markets',
    performanceMetrics: {
      sharpeRatio: 1.65,
      winRate: 83.3,
      totalReturn: 24.5,
      maxDrawdown: -8.2,
      volatility: 12.4,
      profitFactor: 2.1,
      averageWin: 3.2,
      averageLoss: -1.5,
    },
    riskProfile: {
      riskLevel: 'medium' as const,
      maxDrawdownLimit: 15,
      volatilityTarget: 15,
      leverageRatio: 1.5,
    },
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-20'),
  },
  {
    strategyId: '2',
    creatorId: 'creator2',
    name: 'Top MA4',
    description: 'Moving average crossover strategy',
    performanceMetrics: {
      sharpeRatio: 1.97,
      winRate: 76.8,
      totalReturn: 31.6,
      maxDrawdown: -12.1,
      volatility: 18.7,
      profitFactor: 1.8,
      averageWin: 4.1,
      averageLoss: -2.3,
    },
    riskProfile: {
      riskLevel: 'high' as const,
      maxDrawdownLimit: 20,
      volatilityTarget: 20,
      leverageRatio: 2.0,
    },
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-18'),
  },
  {
    strategyId: '3',
    creatorId: 'creator3',
    name: 'Seize Tradoor',
    description: 'Momentum-based trading algorithm',
    performanceMetrics: {
      sharpeRatio: 1.35,
      winRate: 68.9,
      totalReturn: 18.7,
      maxDrawdown: -6.4,
      volatility: 14.2,
      profitFactor: 1.6,
      averageWin: 2.8,
      averageLoss: -1.8,
    },
    riskProfile: {
      riskLevel: 'low' as const,
      maxDrawdownLimit: 10,
      volatilityTarget: 12,
      leverageRatio: 1.2,
    },
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-19'),
  },
  {
    strategyId: '4',
    creatorId: 'creator4',
    name: 'Put Fun Bets',
    description: 'Options-based hedging strategy',
    performanceMetrics: {
      sharpeRatio: 2.63,
      winRate: 91.2,
      totalReturn: 42.8,
      maxDrawdown: -4.7,
      volatility: 8.9,
      profitFactor: 3.2,
      averageWin: 1.9,
      averageLoss: -0.6,
    },
    riskProfile: {
      riskLevel: 'low' as const,
      maxDrawdownLimit: 8,
      volatilityTarget: 10,
      leverageRatio: 1.0,
    },
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-21'),
  },
];

export const MOCK_TOP_TRADES = [
  { symbol: 'AAPL', change: 2.45, changePercent: 1.8, price: 138.45, volume: 2500000, trend: 'up' as const },
  { symbol: 'TSLA', change: -8.32, changePercent: -3.2, price: 251.68, volume: 1800000, trend: 'down' as const },
  { symbol: 'NVDA', change: 15.67, changePercent: 4.1, price: 397.23, volume: 3200000, trend: 'up' as const },
  { symbol: 'BTC', change: 1250.00, changePercent: 2.8, price: 45750.00, volume: 890000, trend: 'up' as const },
];
