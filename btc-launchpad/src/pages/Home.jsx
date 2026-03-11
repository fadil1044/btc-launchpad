import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Shield, Zap, ArrowRight, Coins, Users, TrendingUp } from 'lucide-react';
import { useWalletCtx } from '../contexts/WalletContext';

const STATS = [
  { label: 'Tokens Launched', value: '1,240' },
  { label: 'Total Raised', value: '$4.2M' },
  { label: 'Active Users', value: '8,900' },
];

const FEATURES = [
  { icon: Zap, title: 'Instant Launch', desc: 'Deploy your OP-20 token on Bitcoin L1 in under 2 minutes.' },
  { icon: Shield, title: 'Fully On-Chain', desc: 'Smart contracts secured by Bitcoin proof-of-work. No sidechains.' },
  { icon: Coins, title: 'Custom Tokenomics', desc: 'Set your own name, symbol, supply, and decimals.' },
];

export default function Home() {
  const { isConnected, connect } = useWalletCtx();

  return (
    <div className="max-w-6xl mx-auto px-4 py-16 space-y-24">
      {/* Hero */}
      <div className="text-center space-y-6">
        <div className="inline-flex items-center gap-2 bg-btc/10 border border-btc/20 rounded-full px-4 py-1.5 text-btc text-sm font-medium">
          <Zap size={13} />
          Powered by OP_NET — Bitcoin L1
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-white leading-tight">
          Launch Your Token<br />
          <span className="text-btc">on Bitcoin.</span>
        </h1>
        <p className="text-muted text-xl max-w-xl mx-auto leading-relaxed">
          The first token launchpad built on Bitcoin L1. No ETH. No Solana. Real Bitcoin. Real smart contracts.
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link to="/launch"
            className="flex items-center gap-2 bg-btc hover:bg-btc/90 text-black font-bold px-8 py-4 rounded-xl text-lg transition-all hover:shadow-xl hover:shadow-btc/20">
            <Rocket size={20} />
            Launch a Token
          </Link>
          {!isConnected && (
            <button onClick={connect}
              className="flex items-center gap-2 bg-card border border-border hover:border-btc/40 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all">
              Connect Wallet
              <ArrowRight size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {STATS.map(s => (
          <div key={s.label} className="bg-card border border-border rounded-2xl p-6 text-center">
            <p className="text-3xl font-black text-white">{s.value}</p>
            <p className="text-muted text-sm mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-6">
        {FEATURES.map(f => {
          const Icon = f.icon;
          return (
            <div key={f.title} className="bg-card border border-border rounded-2xl p-6 space-y-4 hover:border-btc/30 transition-colors">
              <div className="w-12 h-12 bg-btc/10 border border-btc/20 rounded-xl flex items-center justify-center">
                <Icon size={22} className="text-btc" />
              </div>
              <h3 className="font-bold text-white text-lg">{f.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{f.desc}</p>
            </div>
          );
        })}
      </div>

      {/* CTA */}
      <div className="bg-card border border-btc/20 rounded-3xl p-10 text-center space-y-4">
        <h2 className="text-3xl font-black text-white">Ready to launch?</h2>
        <p className="text-muted">Connect your OP_WALLET and create your token in minutes.</p>
        <Link to="/launch"
          className="inline-flex items-center gap-2 bg-btc hover:bg-btc/90 text-black font-bold px-8 py-4 rounded-xl transition-all hover:shadow-xl hover:shadow-btc/20">
          <Rocket size={18} />
          Start Now
        </Link>
      </div>
    </div>
  );
}
