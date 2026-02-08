export interface AddOn {
  id: string;
  name: string;
  price: number;
}

export interface RemovableIngredient {
  id: string;
  name: string;
}

export interface Portion {
  id: string;
  size: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  description?: string;
  addOns?: AddOn[];
  removableIngredients?: RemovableIngredient[];
  portions?: Portion[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedAddOns: AddOn[];
  removedIngredients: RemovableIngredient[];
  selectedPortion?: Portion;
  totalPrice: number;
}
