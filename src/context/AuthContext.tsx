import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '../types';
import { initialUser } from '../data/seedData';

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  loginWithEmail: (email: string, pass: string, name?: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => void;
  updateUser: (data: Partial<UserProfile>) => void;
  showAuthModal: boolean;
  setShowAuthModal: (show: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('farmpulse_auth_user');
    return saved ? JSON.parse(saved) : initialUser;
  });
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('farmpulse_auth_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('farmpulse_auth_user');
    }
  }, [user]);

  const loginWithEmail = async (email: string, _pass: string, name?: string) => {
    // Simulated smooth authentication
    const newUser: UserProfile = {
      id: `usr_${Date.now()}`,
      name: name || email.split('@')[0],
      email: email,
      farmName: `${name || email.split('@')[0]}'s Farm`,
      location: 'Oregon Agricultural Valley',
      currency: 'USD',
      currencySymbol: '$',
      areaUnit: 'acres',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'
    };
    setUser(newUser);
    setShowAuthModal(false);
  };

  const loginWithGoogle = async () => {
    const googleUser: UserProfile = {
      id: `usr_google_${Date.now()}`,
      name: 'Farmer John Miller',
      email: 'john.miller@farmpulse.agr',
      farmName: 'Miller Heritage Homestead',
      location: 'Midwest Corn Belt',
      currency: 'USD',
      currencySymbol: '$',
      areaUnit: 'acres',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250'
    };
    setUser(googleUser);
    setShowAuthModal(false);
  };

  const logout = () => {
    setUser(null);
  };

  const updateUser = (data: Partial<UserProfile>) => {
    if (user) {
      setUser({ ...user, ...data });
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      loginWithEmail,
      loginWithGoogle,
      logout,
      updateUser,
      showAuthModal,
      setShowAuthModal
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
