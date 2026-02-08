import { create } from 'zustand';

type ToastType = 'success' | 'error' | 'warning';

interface ToastState {
    message: string | null;
    type: ToastType;
    isOpen: boolean;

    showToast: (type: ToastType, message: string) => void;
    hideToast: () => void;
}

export const useToastStore = create<ToastState>((set) => ({
    message: null,
    type: 'success',
    isOpen: false,

    showToast: (type, message) => {
        set({ type, message, isOpen: true });

        // Auto-hide after 3 seconds
        setTimeout(() => {
            set({ isOpen: false });
        }, 3000);
    },

    hideToast: () => set({ isOpen: false }),
}));
