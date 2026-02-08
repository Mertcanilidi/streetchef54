import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/app/components/ui/dialog';
import { Badge } from '@/app/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/app/components/ui/table';
import { Product } from '@/app/data/mockData';

interface CategoryProductsModalProps {
  isOpen: boolean;
  onClose: () => void;
  categoryName: string;
  products: Product[];
}

export function CategoryProductsModal({
  isOpen,
  onClose,
  categoryName,
  products,
}: CategoryProductsModalProps) {
  const calculateFinalPrice = (product: Product) => {
    if (!product.discount) return product.basePrice;
    
    if (product.discount.type === 'percentage') {
      return product.basePrice * (1 - product.discount.value / 100);
    } else {
      return product.basePrice - product.discount.value;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{categoryName}</DialogTitle>
        </DialogHeader>
        
        {products.length === 0 ? (
          <div className="py-8 text-center">
            <p className="text-gray-500">No products in this category</p>
          </div>
        ) : (
          <div className="mt-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product Name</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => {
                  const finalPrice = calculateFinalPrice(product);
                  const hasDiscount = product.discount && product.discount.value > 0;
                  const isPassive = product.status === 'passive';

                  return (
                    <TableRow 
                      key={product.id}
                      className={isPassive ? 'opacity-50 bg-gray-50' : ''}
                    >
                      <TableCell className="font-medium">
                        {product.name}
                      </TableCell>
                      <TableCell>
                        {hasDiscount ? (
                          <div className="flex flex-col">
                            <span className="line-through text-gray-400 text-sm">
                              ${product.basePrice.toFixed(2)}
                            </span>
                            <span className="text-orange-600 font-medium">
                              ${finalPrice.toFixed(2)}
                            </span>
                          </div>
                        ) : (
                          <span>${product.basePrice.toFixed(2)}</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant={product.status === 'active' ? 'default' : 'secondary'}
                          className={product.status === 'active' 
                            ? 'bg-green-500 hover:bg-green-600' 
                            : 'bg-gray-400 hover:bg-gray-500'}
                        >
                          {product.status === 'active' ? 'Active' : 'Passive'}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
