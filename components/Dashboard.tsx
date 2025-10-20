
import React, { useState, useEffect } from 'react';
import type { Wallet, PerformanceRecord } from '../types';
import { approveDelegation, simulateTradeAndRecord } from '../services/mockTradingService';
import { getMarketCommentary } from '../services/geminiService';
import WalletCard from './WalletCard';
import PerformanceChart from './PerformanceChart';
import HistoryLog from './HistoryLog';
import { LoadingSpinner, InfoIcon, SparklesIcon } from './icons';

const MANAGER_ADDRESS = "0xAb5801a7D398351b8bE11C439e05C5B3259aeC9B"; // Mock Manager Address

const Dashboard: React.FC = () => {
  const [clientWallet, setClientWallet] = useState<Wallet>({
    address: "0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045", // Mock Client Address
    balance: 1000000,
  });
  const [delegatedAmount, setDelegatedAmount] = useState<number>(10000);
  const [allowance, setAllowance] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [performanceHistory, setPerformanceHistory] = useState<PerformanceRecord[]>([]);
  const [marketCommentary, setMarketCommentary] = useState<string>('');

  const handleDelegationAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Allow empty string to clear input, otherwise parse as float
    setDelegatedAmount(value === '' ? 0 : parseFloat(value));
  };

  const handleApprove = async () => {
    if (delegatedAmount <= 0) {
      setError("Delegation amount must be greater than zero.");
      return;
    }
    if (delegatedAmount > clientWallet.balance) {
      setError("Delegation amount cannot exceed your wallet balance.");
      return;
    }
    
    setIsLoading(true);
    setError(null);
    try {
      await approveDelegation(delegatedAmount);
      setAllowance(delegatedAmount);
    } catch (e: any) {
      setError(e.message || "An unknown error occurred while approving the delegation.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSimulate = async () => {
    if (allowance === 0) {
      setError("You must delegate funds (approve) before simulating a trade.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setMarketCommentary('');

    try {
      const result = await simulateTradeAndRecord(clientWallet, MANAGER_ADDRESS, allowance);
      setPerformanceHistory(prev => [...prev, result.newRecord]);
      setClientWallet(prev => ({ ...prev, balance: result.updatedClientBalance }));
      
      const commentary = await getMarketCommentary(result.newRecord.netPnl, result.newRecord.tvl);
      setMarketCommentary(commentary);

    } catch (e: any) {
      setError(e.message || "An unknown error occurred during the trade simulation.");
    } finally {
      setIsLoading(false);
    }
  };
  
  const initialTVL = performanceHistory.length > 0 ? performanceHistory[0].tvl - performanceHistory[0].netPnl : allowance > 0 ? allowance : delegatedAmount;

  return (
    <div className="space-y-8">
      {/* Top Section: Wallets & Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <WalletCard title="Your Client Wallet" address={clientWallet.address} balance={clientWallet.balance} token="MUSD" />
        <WalletCard title="Delegated To Manager" address={MANAGER_ADDRESS} balance={allowance} token="MUSD" isManager />
        
        {/* Actions Card */}
        <div className="bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-700 space-y-4">
          <h3 className="text-lg font-semibold text-white">Step 1: Delegate Funds</h3>
          <p className="text-sm text-gray-400">
            Approve an amount for the manager to trade with. This is non-custodial; funds remain in your wallet until traded.
          </p>
          <div className="flex flex-col gap-2">
            <label htmlFor="delegation-amount" className="text-sm font-medium text-gray-300">Amount to Delegate (MUSD)</label>
            <input 
              id="delegation-amount"
              type="number"
              value={delegatedAmount}
              onChange={handleDelegationAmountChange}
              className="bg-gray-900 border border-gray-600 rounded-md px-3 py-2 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
              placeholder="e.g., 10000"
            />
          </div>
          <button 
            onClick={handleApprove}
            disabled={isLoading || delegatedAmount <= 0}
            className="w-full bg-cyan-600 hover:bg-cyan-700 disabled:bg-gray-600 text-white font-bold py-2 px-4 rounded-md transition-all flex items-center justify-center"
          >
            {isLoading && allowance === 0 ? <LoadingSpinner/> : 'Approve Delegation'}
          </button>
        </div>
      </div>

      {/* Simulation & Info Section */}
       {allowance > 0 && (
         <div className="bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-700 space-y-4">
            <h3 className="text-lg font-semibold text-white">Step 2: Simulate & Record</h3>
            <p className="text-sm text-gray-400">
              Trigger the off-chain engine to simulate a trade and record its performance on-chain. The manager has an allowance of <span className="font-bold text-cyan-400">{allowance.toLocaleString()} MUSD</span>.
            </p>
            <button 
              onClick={handleSimulate}
              disabled={isLoading}
              className="w-full md:w-auto bg-violet-600 hover:bg-violet-700 disabled:bg-gray-600 text-white font-bold py-2 px-4 rounded-md transition-all flex items-center justify-center gap-2"
            >
              {isLoading ? <LoadingSpinner /> : <SparklesIcon />}
              Simulate Trade & Record Performance
            </button>
         </div>
       )}

      {error && (
        <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg flex items-center gap-3">
          <InfoIcon className="w-5 h-5"/>
          <span className="font-medium">{error}</span>
        </div>
      )}

      {/* Bottom Section: Performance Data */}
      {performanceHistory.length > 0 && (
        <div className="space-y-8">
            {/* AI Commentary */}
            {marketCommentary && (
              <div className="bg-gray-800/50 border border-violet-500/30 rounded-lg p-6 shadow-lg">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-violet-300 mb-2">
                  <SparklesIcon className="w-5 h-5"/>
                  Gemini Market Commentary
                </h3>
                <p className="text-gray-300 italic">
                  {marketCommentary}
                </p>
              </div>
            )}
            
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                {/* Chart */}
                <div className="bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-700">
                    <h3 className="text-lg font-semibold text-white mb-4">Performance (TVL)</h3>
                    <PerformanceChart data={performanceHistory} initialTVL={initialTVL} />
                </div>

                {/* History Log */}
                <div className="bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-700">
                    <h3 className="text-lg font-semibold text-white mb-4">Performance History</h3>
                    <HistoryLog records={performanceHistory} />
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
