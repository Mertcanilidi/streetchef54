import { CartItem } from '@/app/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/app/components/ui/dialog';
import { Button } from '@/app/components/ui/button';
import { MessageCircle } from 'lucide-react';

interface WhatsAppConfirmModalProps {
  open: boolean;
  onClose: () => void;
  cart: CartItem[];
}

export function WhatsAppConfirmModal({
  open,
  onClose,
  cart,
}: WhatsAppConfirmModalProps) {
  const handleSendWhatsApp = () => {
    const phoneNumber = '905551234567'; // Replace with actual restaurant phone
    
    let message = 'Merhaba! Sipariş vermek istiyorum:\n\n';
    
    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.product.name}`;
      if (item.selectedPortion) {
        message += ` (${item.selectedPortion.size})`;
      }
      if (item.selectedAddOns.length > 0) {
        message += `\n   + ${item.selectedAddOns.map((a) => a.name).join(', ')}`;
      }
      if (item.removedIngredients.length > 0) {
        message += `\n   - ${item.removedIngredients.map((i) => i.name).join(', ')}`;
      }
      message += `\n   Fiyat: ${item.totalPrice.toFixed(2)} ₺\n\n`;
    });
    
    const totalPrice = cart.reduce((sum, item) => sum + item.totalPrice, 0);
    message += `Toplam: ${totalPrice.toFixed(2)} ₺`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>WhatsApp ile Sipariş</DialogTitle>
          <DialogDescription>
            Siparişiniz WhatsApp üzerinden restorana iletilecektir.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button variant="outline" onClick={onClose} className="w-full sm:w-auto">
            İptal
          </Button>
          <Button onClick={handleSendWhatsApp} className="w-full sm:w-auto">
            <MessageCircle className="mr-2 h-4 w-4" />
            WhatsApp ile Gönder
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
