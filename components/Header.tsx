
import React from 'react';
import { LogoIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-10">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <LogoIcon className="w-8 h-8 text-cyan-400" />
          <h1 className="text-xl md:text-2xl font-bold text-white">
            Delegated Trading Platform
          </h1>
        </div>
        <span className="text-sm font-semibold text-cyan-400 border border-cyan-400/50 rounded-full px-3 py-1">
          PoC v1.0
        </span>
      </div>
    </header>
  );
};

export default Header;
