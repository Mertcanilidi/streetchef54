import { Product } from '@/app/types';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <Card className="overflow-hidden flex flex-col h-full">
      <div className="aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-medium mb-2">{product.name}</h3>
        <div className="mt-auto">
          {product.oldPrice && (
            <div className="text-sm text-muted-foreground line-through mb-1">
              {product.oldPrice.toFixed(2)} ₺
            </div>
          )}
          <div className="text-lg font-semibold mb-3">
            {product.price.toFixed(2)} ₺
          </div>
          <Button 
            onClick={() => onAddToCart(product)}
            className="w-full"
            size="sm"
          >
            Sepete Ekle
          </Button>
        </div>
      </div>
    </Card>
  );
}
