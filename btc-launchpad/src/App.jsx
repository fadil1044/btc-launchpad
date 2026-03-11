import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { WalletProvider } from './contexts/WalletContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Launch from './pages/Launch';
import Tokens from './pages/Tokens';

export default function App() {
  return (
    <WalletProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-dark text-white">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/launch" element={<Launch />} />
              <Route path="/tokens" element={<Tokens />} />
            </Routes>
          </main>
          <footer className="border-t border-border mt-16 py-8 text-center text-muted text-sm">
            <p>BTC Launchpad — Built on Bitcoin L1 with OP_NET · <a href="https://opnet.org" target="_blank" rel="noopener noreferrer" className="text-btc hover:underline">opnet.org</a></p>
          </footer>
        </div>
      </BrowserRouter>
    </WalletProvider>
  );
}
