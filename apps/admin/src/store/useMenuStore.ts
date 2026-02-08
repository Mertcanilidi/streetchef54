import { create } from 'zustand';
import { apiGet, apiPost, apiPut, apiDelete } from '../api/apiClient';
import { Product, Category, Settings } from '../types';
import { useToastStore } from './useToastStore';

interface MenuState {
    // State
    products: Product[];
    categories: Category[];
    settings: Settings | null;
    loading: boolean;
    error: string | null;

    // Product Actions
    fetchProducts: () => Promise<void>;
    addProduct: (product: Omit<Product, 'id'>) => Promise<boolean>;
    updateProduct: (product: Product) => Promise<boolean>;
    deleteProduct: (id: string) => Promise<boolean>;

    // Category Actions
    fetchCategories: () => Promise<void>;
    addCategory: (category: Omit<Category, 'id'>) => Promise<boolean>;
    updateCategory: (category: Category) => Promise<boolean>;
    deleteCategory: (id: string) => Promise<boolean>;

    // Settings Actions
    fetchSettings: () => Promise<void>;
    updateSettings: (settings: Settings) => Promise<boolean>;

    // Utility
    clearError: () => void;
}

// Helper to get toast store
const toast = () => useToastStore.getState();

export const useMenuStore = create<MenuState>((set, get) => ({
    // Initial State - fetch from API on mount
    products: [],
    categories: [],
    settings: null,
    loading: false,
    error: null,

    // === PRODUCT ACTIONS ===

    fetchProducts: async () => {
        set({ loading: true, error: null });
        const response = await apiGet<Product[]>('/products');

        if (response.success && response.data) {
            set({ products: response.data, loading: false });
        } else {
            set({ loading: false, error: response.error });
            // Don't show toast for fetch errors (silent fail with fallback data)
        }
    },

    addProduct: async (productData) => {
        set({ loading: true, error: null });
        const response = await apiPost<Product>('/products', productData);

        if (response.success && response.data) {
            set((state) => ({
                products: [...state.products, response.data!],
                loading: false
            }));
            toast().showToast('success', 'Ürün başarıyla eklendi');
            return true;
        } else {
            set({ loading: false, error: response.error });
            toast().showToast('error', response.error || 'Ürün eklenirken hata oluştu');
            return false;
        }
    },

    // OPTIMISTIC UPDATE
    updateProduct: async (product) => {
        const previousProducts = get().products;

        set((state) => ({
            products: state.products.map((p) =>
                p.id === product.id ? product : p
            ),
            error: null
        }));

        const response = await apiPut<Product>(`/products/${product.id}`, product);

        if (response.success) {
            if (response.data) {
                set((state) => ({
                    products: state.products.map((p) =>
                        p.id === product.id ? response.data! : p
                    )
                }));
            }
            toast().showToast('success', 'Ürün başarıyla güncellendi');
            return true;
        } else {
            // ROLLBACK + Toast
            set({ products: previousProducts, error: response.error });

            if (response.error?.includes('429') || response.error?.includes('fazla')) {
                toast().showToast('warning', 'Çok fazla deneme yaptınız. Lütfen bekleyin.');
            } else {
                toast().showToast('error', response.error || 'Ürün güncellenirken hata oluştu');
            }
            return false;
        }
    },

    // OPTIMISTIC DELETE
    deleteProduct: async (id) => {
        const previousProducts = get().products;

        set((state) => ({
            products: state.products.filter((p) => p.id !== id),
            error: null
        }));

        const response = await apiDelete(`/products/${id}`);

        if (response.success) {
            toast().showToast('success', 'Ürün başarıyla silindi');
            return true;
        } else {
            // ROLLBACK + Toast
            set({ products: previousProducts, error: response.error });

            if (response.error?.includes('429') || response.error?.includes('fazla')) {
                toast().showToast('warning', 'Çok fazla deneme yaptınız. Lütfen bekleyin.');
            } else {
                toast().showToast('error', response.error || 'Ürün silinirken hata oluştu');
            }
            return false;
        }
    },

    // === CATEGORY ACTIONS ===

    fetchCategories: async () => {
        set({ loading: true, error: null });
        const response = await apiGet<Category[]>('/categories');

        if (response.success && response.data) {
            set({ categories: response.data, loading: false });
        } else {
            set({ loading: false, error: response.error });
        }
    },

    addCategory: async (categoryData) => {
        set({ loading: true, error: null });
        const response = await apiPost<Category>('/categories', categoryData);

        if (response.success && response.data) {
            set((state) => ({
                categories: [...state.categories, response.data!],
                loading: false
            }));
            toast().showToast('success', 'Kategori başarıyla eklendi');
            return true;
        } else {
            set({ loading: false, error: response.error });
            toast().showToast('error', response.error || 'Kategori eklenirken hata oluştu');
            return false;
        }
    },

    updateCategory: async (category) => {
        const previousCategories = get().categories;

        set((state) => ({
            categories: state.categories.map((c) =>
                c.id === category.id ? category : c
            ),
            error: null
        }));

        const response = await apiPut<Category>(`/categories/${category.id}`, category);

        if (response.success) {
            if (response.data) {
                set((state) => ({
                    categories: state.categories.map((c) =>
                        c.id === category.id ? response.data! : c
                    )
                }));
            }
            toast().showToast('success', 'Kategori başarıyla güncellendi');
            return true;
        } else {
            set({ categories: previousCategories, error: response.error });
            toast().showToast('error', response.error || 'Kategori güncellenirken hata oluştu');
            return false;
        }
    },

    // OPTIMISTIC DELETE with linked products check
    deleteCategory: async (id) => {
        const hasLinkedProducts = get().products.some(p => p.categoryId === id);
        if (hasLinkedProducts) {
            const errorMsg = 'Bu kategoriye bağlı ürünler var. Önce ürünleri taşıyın.';
            set({ error: errorMsg });
            toast().showToast('error', errorMsg);
            return false;
        }

        const previousCategories = get().categories;

        set((state) => ({
            categories: state.categories.filter((c) => c.id !== id),
            error: null
        }));

        const response = await apiDelete(`/categories/${id}`);

        if (response.success) {
            toast().showToast('success', 'Kategori başarıyla silindi');
            return true;
        } else {
            set({ categories: previousCategories, error: response.error });

            if (response.error?.includes('429') || response.error?.includes('fazla')) {
                toast().showToast('warning', 'Çok fazla deneme yaptınız. Lütfen bekleyin.');
            } else {
                toast().showToast('error', response.error || 'Kategori silinirken hata oluştu');
            }
            return false;
        }
    },

    // === SETTINGS ACTIONS ===

    fetchSettings: async () => {
        set({ loading: true, error: null });
        const response = await apiGet<Settings>('/settings');

        if (response.success && response.data) {
            set({ settings: response.data, loading: false });
        } else {
            set({ loading: false, error: response.error });
        }
    },

    updateSettings: async (settings) => {
        const previousSettings = get().settings;

        set({ settings, error: null });

        const response = await apiPut<Settings>('/settings', settings);

        if (response.success) {
            if (response.data) {
                set({ settings: response.data });
            }
            toast().showToast('success', 'Ayarlar başarıyla güncellendi');
            return true;
        } else {
            set({ settings: previousSettings, error: response.error });
            toast().showToast('error', response.error || 'Ayarlar güncellenirken hata oluştu');
            return false;
        }
    },

    // === UTILITY ===

    clearError: () => set({ error: null }),
}));
