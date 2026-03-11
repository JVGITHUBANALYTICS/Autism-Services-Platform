import type { LoginCredentials, RegisterData, AuthUser } from '../types';
import { mockDelay } from './api';

const DEMO_ACCOUNTS: Record<string, AuthUser> = {
  'parent@autismhub.com': {
    id: '2',
    name: 'Héctor López',
    email: 'parent@autismhub.com',
    role: 'parent',
  },
  'provider@autismhub.com': {
    id: '6',
    name: 'Carlos Martínez',
    email: 'provider@autismhub.com',
    role: 'provider',
  },
  'admin@autismhub.com': {
    id: '1',
    name: 'Juan Vázquez',
    email: 'admin@autismhub.com',
    role: 'admin',
  },
};

export async function loginUser(credentials: LoginCredentials): Promise<AuthUser | null> {
  await mockDelay(800);

  if (credentials.email && credentials.password.length >= 6) {
    return DEMO_ACCOUNTS[credentials.email] || {
      id: '99',
      name: 'Demo User',
      email: credentials.email,
      role: 'parent',
    };
  }
  return null;
}

export async function registerUser(data: RegisterData): Promise<AuthUser | null> {
  await mockDelay(800);

  if (data.email && data.password.length >= 6 && data.password === data.confirmPassword) {
    return {
      id: String(Date.now()),
      name: data.name,
      email: data.email,
      role: data.role || 'parent',
    };
  }
  return null;
}

export function logoutUser(): void {
  localStorage.removeItem('auth_user');
}
