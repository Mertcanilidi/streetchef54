import { Card, CardContent } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { Pencil, Percent, Power, Trash2 } from 'lucide-react';
import { Product } from '@/app/data/mockData';

interface ProductCardProps {
  product: Product;
  categoryName: string;
  finalPrice: number;
  hasDiscount: boolean;
  onEdit: () => void;
  onDiscount: () => void;
  onToggleStatus: () => void;
  onDelete: () => void;
}

export function ProductCard({
  product,
  categoryName,
  finalPrice,
  hasDiscount,
  onEdit,
  onDiscount,
  onToggleStatus,
  onDelete,
}: ProductCardProps) {
  const isPassive = product.status === 'passive';

  return (
    <Card className={`shadow-sm ${isPassive ? 'opacity-50 bg-gray-50' : ''}`}>
      <CardContent className="p-4">
        <div className="flex gap-4">
          {/* Product Image */}
          <img 
            src={product.image} 
            alt={product.name}
            className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-lg flex-shrink-0"
          />

          {/* Product Details */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-base truncate">{product.name}</h3>
                <p className="text-xs text-gray-500 font-mono mt-1">ID: {product.id}</p>
              </div>
              <Badge 
                variant={product.status === 'active' ? 'default' : 'secondary'}
                className={`flex-shrink-0 ${product.status === 'active' 
                  ? 'bg-green-500 hover:bg-green-600' 
                  : 'bg-gray-400 hover:bg-gray-500'}`}
              >
                {product.status === 'active' ? 'Active' : 'Passive'}
              </Badge>
            </div>

            <div className="flex items-center gap-2 mb-3">
              <Badge variant="outline" className="text-xs">
                {categoryName}
              </Badge>
              <div className="flex flex-col">
                {hasDiscount ? (
                  <>
                    <span className="line-through text-gray-400 text-xs">
                      ${product.basePrice.toFixed(2)}
                    </span>
                    <span className="text-orange-600 font-medium text-sm">
                      ${finalPrice.toFixed(2)}
                    </span>
                  </>
                ) : (
                  <span className="font-medium text-sm">
                    ${product.basePrice.toFixed(2)}
                  </span>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-4 gap-1">
              <Button
                variant="outline"
                size="sm"
                onClick={onEdit}
                className="h-9"
              >
                <Pencil className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={onDiscount}
                className="h-9"
              >
                <Percent className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={onToggleStatus}
                className={`h-9 ${product.status === 'active' 
                  ? 'hover:bg-red-50 hover:text-red-600 hover:border-red-200' 
                  : 'hover:bg-green-50 hover:text-green-600 hover:border-green-200'}`}
              >
                <Power className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={onDelete}
                className="h-9 hover:bg-red-50 hover:text-red-600 hover:border-red-200"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
