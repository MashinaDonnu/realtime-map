import { createContext, useContext } from 'react';
import type { RootStore } from './root-store.ts';

export const StoreContext = createContext<RootStore | null>(null);

export const useStore = () => {
  return useContext(StoreContext)!;
};
