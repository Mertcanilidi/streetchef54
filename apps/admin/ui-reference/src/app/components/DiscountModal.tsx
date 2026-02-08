import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/app/components/ui/dialog';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/app/components/ui/radio-group';

interface DiscountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (discount: { type: 'percentage' | 'fixed'; value: number }) => void;
  currentPrice: number;
  productName: string;
  existingDiscount?: { type: 'percentage' | 'fixed'; value: number };
}

export function DiscountModal({
  isOpen,
  onClose,
  onApply,
  currentPrice,
  productName,
  existingDiscount,
}: DiscountModalProps) {
  const [discountType, setDiscountType] = useState<'percentage' | 'fixed'>(
    existingDiscount?.type || 'percentage'
  );
  const [discountValue, setDiscountValue] = useState<string>(
    existingDiscount?.value.toString() || ''
  );

  useEffect(() => {
    if (existingDiscount) {
      setDiscountType(existingDiscount.type);
      setDiscountValue(existingDiscount.value.toString());
    }
  }, [existingDiscount]);

  const calculateDiscountedPrice = () => {
    const value = parseFloat(discountValue) || 0;
    if (discountType === 'percentage') {
      return currentPrice - (currentPrice * value) / 100;
    } else {
      return currentPrice - value;
    }
  };

  const discountedPrice = calculateDiscountedPrice();

  const handleApply = () => {
    const value = parseFloat(discountValue) || 0;
    if (value > 0) {
      onApply({ type: discountType, value });
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Apply Discount</DialogTitle>
          <DialogDescription>
            Apply a discount to {productName}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Discount Type</Label>
            <RadioGroup value={discountType} onValueChange={(v) => setDiscountType(v as 'percentage' | 'fixed')}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="percentage" id="percentage" />
                <Label htmlFor="percentage" className="font-normal cursor-pointer">
                  Percentage (%)
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="fixed" id="fixed" />
                <Label htmlFor="fixed" className="font-normal cursor-pointer">
                  Fixed Amount ($)
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="discount-value">
              Discount Value {discountType === 'percentage' ? '(%)' : '($)'}
            </Label>
            <Input
              id="discount-value"
              type="number"
              min="0"
              max={discountType === 'percentage' ? '100' : currentPrice.toString()}
              step={discountType === 'percentage' ? '1' : '0.01'}
              value={discountValue}
              onChange={(e) => setDiscountValue(e.target.value)}
              placeholder={discountType === 'percentage' ? 'e.g., 15' : 'e.g., 2.50'}
            />
          </div>

          <div className="bg-orange-50 p-4 rounded-lg space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Original Price:</span>
              <span className="font-medium">${currentPrice.toFixed(2)}</span>
            </div>
            {parseFloat(discountValue) > 0 && (
              <>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Discount:</span>
                  <span className="text-orange-600 font-medium">
                    -{discountType === 'percentage' 
                      ? `${discountValue}%` 
                      : `$${parseFloat(discountValue).toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-base pt-2 border-t border-orange-200">
                  <span>New Price:</span>
                  <span className="text-orange-600">
                    ${discountedPrice.toFixed(2)}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
        <DialogFooter className="flex-col sm:flex-row gap-2 sm:gap-0">
          <Button variant="outline" onClick={onClose} className="w-full sm:w-auto">
            Cancel
          </Button>
          <Button 
            onClick={handleApply}
            className="bg-orange-500 hover:bg-orange-600 w-full sm:w-auto"
            disabled={!discountValue || parseFloat(discountValue) <= 0}
          >
            Apply Discount
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}