import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Rocket } from 'lucide-react';

const TOKENS = [
  { symbol: 'MOTO', name: 'Motoswap Token', supply: '100,000,000', holders: 1240, deployer: 'bc1p...3f4g', age: '2d ago' },
  { symbol: 'ORDI', name: 'Ordinals Token', supply: '21,000,000', holders: 8920, deployer: 'bc1p...7k2m', age: '5d ago' },
  { symbol: 'BCAT', name: 'Bitcoin Cat', supply: '1,000,000,000', holders: 340, deployer: 'bc1p...9x1z', age: '1d ago' },
  { symbol: 'SATX', name: 'Satoshi X', supply: '2,100,000', holders: 560, deployer: 'bc1p...4w8q', age: '3d ago' },
  { symbol: 'WBTC', name: 'Wrapped BTC', supply: '500,000', holders: 2100, deployer: 'bc1p...6r2p', age: '7d ago' },
  { symbol: 'PILL', name: 'PILL Token', supply: '10,000,000', holders: 990, deployer: 'bc1p...1t5v', age: '4d ago' },
];

export default function Tokens() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-8">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-4xl font-black text-white">Explore Tokens</h1>
          <p className="text-muted mt-2">OP-20 tokens launched on Bitcoin L1</p>
        </div>
        <Link to="/launch"
          className="flex items-center gap-2 bg-btc hover:bg-btc/90 text-black font-bold px-5 py-3 rounded-xl transition-all">
          <Rocket size={16} />
          Launch Token
        </Link>
      </div>

      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="grid grid-cols-5 gap-4 px-6 py-3 border-b border-border">
          {['Token', 'Supply', 'Holders', 'Deployer', 'Age'].map(h => (
            <p key={h} className="text-xs text-muted font-medium uppercase tracking-wider">{h}</p>
          ))}
        </div>
        {TOKENS.map((t, i) => (
          <div key={t.symbol}
            className={`grid grid-cols-5 gap-4 px-6 py-4 items-center hover:bg-border/20 transition-colors ${i < TOKENS.length - 1 ? 'border-b border-border/50' : ''}`}>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-btc/10 border border-btc/20 flex items-center justify-center">
                <span className="text-btc font-black text-xs">{t.symbol.slice(0, 2)}</span>
              </div>
              <div>
                <p className="font-bold text-white text-sm">{t.symbol}</p>
                <p className="text-muted text-xs">{t.name}</p>
              </div>
            </div>
            <p className="font-mono text-sm text-white">{t.supply}</p>
            <div className="flex items-center gap-1.5">
              <TrendingUp size={12} className="text-green-400" />
              <p className="text-white text-sm">{t.holders.toLocaleString()}</p>
            </div>
            <p className="font-mono text-xs text-muted">{t.deployer}</p>
            <p className="text-muted text-xs">{t.age}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
