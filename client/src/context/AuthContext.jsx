import { createContext, useContext, useState, useCallback } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const stored = localStorage.getItem('crm_user');
  const [user, setUser] = useState(stored ? JSON.parse(stored) : null);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('crm_user', JSON.stringify(data));
    setUser(data);
    return data;
  };

  const logout = useCallback(() => {
    localStorage.removeItem('crm_user');
    setUser(null);
  }, []);

  const updateUser = (data) => {
    localStorage.setItem('crm_user', JSON.stringify(data));
    setUser(data);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
