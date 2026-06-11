import React, { createContext, useContext, useState, ReactNode } from 'react';
import { MOCK_SELLERS } from '../data/mock';

interface User {
  id: string;
  name: string;
  whatsapp: string;
  role: 'buyer' | 'seller' | 'driver';
  barracaId?: string;
}

interface AuthContextType {
  user: User | null;
  login: (whatsapp: string, password: string) => Promise<void>;
  register: (whatsapp: string, password: string, name: string, barracaId: string) => Promise<void>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (whatsapp: string, password: string) => {
    const digits = whatsapp.replace(/\D/g, '');
    const seller = MOCK_SELLERS.find(
      s => s.whatsapp.replace(/\D/g, '') === digits && s.password === password
    );
    if (!seller) {
      throw new Error('Incorrect WhatsApp or password.');
    }
    setUser({
      id: `user_${seller.barracaId}`,
      name: seller.name,
      whatsapp: seller.whatsapp,
      role: 'seller',
      barracaId: seller.barracaId,
    });
  };

  const register = async (whatsapp: string, password: string, name: string, barracaId: string) => {
    const newUser: User = {
      id: `user_${barracaId}`,
      name,
      whatsapp,
      role: 'seller',
      barracaId,
    };
    setUser(newUser);
  };

  const logout = async () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      register,
      logout,
      isAuthenticated: !!user,
      loading: false,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
