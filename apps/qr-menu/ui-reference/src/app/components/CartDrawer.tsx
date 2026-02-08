import { CartItem } from '@/app/types';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/app/components/ui/sheet';
import { Button } from '@/app/components/ui/button';
import { ShoppingCart, Trash2 } from 'lucide-react';
import { Badge } from '@/app/components/ui/badge';
import { ScrollArea } from '@/app/components/ui/scroll-area';
import { Separator } from '@/app/components/ui/separator';

interface CartDrawerProps {
  cart: CartItem[];
  onRemoveItem: (index: number) => void;
  onCheckout: () => void;
}

export function CartDrawer({ cart, onRemoveItem, onCheckout }: CartDrawerProps) {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.totalPrice, 0);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          size="lg"
          className="fixed bottom-6 right-6 h-14 px-6 rounded-full shadow-lg z-50"
        >
          <ShoppingCart className="mr-2 h-5 w-5" />
          Sepet
          {totalItems > 0 && (
            <Badge className="ml-2 bg-white text-primary hover:bg-white">
              {totalItems}
            </Badge>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-lg flex flex-col">
        <SheetHeader>
          <SheetTitle>Sepetim</SheetTitle>
        </SheetHeader>

        {cart.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-muted-foreground">Sepetiniz boş</p>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 -mx-6 px-6">
              <div className="space-y-4 py-4">
                {cart.map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex gap-4">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-20 h-20 object-cover rounded-md"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium">{item.product.name}</h4>
                        {item.selectedPortion && (
                          <p className="text-sm text-muted-foreground">
                            {item.selectedPortion.size}
                          </p>
                        )}
                        {item.selectedAddOns.length > 0 && (
                          <p className="text-sm text-muted-foreground">
                            + {item.selectedAddOns.map((a) => a.name).join(', ')}
                          </p>
                        )}
                        {item.removedIngredients.length > 0 && (
                          <p className="text-sm text-muted-foreground">
                            - {item.removedIngredients.map((i) => i.name).join(', ')}
                          </p>
                        )}
                        <p className="text-sm font-semibold mt-1">
                          {item.totalPrice.toFixed(2)} ₺
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onRemoveItem(index)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    {index < cart.length - 1 && <Separator />}
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="border-t pt-4 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-lg font-medium">Toplam:</span>
                <span className="text-2xl font-bold">{totalPrice.toFixed(2)} ₺</span>
              </div>
              <Button onClick={onCheckout} className="w-full" size="lg">
                Sipariş Ver
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
