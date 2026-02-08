export interface Product {
    id: string; // auto-generated, 6 digits
    name: string;
    price: number;
    image: string;
    categoryId: string;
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
