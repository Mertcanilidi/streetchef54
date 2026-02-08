import { createContext, useContext, useState, useEffect, useRef, type ReactNode } from 'react';

// Product interface matching backend
export interface Product {
    id: string;
    name: string;
    price: number;
    image?: string;
    categoryId: string;
    isActive?: boolean;
    ingredients?: {
        main: string[];
        extras: { name: string; price: number }[];
        removable: string[];
    };
    portions?: { name: string; price: number; gram: number }[];
    discount?: {
        type: 'percent' | 'amount';
        value: number;
    } | null;
}

// Category interface matching backend
export interface Category {
    id: string;
    name: string;
    order?: number;
}

interface MenuContextType {
    products: Product[];
    categories: Category[];
    loading: boolean;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

const POLL_INTERVAL = 15000; // 15 seconds

export function MenuProvider({ children }: { children: ReactNode }) {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);

    const productsRef = useRef<string | null>(null);
    const categoriesRef = useRef<string | null>(null);

    useEffect(() => {
        const fetchMenu = async () => {
            try {
                // Fetch products
                const productsRes = await fetch('/api/products');
                if (productsRes.ok) {
                    const productsJson = await productsRes.json();
                    const productsData = productsJson.data || productsJson;
                    const productsString = JSON.stringify(productsData);

                    if (productsString !== productsRef.current) {
                        productsRef.current = productsString;
                        setProducts(productsData);
                    }
                }

                // Fetch categories
                const categoriesRes = await fetch('/api/categories');
                if (categoriesRes.ok) {
                    const categoriesJson = await categoriesRes.json();
                    const categoriesData = categoriesJson.data || categoriesJson;
                    const categoriesString = JSON.stringify(categoriesData);

                    if (categoriesString !== categoriesRef.current) {
                        categoriesRef.current = categoriesString;
                        setCategories(categoriesData);
                    }
                }
            } catch {
                // Silent fail
            } finally {
                setLoading(false);
            }
        };

        // Initial fetch
        fetchMenu();

        // Check if polling is enabled via env var
        const enablePolling = import.meta.env.VITE_ENABLE_POLLING === 'true';

        let intervalId: ReturnType<typeof setInterval> | null = null;
        if (enablePolling) {
            intervalId = setInterval(fetchMenu, POLL_INTERVAL);
        }

        return () => {
            if (intervalId) clearInterval(intervalId);
        };
    }, []);

    return (
        <MenuContext.Provider value={{ products, categories, loading }}>
            {children}
        </MenuContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useMenu() {
    const context = useContext(MenuContext);
    if (!context) {
        throw new Error('useMenu must be used within a MenuProvider');
    }
    return context;
}
