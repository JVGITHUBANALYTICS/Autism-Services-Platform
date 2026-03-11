import { createContext, useState, useEffect, type ReactNode } from 'react';
import type { AuthContextType, AuthUser, LoginCredentials, RegisterData } from '../types';

export const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  login: async () => false,
  register: async () => false,
  logout: () => {},
  updateUser: () => {},
});

const DEMO_ACCOUNTS: Record<string, AuthUser> = {
  'parent@autismhub.com': {
    id: '2',
    name: 'Héctor López',
    email: 'parent@autismhub.com',
    role: 'parent',
    phone: '(787) 555-0002',
    communicationPreferences: { email: true, sms: true, phoneCalls: true, consentTimestamp: '2024-03-10T14:00:00', consentMethod: 'registration' },
  },
  'provider@autismhub.com': {
    id: '6',
    name: 'Carlos Martínez',
    email: 'provider@autismhub.com',
    role: 'provider',
    phone: '(787) 555-0006',
    communicationPreferences: { email: true, sms: true, phoneCalls: true, consentTimestamp: '2024-02-20T07:30:00', consentMethod: 'registration' },
  },
  'admin@autismhub.com': {
    id: '1',
    name: 'Juan Vázquez',
    email: 'admin@autismhub.com',
    role: 'admin',
    phone: '(787) 555-0001',
    communicationPreferences: { email: true, sms: true, phoneCalls: false, consentTimestamp: '2024-01-15T10:00:00', consentMethod: 'registration' },
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('auth_user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem('auth_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (credentials: LoginCredentials): Promise<boolean> => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (credentials.email && credentials.password.length >= 6) {
      const demoUser = DEMO_ACCOUNTS[credentials.email];
      const authUser: AuthUser = demoUser || {
        id: '99',
        name: 'Demo User',
        email: credentials.email,
        role: 'parent',
      };
      setUser(authUser);
      localStorage.setItem('auth_user', JSON.stringify(authUser));
      setIsLoading(false);
      return true;
    }

    setIsLoading(false);
    return false;
  };

  const register = async (data: RegisterData): Promise<boolean> => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (data.email && data.password.length >= 6 && data.password === data.confirmPassword) {
      const authUser: AuthUser = {
        id: String(Date.now()),
        name: data.name,
        email: data.email,
        role: data.role || 'parent',
        phone: data.phone,
        communicationPreferences: data.communicationPreferences,
      };
      setUser(authUser);
      localStorage.setItem('auth_user', JSON.stringify(authUser));
      setIsLoading(false);
      return true;
    }

    setIsLoading(false);
    return false;
  };

  const updateUser = (updates: Partial<AuthUser>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates };
      localStorage.setItem('auth_user', JSON.stringify(updated));
      return updated;
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('auth_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
