import { createContext, useContext, useState, type ReactNode } from 'react';

export interface CartItem {
    id: string; // unique id for cart item (timestamp + product id)
    productId: string;
    name: string;
    portion?: { name: string; price: number };
    extras: { name: string; price: number }[];
    removed: string[];
    price: number;
    quantity: number;
}

interface CartContextType {
    items: CartItem[];
    addItem: (item: Omit<CartItem, 'id'>) => void;
    removeItem: (id: string) => void;
    clearCart: () => void;
    notification: string | null;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [notification, setNotification] = useState<string | null>(null);

    const addItem = (item: Omit<CartItem, 'id'>) => {
        const newItem: CartItem = { ...item, id: Date.now().toString() };
        setItems(prev => [...prev, newItem]);

        // Show notification
        setNotification(`${item.name} sepete eklendi`);
        setTimeout(() => setNotification(null), 3000);
    };

    const removeItem = (id: string) => {
        setItems(prev => prev.filter(item => item.id !== id));
    };

    const clearCart = () => {
        setItems([]);
    };

    return (
        <CartContext.Provider value={{ items, addItem, removeItem, clearCart, notification }}>
            {children}
        </CartContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
