// ===== AUTH STORE (Zustand) =====

import { create } from 'zustand';
import type { UserProfile, UserRole } from '@/types';
import { currentUser as mockUser } from '@/lib/mockData';

interface AuthState {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  sidebarCollapsed: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  toggleSidebar: () => void;
  updateUser: (updates: Partial<UserProfile>) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  sidebarCollapsed: false,

  login: async (email: string, password: string) => {
    set({ isLoading: true });
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (email && password.length >= 6) {
      set({ 
        user: { ...mockUser, email }, 
        isAuthenticated: true, 
        isLoading: false 
      });
      return true;
    }
    set({ isLoading: false });
    return false;
  },

  register: async (name: string, email: string, password: string) => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (name && email && password.length >= 6) {
      set({ 
        user: { 
          ...mockUser, 
          fullName: name, 
          email,
          role: 'free' as UserRole,
          dailySearchLimit: 5,
          dailyAiLimit: 10,
        }, 
        isAuthenticated: true, 
        isLoading: false 
      });
      return true;
    }
    set({ isLoading: false });
    return false;
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
  },

  toggleSidebar: () => {
    set(state => ({ sidebarCollapsed: !state.sidebarCollapsed }));
  },

  updateUser: (updates) => {
    set(state => ({
      user: state.user ? { ...state.user, ...updates } : null,
    }));
  },
}));
