import type { PropsWithChildren } from 'react';
import { useState } from 'react';
import { createRootStore } from './root-store.ts';
import { StoreContext } from './store-context.ts';

export const StoreProvider = ({ children }: PropsWithChildren) => {
  const [store] = useState(createRootStore);

  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
};
