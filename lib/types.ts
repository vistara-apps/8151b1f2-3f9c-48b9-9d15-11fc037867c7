export interface User {
  userId: string;
  farcasterId: string;
  walletAddress: string;
  subscriptionTier: 'free' | 'pro' | 'creator';
  createdAt: Date;
}

export interface Strategy {
  strategyId: string;
  creatorId: string;
  name: string;
  description: string;
  performanceMetrics: PerformanceMetrics;
  riskProfile: RiskProfile;
  createdAt: Date;
  updatedAt: Date;
  creator?: User;
}

export interface PerformanceMetrics {
  sharpeRatio: number;
  winRate: number;
  totalReturn: number;
  maxDrawdown: number;
  volatility: number;
  profitFactor: number;
  averageWin: number;
  averageLoss: number;
}

export interface RiskProfile {
  riskLevel: 'low' | 'medium' | 'high';
  maxDrawdownLimit: number;
  volatilityTarget: number;
  leverageRatio: number;
}

export interface CopiedStrategy {
  copyId: string;
  userId: string;
  strategyId: string;
  allocatedCapital: number;
  riskLimit: number;
  status: 'active' | 'paused' | 'stopped';
  createdAt: Date;
  strategy?: Strategy;
}

export interface TradeLog {
  logId: string;
  strategyId: string;
  userId: string;
  actionType: 'buy' | 'sell' | 'hold';
  symbol: string;
  quantity: number;
  price: number;
  timestamp: Date;
}

export interface TopTrade {
  symbol: string;
  change: number;
  changePercent: number;
  price: number;
  volume: number;
  trend: 'up' | 'down' | 'neutral';
}

export interface ChartData {
  timestamp: number;
  price: number;
  volume: number;
}
