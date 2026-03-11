import React, { createContext, useContext } from 'react';
import { useWallet } from '../hooks/useWallet';

const Ctx = createContext(null);

export function WalletProvider({ children }) {
  const wallet = useWallet();
  return <Ctx.Provider value={wallet}>{children}</Ctx.Provider>;
}

export function useWalletCtx() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useWalletCtx must be used inside WalletProvider');
  return ctx;
}
