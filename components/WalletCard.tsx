
import React from 'react';
import { WalletIcon, ManagerIcon } from './icons';

interface WalletCardProps {
  title: string;
  address: string;
  balance: number;
  token: string;
  isManager?: boolean;
}

const WalletCard: React.FC<WalletCardProps> = ({ title, address, balance, token, isManager = false }) => {
  const formattedAddress = `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;

  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-700">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        {isManager ? <ManagerIcon className="w-6 h-6 text-violet-400" /> : <WalletIcon className="w-6 h-6 text-cyan-400" />}
      </div>
      <div className="space-y-3">
        <div>
          <p className="text-sm text-gray-400">Address</p>
          <p className="text-sm font-mono text-gray-300 break-all">{formattedAddress}</p>
        </div>
        <div>
          <p className="text-sm text-gray-400">{isManager ? 'Allowance' : 'Balance'}</p>
          <p className="text-2xl font-bold text-white">
            {balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            <span className="text-lg font-medium text-gray-400 ml-2">{token}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default WalletCard;
