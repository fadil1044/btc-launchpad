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

  const connect = useCallback(async () => {
    setError(null);
    const w = window.opnet;
    if (!w) {
      setError('OP_WALLET not installed');
      return false;
    }
    setIsConnecting(true);
    try {
      // Try connect method
      let addr = null;

      if (typeof w.connect === 'function') {
        const res = await w.connect();
        if (typeof res === 'string') addr = res;
        else if (res?.address) addr = res.address;
        else if (res?.p2tr) addr = res.p2tr;
        else if (res?.nativeSegwit) addr = res.nativeSegwit;
        else if (res?.taproot) addr = res.taproot;
        else if (Array.isArray(res) && res[0]) addr = typeof res[0] === 'string' ? res[0] : res[0]?.address;
      }

      if (!addr && typeof w.requestAccounts === 'function') {
        const res = await w.requestAccounts();
        if (Array.isArray(res) && res[0]) addr = typeof res[0] === 'string' ? res[0] : res[0]?.address;
        else if (typeof res === 'string') addr = res;
      }

      if (!addr) throw new Error('Could not get address from OP_WALLET');

      setAddress(addr);
      setIsConnected(true);
      return true;
    } catch (err) {
      const msg = err?.message || 'Connection failed';
      if (msg.includes('rejected') || err?.code === 4001) {
        setError('Rejected by user');
      } else {
        setError(msg);
      }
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
    // Try every known method
    if (typeof w.signInteraction === 'function') return await w.signInteraction(txData);
    if (typeof w.executeContract === 'function') return await w.executeContract(txData.to, txData.method, txData.params || [], txData.value || 0);
    if (typeof w.signAndSend === 'function') return await w.signAndSend(txData);
    if (typeof w.sendTransaction === 'function') return await w.sendTransaction(txData);
    if (typeof w.sendBitcoin === 'function') return await w.sendBitcoin(txData.to, txData.value || 0);
    throw new Error('OP_WALLET: no transaction method found. Please update OP_WALLET.');
  }, [isConnected]);

  return { address, isConnected, isConnecting, error, installed, connect, disconnect, signTx };
}
