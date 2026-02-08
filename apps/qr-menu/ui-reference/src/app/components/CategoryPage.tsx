import { useState } from 'react';
import { Product, CartItem, AddOn, RemovableIngredient, Portion } from '@/app/types';
import { ProductCard } from '@/app/components/ProductCard';
import { ProductDetailModal } from '@/app/components/ProductDetailModal';
import { CartDrawer } from '@/app/components/CartDrawer';
import { WhatsAppConfirmModal } from '@/app/components/WhatsAppConfirmModal';
import { toast } from 'sonner';

interface CategoryPageProps {
  categoryName: string;
  products: Product[];
}

export function CategoryPage({ categoryName, products }: CategoryPageProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);

  const handleAddToCartClick = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleAddToCart = (
    product: Product,
    selectedAddOns: AddOn[],
    removedIngredients: RemovableIngredient[],
    selectedPortion?: Portion
  ) => {
    const totalPrice =
      (selectedPortion ? selectedPortion.price : product.price) +
      selectedAddOns.reduce((sum, addOn) => sum + addOn.price, 0);

    const cartItem: CartItem = {
      product,
      quantity: 1,
      selectedAddOns,
      removedIngredients,
      selectedPortion,
      totalPrice,
    };

    setCart([...cart, cartItem]);
    toast.success('Ürün sepete eklendi', {
      position: 'bottom-right',
      duration: 2000,
    });
  };

  const handleRemoveItem = (index: number) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error('Sepetiniz boş');
      return;
    }
    setIsWhatsAppModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold">{categoryName}</h1>
        </div>
      </div>

      {/* Product Grid */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCartClick}
            />
          ))}
        </div>
      </div>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddToCart={handleAddToCart}
      />

      {/* Cart Drawer */}
      <CartDrawer
        cart={cart}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />

      {/* WhatsApp Confirm Modal */}
      <WhatsAppConfirmModal
        open={isWhatsAppModalOpen}
        onClose={() => setIsWhatsAppModalOpen(false)}
        cart={cart}
      />
    </div>
  );
}
