import { useState, useEffect } from 'react';
import { Product, AddOn, RemovableIngredient, Portion } from '@/app/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/app/components/ui/dialog';
import { Button } from '@/app/components/ui/button';
import { Checkbox } from '@/app/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/app/components/ui/radio-group';
import { Label } from '@/app/components/ui/label';

interface ProductDetailModalProps {
  product: Product | null;
  open: boolean;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    selectedAddOns: AddOn[],
    removedIngredients: RemovableIngredient[],
    selectedPortion?: Portion
  ) => void;
}

export function ProductDetailModal({
  product,
  open,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedAddOns, setSelectedAddOns] = useState<AddOn[]>([]);
  const [removedIngredients, setRemovedIngredients] = useState<RemovableIngredient[]>([]);
  const [selectedPortion, setSelectedPortion] = useState<Portion | undefined>();

  useEffect(() => {
    if (product?.portions && product.portions.length > 0) {
      setSelectedPortion(product.portions[0]);
    }
  }, [product]);

  useEffect(() => {
    if (open) {
      setSelectedAddOns([]);
      setRemovedIngredients([]);
      if (product?.portions && product.portions.length > 0) {
        setSelectedPortion(product.portions[0]);
      }
    }
  }, [open, product]);

  if (!product) return null;

  const handleAddOnToggle = (addOn: AddOn, checked: boolean) => {
    if (checked) {
      setSelectedAddOns([...selectedAddOns, addOn]);
    } else {
      setSelectedAddOns(selectedAddOns.filter((a) => a.id !== addOn.id));
    }
  };

  const handleRemovableToggle = (ingredient: RemovableIngredient, checked: boolean) => {
    if (checked) {
      setRemovedIngredients([...removedIngredients, ingredient]);
    } else {
      setRemovedIngredients(removedIngredients.filter((i) => i.id !== ingredient.id));
    }
  };

  const calculateTotalPrice = () => {
    let total = selectedPortion ? selectedPortion.price : product.price;
    selectedAddOns.forEach((addOn) => {
      total += addOn.price;
    });
    return total;
  };

  const handleAdd = () => {
    onAddToCart(product, selectedAddOns, removedIngredients, selectedPortion);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{product.name}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Product Image */}
          <div className="aspect-video w-full overflow-hidden rounded-lg bg-gray-100">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Description */}
          {product.description && (
            <p className="text-sm text-muted-foreground">{product.description}</p>
          )}

          {/* Portions */}
          {product.portions && product.portions.length > 0 && (
            <div>
              <h4 className="font-medium mb-3">Porsiyon Seçin</h4>
              <RadioGroup
                value={selectedPortion?.id}
                onValueChange={(value) => {
                  const portion = product.portions?.find((p) => p.id === value);
                  setSelectedPortion(portion);
                }}
              >
                {product.portions.map((portion) => (
                  <div key={portion.id} className="flex items-center space-x-2 mb-2">
                    <RadioGroupItem value={portion.id} id={portion.id} />
                    <Label htmlFor={portion.id} className="flex-1 cursor-pointer">
                      {portion.size} - {portion.price.toFixed(2)} ₺
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          )}

          {/* Add-ons */}
          {product.addOns && product.addOns.length > 0 && (
            <div>
              <h4 className="font-medium mb-3">Ekstra Malzemeler</h4>
              {product.addOns.map((addOn) => (
                <div key={addOn.id} className="flex items-center space-x-2 mb-2">
                  <Checkbox
                    id={addOn.id}
                    checked={selectedAddOns.some((a) => a.id === addOn.id)}
                    onCheckedChange={(checked) =>
                      handleAddOnToggle(addOn, checked as boolean)
                    }
                  />
                  <Label htmlFor={addOn.id} className="flex-1 cursor-pointer">
                    {addOn.name} (+{addOn.price.toFixed(2)} ₺)
                  </Label>
                </div>
              ))}
            </div>
          )}

          {/* Removable Ingredients */}
          {product.removableIngredients && product.removableIngredients.length > 0 && (
            <div>
              <h4 className="font-medium mb-3">Çıkarılabilir Malzemeler</h4>
              {product.removableIngredients.map((ingredient) => (
                <div key={ingredient.id} className="flex items-center space-x-2 mb-2">
                  <Checkbox
                    id={ingredient.id}
                    checked={removedIngredients.some((i) => i.id === ingredient.id)}
                    onCheckedChange={(checked) =>
                      handleRemovableToggle(ingredient, checked as boolean)
                    }
                  />
                  <Label htmlFor={ingredient.id} className="flex-1 cursor-pointer">
                    {ingredient.name}
                  </Label>
                </div>
              ))}
            </div>
          )}

          {/* Total Price */}
          <div className="border-t pt-4">
            <div className="flex justify-between items-center mb-4">
              <span className="font-medium">Toplam:</span>
              <span className="text-xl font-bold">{calculateTotalPrice().toFixed(2)} ₺</span>
            </div>
            <Button onClick={handleAdd} className="w-full" size="lg">
              Ekle
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
