import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [activePage, setActivePage] = useState('home');
  const [role, setRole] = useState('admin');
  const [selectedClient, setSelectedClient] = useState('northstar');
  const [theme, setTheme] = useState(() => localStorage.getItem('common-theme') || 'light');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('common-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(current => current === 'light' ? 'dark' : 'light');
  const value = useMemo(() => ({
    activePage, setActivePage, role, setRole, selectedClient, setSelectedClient,
    theme, toggleTheme,
  }), [activePage, role, selectedClient, theme]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
