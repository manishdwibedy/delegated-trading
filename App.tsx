
import React from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <Dashboard />
      </main>
      <footer className="text-center py-4 text-gray-500 text-sm">
        <p>V1.0 Hackathon MVP - This is a frontend simulation. No real assets are involved.</p>
      </footer>
    </div>
  );
};

export default App;
