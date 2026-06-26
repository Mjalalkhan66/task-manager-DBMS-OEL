import { createContext, useContext, useState } from 'react';

// Create context
const AuthContext = createContext();

// Provider component — wraps entire app
export const AuthProvider = ({ children }) => {
  const [userInfo, setUserInfo] = useState(() => {
    // Read from localStorage on first load
    const stored = localStorage.getItem('userInfo');
    return stored ? JSON.parse(stored) : null;
  });

  const login = (data) => {
    localStorage.setItem('userInfo', JSON.stringify(data));
    setUserInfo(data);
  };

  const logout = () => {
    localStorage.removeItem('userInfo');
    setUserInfo(null);
  };

  return (
    <AuthContext.Provider value={{ userInfo, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for easy access
export const useAuth = () => useContext(AuthContext);
