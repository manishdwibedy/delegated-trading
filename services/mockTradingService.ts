import type { PerformanceRecord, TradeSimulationResult, Wallet } from '../types';

// This file simulates the FastAPI backend and blockchain interaction.

let mockAllowance = 0;
let performanceRecordId = 0;

export const checkAllowance = async (clientAddress: string, managerAddress: string): Promise<number> => {
  console.log(`Checking allowance for manager ${managerAddress} from client ${clientAddress}`);
  // Simulate a slight delay for network request
  await new Promise(resolve => setTimeout(resolve, 200));
  return mockAllowance;
};

export const approveDelegation = async (amount: number): Promise<boolean> => {
  console.log(`Approving delegation of ${amount} MUSD`);
  await new Promise(resolve => setTimeout(resolve, 500));
  mockAllowance = amount;
  return true;
};

export const simulateTradeAndRecord = async (
  clientWallet: Wallet,
  managerAddress: string,
  delegatedAmount: number
): Promise<TradeSimulationResult> => {
  console.log(`Simulating trade for client ${clientWallet.address} with delegated amount ${delegatedAmount}`);

  // 1. Check allowance (as the FastAPI backend would)
  const currentAllowance = await checkAllowance(clientWallet.address, managerAddress);
  if (currentAllowance < delegatedAmount) {
    throw new Error("Manager does not have sufficient allowance from the client.");
  }
  
  // 2. Simulate trade logic (random return between -5% and +8% for more variance)
  const tradeReturnPercent = Math.random() * 13 - 5; // -5.0 to +8.0
  const netPnl = delegatedAmount * (tradeReturnPercent / 100);
  const newTvl = delegatedAmount + netPnl;

  // 3. Simulate on-chain recording
  await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate transaction confirmation
  
  performanceRecordId++;
  const newRecord: PerformanceRecord = {
    id: performanceRecordId,
    manager: managerAddress,
    netPnl: netPnl,
    tvl: newTvl,
    timestamp: Date.now(),
    txHash: `0x${[...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`
  };

  // The client's main wallet balance is only affected by the PnL
  const updatedClientBalance = clientWallet.balance + netPnl;

  // In a real scenario, the delegated funds would be transferred out first.
  // Here we simplify to just show the net effect on the original wallet.

  console.log("Simulation complete. New Record:", newRecord);

  return {
    newRecord,
    updatedClientBalance
  };
};