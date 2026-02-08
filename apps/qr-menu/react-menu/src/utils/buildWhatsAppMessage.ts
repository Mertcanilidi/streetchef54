import type { CartItem } from '../context/CartContext';

export function buildWhatsAppMessage(items: CartItem[], totalPrice: number): string {
    let message = "Sipariş Detayı:\n";

    items.forEach(item => {
        message += `- ${item.name}`;
        if (item.portion) {
            message += ` (${item.portion.name})`;
        }
        message += `\n`;

        if (item.extras && item.extras.length > 0) {
            item.extras.forEach(extra => {
                message += `  + ${extra.name}\n`;
            });
        }

        if (item.removed && item.removed.length > 0) {
            item.removed.forEach(removed => {
                message += `  - ${removed}\n`;
            });
        }

        // Quantity if > 1
        if (item.quantity > 1) {
            message += `  Adet: ${item.quantity}\n`;
        }

        message += `  Fiyat: ${(item.price * item.quantity).toFixed(2)} ₺\n\n`;
    });

    message += `Toplam: ${totalPrice.toFixed(2)} ₺`;

    return message;
}
