import { useState, useEffect, useCallback } from 'react';

export function useWallet() {
  const [address, setAddress] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const check = () => {
      if (window.opnet) { setInstalled(true); return true; }
      return false;
    };
    if (!check()) {
      const t = setTimeout(check, 1000);
      return () => clearTimeout(t);
    }
  }, []);

  const getAddress = (res) => {
    if (!res) return null;
    if (typeof res === 'string' && res.length > 5) return res;
    if (res.address) return res.address;
    if (res.p2tr) return res.p2tr;
    if (res.taproot) return res.taproot;
    if (res.nativeSegwit) return res.nativeSegwit;
    if (res.segwit) return res.segwit;
    if (res.accounts) return getAddress(res.accounts[0]);
    if (Array.isArray(res) && res.length > 0) return getAddress(res[0]);
    return null;
  };

  const connect = useCallback(async () => {
    setError(null);
    const w = window.opnet;
    if (!w) { setError('OP_WALLET not installed'); return false; }
    setIsConnecting(true);
    try {
      let res = null;
      if (typeof w.connect === 'function') res = await w.connect();
      else if (typeof w.requestAccounts === 'function') res = await w.requestAccounts();
      else if (typeof w.enable === 'function') res = await w.enable();
      else throw new Error('No connect method on OP_WALLET');

      const addr = getAddress(res);
      if (!addr) throw new Error('Could not read address from wallet');

      setAddress(addr);
      setIsConnected(true);
      return true;
    } catch (err) {
      setError(err?.code === 4001 ? 'Rejected by user' : err?.message || 'Failed');
      return false;
    } finally {
      setIsConnecting(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    setAddress(null);
    setIsConnected(false);
    setError(null);
    try { window.opnet?.disconnect?.(); } catch (_) {}
  }, []);

  const signTx = useCallback(async (txData) => {
    if (!isConnected) throw new Error('Wallet not connected');
    const w = window.opnet;
    try {
      if (typeof w.signInteraction === 'function') return await w.signInteraction(txData);
      if (typeof w.executeContract === 'function') return await w.executeContract(txData.to, txData.method, txData.params || [], txData.value || 0);
      if (typeof w.signAndSend === 'function') return await w.signAndSend(txData);
      if (typeof w.sendTransaction === 'function') return await w.sendTransaction(txData);
      if (typeof w.sendBitcoin === 'function') return await w.sendBitcoin(txData.to, txData.value || 0);
      throw new Error('OP_WALLET needs to be updated — no transaction method found');
    } catch (err) {
      if (err?.code === 4001) throw new Error('Transaction rejected by user');
      throw err;
    }
  }, [isConnected]);

  return { address, isConnected, isConnecting, error, installed, connect, disconnect, signTx };
}
