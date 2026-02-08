export interface Category {
    id: string;
    name: string;
    isActive: boolean;
}

export interface Product {
    id: string;
    name: string;
    categoryId: string;
    price: number;
    image: string;
    ingredients: {
        main: string[];
        extras: { name: string; price: number }[];
        removable: string[];
    };
    portions: {
        name: string;
        price: number;
        gram: number;
    }[];
    isActive: boolean;
    discount: {
        type: "percent" | "amount" | null;
        value: number | null;
    } | null;
}

export interface Settings {
    siteName: string;
    description: string;
    logoUrl: string;
    defaultLanguage: string;
    phone: string;
    email?: string;
    whatsapp?: string; // Optional, might be removed or unused based on requirements
    address?: string;
    workingHours?: string;
}
