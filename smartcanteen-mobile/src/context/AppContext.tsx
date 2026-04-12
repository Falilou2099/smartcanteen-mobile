import type { ReactNode } from 'react';
import { createContext, useContext } from 'react';

type AppContextValue = {
  appName: string;
};

const AppContext = createContext<AppContextValue>({
  appName: 'SmartCanteen',
});

type AppProviderProps = {
  children: ReactNode;
};

export function AppProvider({ children }: AppProviderProps) {
  return <AppContext.Provider value={{ appName: 'SmartCanteen' }}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  return useContext(AppContext);
}
