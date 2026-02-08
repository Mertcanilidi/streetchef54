import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Card } from '@/app/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/app/components/ui/table';
import { Plus, Pencil, Percent, Power, Trash2 } from 'lucide-react';
import { products as initialProducts, categories, Product } from '@/app/data/mockData';
import { DiscountModal } from '@/app/components/DiscountModal';
import { DeleteConfirmationModal } from '@/app/components/DeleteConfirmationModal';
import { ProductCard } from '@/app/components/ProductCard';
import { toast } from 'sonner';

export default function ProductsPage() {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [discountModal, setDiscountModal] = useState<{
    isOpen: boolean;
    product: Product | null;
  }>({ isOpen: false, product: null });
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    product: Product | null;
  }>({ isOpen: false, product: null });

  const getCategoryName = (categoryId: string) => {
    return categories.find(c => c.id === categoryId)?.name || 'Unknown';
  };

  const calculateFinalPrice = (product: Product) => {
    if (!product.discount) return product.basePrice;
    
    if (product.discount.type === 'percentage') {
      return product.basePrice - (product.basePrice * product.discount.value) / 100;
    } else {
      return product.basePrice - product.discount.value;
    }
  };

  const handleToggleStatus = (productId: string) => {
    setProducts(prev => prev.map(p => 
      p.id === productId 
        ? { ...p, status: p.status === 'active' ? 'passive' : 'active' } 
        : p
    ));
    const product = products.find(p => p.id === productId);
    toast.success(`Product ${product?.status === 'active' ? 'deactivated' : 'activated'} successfully`);
  };

  const handleApplyDiscount = (discount: { type: 'percentage' | 'fixed'; value: number }) => {
    if (!discountModal.product) return;
    
    setProducts(prev => prev.map(p => 
      p.id === discountModal.product!.id 
        ? { ...p, discount } 
        : p
    ));
    toast.success('Discount applied successfully');
  };

  const handleDelete = () => {
    if (!deleteModal.product) return;
    
    setProducts(prev => prev.filter(p => p.id !== deleteModal.product!.id));
    toast.success('Product deleted successfully');
    setDeleteModal({ isOpen: false, product: null });
  };

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6 md:mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Products</h1>
          <p className="text-sm md:text-base text-gray-600">Manage your menu items</p>
        </div>
        <Button 
          onClick={() => navigate('/dashboard/products/new')}
          className="bg-orange-500 hover:bg-orange-600 w-full sm:w-auto"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add New Product
        </Button>
      </div>

      {/* Desktop Table View */}
      <Card className="shadow-sm hidden lg:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Image</TableHead>
              <TableHead>Product Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => {
              const isPassive = product.status === 'passive';
              const finalPrice = calculateFinalPrice(product);
              const hasDiscount = product.discount && product.discount.value > 0;

              return (
                <TableRow 
                  key={product.id}
                  className={isPassive ? 'opacity-50 bg-gray-50' : ''}
                >
                  <TableCell className="font-mono text-sm">
                    {product.id}
                  </TableCell>
                  <TableCell>
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                  </TableCell>
                  <TableCell className="font-medium">
                    {product.name}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {getCategoryName(product.categoryId)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      {hasDiscount ? (
                        <>
                          <span className="line-through text-gray-400 text-sm">
                            ${product.basePrice.toFixed(2)}
                          </span>
                          <span className="text-orange-600 font-medium">
                            ${finalPrice.toFixed(2)}
                          </span>
                        </>
                      ) : (
                        <span className="font-medium">
                          ${product.basePrice.toFixed(2)}
                        </span>
                      )}
                    </div>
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
                  <TableCell>
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => navigate(`/dashboard/products/edit/${product.id}`)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setDiscountModal({ isOpen: true, product })}
                      >
                        <Percent className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleToggleStatus(product.id)}
                        className={product.status === 'active' 
                          ? 'hover:bg-red-50 hover:text-red-600 hover:border-red-200' 
                          : 'hover:bg-green-50 hover:text-green-600 hover:border-green-200'}
                      >
                        <Power className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setDeleteModal({ isOpen: true, product })}
                        className="hover:bg-red-50 hover:text-red-600 hover:border-red-200"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>

      {/* Mobile Card View */}
      <div className="lg:hidden space-y-4">
        {products.map((product) => {
          const finalPrice = calculateFinalPrice(product);
          const hasDiscount = product.discount && product.discount.value > 0;

          return (
            <ProductCard
              key={product.id}
              product={product}
              categoryName={getCategoryName(product.categoryId)}
              finalPrice={finalPrice}
              hasDiscount={hasDiscount}
              onEdit={() => navigate(`/dashboard/products/edit/${product.id}`)}
              onDiscount={() => setDiscountModal({ isOpen: true, product })}
              onToggleStatus={() => handleToggleStatus(product.id)}
              onDelete={() => setDeleteModal({ isOpen: true, product })}
            />
          );
        })}
      </div>

      {discountModal.product && (
        <DiscountModal
          isOpen={discountModal.isOpen}
          onClose={() => setDiscountModal({ isOpen: false, product: null })}
          onApply={handleApplyDiscount}
          currentPrice={discountModal.product.basePrice}
          productName={discountModal.product.name}
          existingDiscount={discountModal.product.discount}
        />
      )}

      {deleteModal.product && (
        <DeleteConfirmationModal
          isOpen={deleteModal.isOpen}
          onClose={() => setDeleteModal({ isOpen: false, product: null })}
          onConfirm={handleDelete}
          itemName={deleteModal.product.name}
        />
      )}
    </div>
  );
}