import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { Coins } from 'lucide-react';

import Dashboard from './pages/Dashboard';
import CoinDetails from './pages/CoinDetails';

const Navbar = () => {
  return (
    <nav className="glass border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <Coins className="text-blue-500 w-8 h-8"/>
            <Link to="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
              CryptoTrack
            </Link>
          </div>
          <div className="flex space-x-4 items-center">
            <Link to="/" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">Dashboard</Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      <Navbar />
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/coin/:id" element={<CoinDetails />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
