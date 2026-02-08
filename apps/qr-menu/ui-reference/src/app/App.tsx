import { CategoryPage } from '@/app/components/CategoryPage';
import { Product } from '@/app/types';
import { Toaster } from '@/app/components/ui/sonner';

// Mock data for demonstration
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Klasik Burger',
    price: 85.0,
    oldPrice: 95.0,
    image: 'https://images.unsplash.com/photo-1760008018960-a3a39c44e052?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwYnVyZ2VyJTIwc3RyZWV0JTIwZm9vZHxlbnwxfHx8fDE3NzAwMjQzNTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Sığır eti, marul, domates, soğan, turşu',
    portions: [
      { id: 'p1', size: '150gr', price: 85.0 },
      { id: 'p2', size: '200gr', price: 95.0 },
      { id: 'p3', size: '250gr', price: 105.0 },
    ],
    addOns: [
      { id: 'a1', name: 'Ekstra Peynir', price: 10.0 },
      { id: 'a2', name: 'Ekstra Et', price: 25.0 },
      { id: 'a3', name: 'Bacon', price: 15.0 },
      { id: 'a4', name: 'Jalapeno', price: 8.0 },
    ],
    removableIngredients: [
      { id: 'r1', name: 'Soğan' },
      { id: 'r2', name: 'Turşu' },
      { id: 'r3', name: 'Domates' },
    ],
  },
  {
    id: '2',
    name: 'Tavuk Burger',
    price: 75.0,
    image: 'https://images.unsplash.com/photo-1760008018960-a3a39c44e052?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwYnVyZ2VyJTIwc3RyZWV0JTIwZm9vZHxlbnwxfHx8fDE3NzAwMjQzNTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Crispy tavuk, marul, domates, ranch sos',
    portions: [
      { id: 'p1', size: '150gr', price: 75.0 },
      { id: 'p2', size: '200gr', price: 85.0 },
    ],
    addOns: [
      { id: 'a1', name: 'Ekstra Peynir', price: 10.0 },
      { id: 'a2', name: 'Ekstra Tavuk', price: 20.0 },
    ],
    removableIngredients: [
      { id: 'r1', name: 'Soğan' },
      { id: 'r2', name: 'Domates' },
    ],
  },
  {
    id: '3',
    name: 'Döner Dürüm',
    price: 65.0,
    image: 'https://images.unsplash.com/photo-1643941217351-bc293885bade?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dXJraXNoJTIwa2ViYWIlMjB3cmFwfGVufDF8fHx8MTc3MDAyNDM1Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Tavuk döner, lavaş, sebze, sos',
    addOns: [
      { id: 'a1', name: 'Kaşar', price: 8.0 },
      { id: 'a2', name: 'Patates', price: 10.0 },
    ],
    removableIngredients: [
      { id: 'r1', name: 'Soğan' },
      { id: 'r2', name: 'Domates' },
    ],
  },
  {
    id: '4',
    name: 'Patates Kızartması',
    price: 35.0,
    oldPrice: 40.0,
    image: 'https://images.unsplash.com/photo-1734774797087-b6435057a15e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmlzcHklMjBmcmVuY2glMjBmcmllc3xlbnwxfHx8fDE3Njk5MzcxODB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Çıtır patates kızartması',
    portions: [
      { id: 'p1', size: 'Küçük', price: 35.0 },
      { id: 'p2', size: 'Orta', price: 45.0 },
      { id: 'p3', size: 'Büyük', price: 55.0 },
    ],
  },
  {
    id: '5',
    name: 'Chicken Nuggets',
    price: 55.0,
    image: 'https://images.unsplash.com/photo-1696265498747-efc4c0dd7b98?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwbnVnZ2V0cyUyMGZvb2R8ZW58MXx8fHwxNzcwMDI0MzU2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: '8 adet chicken nuggets',
    portions: [
      { id: 'p1', size: '6 Adet', price: 45.0 },
      { id: 'p2', size: '8 Adet', price: 55.0 },
      { id: 'p3', size: '12 Adet', price: 75.0 },
    ],
  },
  {
    id: '6',
    name: 'Caesar Salad',
    price: 70.0,
    image: 'https://images.unsplash.com/photo-1620019989479-d52fcedd99fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHNhbGFkJTIwYm93bHxlbnwxfHx8fDE3Njk5MjEwNjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Marul, parmesan, kruton, caesar sos',
    addOns: [
      { id: 'a1', name: 'Tavuk', price: 20.0 },
      { id: 'a2', name: 'Somon', price: 35.0 },
    ],
  },
  {
    id: '7',
    name: 'Kola',
    price: 20.0,
    image: 'https://images.unsplash.com/photo-1716925539259-ce0115263d37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0JTIwZHJpbmslMjBiZXZlcmFnZXxlbnwxfHx8fDE3NzAwMjQzNTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Soğuk içecek',
    portions: [
      { id: 'p1', size: '330ml', price: 20.0 },
      { id: 'p2', size: '500ml', price: 25.0 },
    ],
  },
  {
    id: '8',
    name: 'Fanta',
    price: 20.0,
    image: 'https://images.unsplash.com/photo-1716925539259-ce0115263d37?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0JTIwZHJpbmslMjBiZXZlcmFnZXxlbnwxfHx8fDE3NzAwMjQzNTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Portakallı içecek',
    portions: [
      { id: 'p1', size: '330ml', price: 20.0 },
      { id: 'p2', size: '500ml', price: 25.0 },
    ],
  },
];

export default function App() {
  return (
    <>
      <CategoryPage categoryName="Menü" products={mockProducts} />
      <Toaster />
    </>
  );
}
