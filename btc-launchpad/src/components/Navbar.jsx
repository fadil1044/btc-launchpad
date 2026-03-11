import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Wallet, LogOut, Copy, CheckCheck } from 'lucide-react';
import { useWalletCtx } from '../contexts/WalletContext';

export default function Navbar() {
  const { isConnected, address, connect, disconnect, isConnecting, installed } = useWalletCtx();
  const [copied, setCopied] = useState(false);
  const location = useLocation();

  const short = address ? `${address.slice(0, 6)}...${address.slice(-4)}` : '';

  const copy = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const links = [
    { to: '/', label: 'Home' },
    { to: '/launch', label: 'Launch Token' },
    { to: '/tokens', label: 'Explore' },
  ];

  return (
    <nav className="border-b border-border bg-dark/95 backdrop-blur sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-btc rounded-lg flex items-center justify-center font-mono font-bold text-black text-sm">₿</div>
          <span className="font-sans font-bold text-white text-lg">BTC<span className="text-btc">Launch</span></span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <Link key={l.to} to={l.to}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${location.pathname === l.to ? 'text-btc bg-btc/10' : 'text-muted hover:text-white'}`}>
              {l.label}
            </Link>
          ))}
        </div>

        <div>
          {isConnected ? (
            <div className="flex items-center gap-2">
              <button onClick={copy} className="flex items-center gap-2 bg-card border border-border rounded-xl px-3 py-2 text-sm font-mono text-white hover:border-btc/40 transition-colors">
                <div className="w-2 h-2 rounded-full bg-green-400" />
                {short}
                {copied ? <CheckCheck size={12} className="text-green-400" /> : <Copy size={12} className="text-muted" />}
              </button>
              <button onClick={disconnect} className="p-2 rounded-xl border border-border text-muted hover:text-red-400 hover:border-red-400/30 transition-colors">
                <LogOut size={15} />
              </button>
            </div>
          ) : (
            <button onClick={connect} disabled={isConnecting}
              className="flex items-center gap-2 bg-btc hover:bg-btc/90 disabled:opacity-50 text-black font-bold px-4 py-2 rounded-xl text-sm transition-all">
              <Wallet size={15} />
              {isConnecting ? 'Connecting...' : 'Connect Wallet'}
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
