import { create } from 'zustand';

export type UserRole = 'admin' | 'editor' | 'viewer';

export interface User {
    id: string;
    username: string;
    role: UserRole;
}

interface AuthState {
    currentUser: User | null;
    isAuthenticated: boolean;

    // Actions
    setUser: (user: User) => void;
    logout: () => void;

    // Permission helpers
    canDelete: () => boolean;
    canEdit: () => boolean;
    canAccessSettings: () => boolean;
}

export const useAuthStore = create<AuthState>((set, get) => ({
    // Default mock user for development - admin role
    currentUser: {
        id: 'usr-001',
        username: 'admin',
        role: 'admin'
    },
    isAuthenticated: true,

    setUser: (user) => set({ currentUser: user, isAuthenticated: true }),

    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('isAuthenticated');
        set({ currentUser: null, isAuthenticated: false });
    },

    // Permission helpers
    canDelete: () => {
        const user = get().currentUser;
        return user?.role === 'admin';
    },

    canEdit: () => {
        const user = get().currentUser;
        return user?.role === 'admin' || user?.role === 'editor';
    },

    canAccessSettings: () => {
        const user = get().currentUser;
        return user?.role === 'admin';
    },
}));
