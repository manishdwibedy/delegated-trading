
export interface Wallet {
  address: string;
  balance: number;
}

export interface PerformanceRecord {
  id: number;
  manager: string;
  netPnl: number;
  tvl: number;
  timestamp: number;
  txHash: string;
}

export interface TradeSimulationResult {
  newRecord: PerformanceRecord;
  updatedClientBalance: number;
}
