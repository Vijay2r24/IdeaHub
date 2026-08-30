import { createContext, useContext, useState } from 'react';
import { getItem, setItem, STORAGE_KEYS } from '../utils/storage';

const AuthContext = createContext();

const DEFAULT_USER = {
  id: 'current',
  name: 'You',
  username: 'you',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=you',
  bio: 'Idea enthusiast and builder.',
  location: 'Earth',
  website: '',
  followers: 42,
  following: 128,
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getItem(STORAGE_KEYS.USER, null));
  const [isAuthenticated, setIsAuthenticated] = useState(() => !!getItem(STORAGE_KEYS.USER, null));

  const login = (email, password) => {
    const loggedInUser = { ...DEFAULT_USER, email };
    setUser(loggedInUser);
    setIsAuthenticated(true);
    setItem(STORAGE_KEYS.USER, loggedInUser);
    return true;
  };

  const register = (name, email) => {
    const newUser = {
      ...DEFAULT_USER,
      name,
      username: name.toLowerCase().replace(/\s+/g, ''),
      email,
    };
    setUser(newUser);
    setIsAuthenticated(true);
    setItem(STORAGE_KEYS.USER, newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    setItem(STORAGE_KEYS.USER, null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
