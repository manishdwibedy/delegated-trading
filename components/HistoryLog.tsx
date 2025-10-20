
import React from 'react';
import type { PerformanceRecord } from '../types';
import { ArrowUpIcon, ArrowDownIcon } from './icons';

interface HistoryLogProps {
  records: PerformanceRecord[];
}

const HistoryLog: React.FC<HistoryLogProps> = ({ records }) => {
  if (records.length === 0) {
    return <p className="text-gray-400 text-center py-4">No performance records yet.</p>;
  }
  
  // Display records in reverse chronological order
  const reversedRecords = [...records].reverse();

  return (
    <div className="max-h-[300px] overflow-y-auto pr-2">
      <ul className="space-y-3">
        {reversedRecords.map((record) => {
          const isGain = record.netPnl >= 0;
          return (
            <li key={record.txHash} className="bg-gray-900/50 rounded-md p-3 border border-gray-700">
              <div className="flex justify-between items-center">
                <div>
                  <p className={`font-semibold ${isGain ? 'text-green-400' : 'text-red-400'} flex items-center`}>
                    {isGain ? <ArrowUpIcon className="w-4 h-4 mr-1" /> : <ArrowDownIcon className="w-4 h-4 mr-1" />}
                    PnL: {record.netPnl.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                  </p>
                  <p className="text-sm text-gray-300">
                    New TVL: {record.tvl.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400 font-mono">
                    {new Date(record.timestamp).toLocaleString()}
                  </p>
                  <a 
                    href="#" 
                    onClick={(e) => e.preventDefault()}
                    className="text-xs text-cyan-400 hover:text-cyan-300 font-mono"
                    title={record.txHash}
                  >
                    Tx: {record.txHash.substring(0, 6)}...{record.txHash.substring(record.txHash.length - 4)}
                  </a>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default HistoryLog;
