import React, { useState } from 'react';
import { Rocket, CheckCircle, AlertCircle, Loader, Info } from 'lucide-react';
import { useWalletCtx } from '../contexts/WalletContext';
import { Link } from 'react-router-dom';

const LAUNCHPAD_CONTRACT = 'bcrt1p0000000000000000000000000000000000000000000000000000000000';

export default function Launch() {
  const { isConnected, address, connect, signTx } = useWalletCtx();

  const [form, setForm] = useState({
    name: '',
    symbol: '',
    supply: '',
    decimals: '8',
    description: '',
  });
  const [txState, setTxState] = useState('idle'); // idle | signing | success | error
  const [errorMsg, setErrorMsg] = useState('');
  const [txHash, setTxHash] = useState('');

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const valid = form.name && form.symbol && form.supply && parseInt(form.supply) > 0;

  const handleLaunch = async () => {
    if (!valid) return;
    setTxState('signing');
    setErrorMsg('');
    try {
      const handleLaunch = async () => {
  if (!valid) return;
  setTxState('signing');
  setErrorMsg('');
  try {
    const w = window.opnet;
    if (!w) throw new Error('OP_WALLET not found');

    const params = [
      form.name,
      form.symbol.toUpperCase(),
      Number(form.supply),
      Number(form.decimals),
      form.description || '',
      address || '',
    ];

    let result = null;

    if (typeof w.signInteraction === 'function') {
      result = await w.signInteraction({
        to: LAUNCHPAD_CONTRACT,
        method: 'deployToken',
        params: params,
        value: 0,
      });
    } else if (typeof w.executeContract === 'function') {
      result = await w.executeContract(
        LAUNCHPAD_CONTRACT,
        'deployToken',
        params,
        0
      );
    } else if (typeof w.signAndSend === 'function') {
      result = await w.signAndSend({
        to: LAUNCHPAD_CONTRACT,
        data: JSON.stringify({ method: 'deployToken', params }),
        value: 0,
      });
    } else {
      throw new Error('Please update OP_WALLET to the latest version');
    }

    setTxHash(result?.txid || result?.hash || 'submitted');
    setTxState('success');
  } catch (err) {
    setErrorMsg(err?.message || 'Transaction failed');
    setTxState('error');
  }
};
        to: LAUNCHPAD_CONTRACT,
        method: 'deployToken',
        params: [
          form.name,
          form.symbol.toUpperCase(),
          parseInt(form.supply),
          parseInt(form.decimals),
          form.description,
          address,
        ],
        value: 0,
      });
      setTxHash(result?.txid || result?.hash || result?.id || 'submitted');
      setTxState('success');
    } catch (err) {
      setErrorMsg(err?.message || 'Transaction failed');
      setTxState('error');
    }
  };

  if (!isConnected) {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center space-y-6">
        <div className="w-20 h-20 bg-btc/10 border border-btc/20 rounded-2xl flex items-center justify-center mx-auto">
          <Rocket size={36} className="text-btc" />
        </div>
        <h2 className="text-3xl font-black text-white">Connect to Launch</h2>
        <p className="text-muted">You need OP_WALLET connected to launch a token on Bitcoin L1.</p>
        <button onClick={connect}
          className="bg-btc hover:bg-btc/90 text-black font-bold px-8 py-4 rounded-xl transition-all hover:shadow-xl hover:shadow-btc/20">
          Connect OP_WALLET
        </button>
        <p className="text-muted text-sm">
          Don't have it?{' '}
          <a href="https://chromewebstore.google.com/detail/opwallet/pmbjpcmaaladnfpacpmhmnfmpklgbdjb"
            target="_blank" rel="noopener noreferrer" className="text-btc hover:underline">
            Install OP_WALLET →
          </a>
        </p>
      </div>
    );
  }

  if (txState === 'success') {
    return (
      <div className="max-w-lg mx-auto px-4 py-24 text-center space-y-6">
        <div className="w-20 h-20 bg-green-500/10 border border-green-500/30 rounded-2xl flex items-center justify-center mx-auto">
          <CheckCircle size={36} className="text-green-400" />
        </div>
        <h2 className="text-3xl font-black text-white">Token Launched! 🎉</h2>
        <p className="text-muted">Your OP-20 token <span className="text-white font-bold">{form.symbol.toUpperCase()}</span> is being deployed on Bitcoin L1.</p>
        {txHash && (
          <a href={`https://opscan.org/tx/${txHash}`} target="_blank" rel="noopener noreferrer"
            className="inline-block bg-card border border-border rounded-xl px-6 py-3 font-mono text-sm text-btc hover:border-btc/40 transition-colors">
            View on OPScan →
          </a>
        )}
        <div className="flex gap-3 justify-center">
          <button onClick={() => { setTxState('idle'); setForm({ name: '', symbol: '', supply: '', decimals: '8', description: '' }); }}
            className="bg-btc hover:bg-btc/90 text-black font-bold px-6 py-3 rounded-xl transition-all">
            Launch Another
          </button>
          <Link to="/tokens" className="bg-card border border-border text-white font-semibold px-6 py-3 rounded-xl hover:border-btc/40 transition-colors">
            Explore Tokens
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 space-y-8">
      <div>
        <h1 className="text-4xl font-black text-white">Launch Your Token</h1>
        <p className="text-muted mt-2">Deploy an OP-20 token on Bitcoin L1 via OP_NET</p>
      </div>

      <div className="bg-card border border-border rounded-2xl p-6 space-y-5">
        {/* Token Name */}
        <div className="space-y-2">
          <label className="text-sm text-muted font-medium">Token Name *</label>
          <input
            value={form.name}
            onChange={e => set('name', e.target.value)}
            placeholder="e.g. Bitcoin Gold"
            className="w-full bg-dark border border-border rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-btc/50 transition-colors placeholder-muted/50"
          />
        </div>

        {/* Symbol + Decimals */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm text-muted font-medium">Symbol *</label>
            <input
              value={form.symbol}
              onChange={e => set('symbol', e.target.value.toUpperCase().slice(0, 8))}
              placeholder="e.g. BTCG"
              className="w-full bg-dark border border-border rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-btc/50 transition-colors placeholder-muted/50 font-mono"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-muted font-medium">Decimals</label>
            <select
              value={form.decimals}
              onChange={e => set('decimals', e.target.value)}
              className="w-full bg-dark border border-border rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-btc/50 transition-colors">
              {['0','2','4','6','8','18'].map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>

        {/* Total Supply */}
        <div className="space-y-2">
          <label className="text-sm text-muted font-medium">Total Supply *</label>
          <input
            type="number"
            value={form.supply}
            onChange={e => set('supply', e.target.value)}
            placeholder="e.g. 21000000"
            className="w-full bg-dark border border-border rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-btc/50 transition-colors placeholder-muted/50 font-mono"
          />
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label className="text-sm text-muted font-medium">Description <span className="text-muted/50">(optional)</span></label>
          <textarea
            value={form.description}
            onChange={e => set('description', e.target.value)}
            placeholder="Describe your token..."
            rows={3}
            className="w-full bg-dark border border-border rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-btc/50 transition-colors placeholder-muted/50 resize-none"
          />
        </div>

        {/* Preview */}
        {form.name && form.symbol && (
          <div className="bg-dark rounded-xl border border-border p-4 space-y-2">
            <p className="text-xs text-muted font-medium uppercase tracking-wider">Preview</p>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-bold text-white">{form.name}</p>
                <p className="text-muted text-sm font-mono">{form.symbol}</p>
              </div>
              <div className="text-right">
                <p className="text-white font-mono text-sm">{form.supply ? parseInt(form.supply).toLocaleString() : '—'}</p>
                <p className="text-muted text-xs">Total Supply</p>
              </div>
            </div>
          </div>
        )}

        {/* Error */}
        {txState === 'error' && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 flex items-start gap-3">
            <AlertCircle size={16} className="text-red-400 flex-shrink-0 mt-0.5" />
            <p className="text-red-300 text-sm break-all">{errorMsg}</p>
          </div>
        )}

        {/* Info */}
        <div className="flex items-start gap-2 bg-btc/5 border border-btc/10 rounded-xl p-3">
          <Info size={14} className="text-btc flex-shrink-0 mt-0.5" />
          <p className="text-muted text-xs leading-relaxed">
            OP_WALLET will open a popup to confirm your transaction. A small BTC fee is required for deployment.
          </p>
        </div>

        {/* Button */}
        <button
          onClick={handleLaunch}
          disabled={!valid || txState === 'signing'}
          className="w-full flex items-center justify-center gap-2 bg-btc hover:bg-btc/90 disabled:opacity-40 disabled:cursor-not-allowed text-black font-black py-4 rounded-xl text-lg transition-all hover:shadow-xl hover:shadow-btc/20">
          {txState === 'signing'
            ? <><Loader size={20} className="animate-spin" />Waiting for OP_WALLET...</>
            : <><Rocket size={20} />Launch Token</>}
        </button>
      </div>
    </div>
  );
}
