export interface Category {
  id: string;
  name: string;
}

export interface AddOnIngredient {
  name: string;
  price: number;
}

export interface RemovableIngredient {
  name: string;
}

export interface PortionOption {
  grams: number;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  categoryId: string;
  basePrice: number;
  image: string;
  mainIngredients: string[];
  addOnIngredients: AddOnIngredient[];
  removableIngredients: RemovableIngredient[];
  portionOptions: PortionOption[];
  status: 'active' | 'passive';
  discount?: {
    type: 'percentage' | 'fixed';
    value: number;
  };
}

export const categories: Category[] = [
  { id: 'cat-001', name: 'Burgers' },
  { id: 'cat-002', name: 'Pizza' },
  { id: 'cat-003', name: 'Sandwiches' },
  { id: 'cat-004', name: 'Salads' },
  { id: 'cat-005', name: 'Beverages' },
  { id: 'cat-006', name: 'Desserts' },
];

export const products: Product[] = [
  {
    id: '100001',
    name: 'Classic Beef Burger',
    categoryId: 'cat-001',
    basePrice: 12.99,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
    mainIngredients: ['Beef patty', 'Lettuce', 'Tomato', 'Onion', 'Pickles', 'Special sauce'],
    addOnIngredients: [
      { name: 'Extra cheese', price: 1.50 },
      { name: 'Bacon', price: 2.00 },
      { name: 'Avocado', price: 1.75 },
    ],
    removableIngredients: [
      { name: 'Onion' },
      { name: 'Pickles' },
      { name: 'Tomato' },
    ],
    portionOptions: [
      { grams: 150, price: 12.99 },
      { grams: 250, price: 15.99 },
      { grams: 350, price: 18.99 },
    ],
    status: 'active',
  },
  {
    id: '100002',
    name: 'Margherita Pizza',
    categoryId: 'cat-002',
    basePrice: 14.99,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400',
    mainIngredients: ['Tomato sauce', 'Mozzarella', 'Fresh basil', 'Olive oil'],
    addOnIngredients: [
      { name: 'Extra cheese', price: 2.00 },
      { name: 'Mushrooms', price: 1.50 },
      { name: 'Olives', price: 1.50 },
    ],
    removableIngredients: [
      { name: 'Basil' },
    ],
    portionOptions: [
      { grams: 300, price: 14.99 },
      { grams: 450, price: 19.99 },
      { grams: 600, price: 24.99 },
    ],
    status: 'active',
    discount: {
      type: 'percentage',
      value: 15,
    },
  },
  {
    id: '100003',
    name: 'Chicken Caesar Salad',
    categoryId: 'cat-004',
    basePrice: 10.99,
    image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400',
    mainIngredients: ['Romaine lettuce', 'Grilled chicken', 'Parmesan', 'Caesar dressing', 'Croutons'],
    addOnIngredients: [
      { name: 'Extra chicken', price: 3.00 },
      { name: 'Boiled egg', price: 1.00 },
    ],
    removableIngredients: [
      { name: 'Croutons' },
      { name: 'Parmesan' },
    ],
    portionOptions: [
      { grams: 250, price: 10.99 },
      { grams: 400, price: 13.99 },
    ],
    status: 'active',
  },
  {
    id: '100004',
    name: 'Club Sandwich',
    categoryId: 'cat-003',
    basePrice: 9.99,
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400',
    mainIngredients: ['Turkey', 'Bacon', 'Lettuce', 'Tomato', 'Mayo', 'Toast bread'],
    addOnIngredients: [
      { name: 'Extra bacon', price: 2.00 },
      { name: 'Cheese', price: 1.00 },
      { name: 'Avocado', price: 1.75 },
    ],
    removableIngredients: [
      { name: 'Tomato' },
      { name: 'Mayo' },
    ],
    portionOptions: [
      { grams: 200, price: 9.99 },
      { grams: 300, price: 12.99 },
    ],
    status: 'passive',
  },
  {
    id: '100005',
    name: 'Pepperoni Pizza',
    categoryId: 'cat-002',
    basePrice: 16.99,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400',
    mainIngredients: ['Tomato sauce', 'Mozzarella', 'Pepperoni'],
    addOnIngredients: [
      { name: 'Extra pepperoni', price: 2.50 },
      { name: 'Jalapeños', price: 1.00 },
      { name: 'Mushrooms', price: 1.50 },
    ],
    removableIngredients: [],
    portionOptions: [
      { grams: 300, price: 16.99 },
      { grams: 450, price: 21.99 },
      { grams: 600, price: 26.99 },
    ],
    status: 'active',
  },
  {
    id: '100006',
    name: 'Chocolate Lava Cake',
    categoryId: 'cat-006',
    basePrice: 7.99,
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400',
    mainIngredients: ['Chocolate cake', 'Molten chocolate center', 'Vanilla ice cream'],
    addOnIngredients: [
      { name: 'Extra ice cream', price: 1.50 },
      { name: 'Whipped cream', price: 1.00 },
    ],
    removableIngredients: [
      { name: 'Ice cream' },
    ],
    portionOptions: [
      { grams: 150, price: 7.99 },
      { grams: 250, price: 10.99 },
    ],
    status: 'passive',
  },
  {
    id: '100007',
    name: 'Fresh Orange Juice',
    categoryId: 'cat-005',
    basePrice: 4.99,
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400',
    mainIngredients: ['Fresh oranges'],
    addOnIngredients: [],
    removableIngredients: [],
    portionOptions: [
      { grams: 250, price: 4.99 },
      { grams: 500, price: 7.99 },
    ],
    status: 'active',
  },
  {
    id: '100008',
    name: 'Veggie Burger',
    categoryId: 'cat-001',
    basePrice: 11.99,
    image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400',
    mainIngredients: ['Veggie patty', 'Lettuce', 'Tomato', 'Onion', 'Avocado', 'Special sauce'],
    addOnIngredients: [
      { name: 'Extra avocado', price: 1.75 },
      { name: 'Cheese', price: 1.50 },
      { name: 'Grilled mushrooms', price: 2.00 },
    ],
    removableIngredients: [
      { name: 'Onion' },
      { name: 'Tomato' },
    ],
    portionOptions: [
      { grams: 150, price: 11.99 },
      { grams: 250, price: 14.99 },
    ],
    status: 'active',
    discount: {
      type: 'fixed',
      value: 2.00,
    },
  },
];

let productIdCounter = 100009;

export const generateProductId = (): string => {
  return String(productIdCounter++);
};
