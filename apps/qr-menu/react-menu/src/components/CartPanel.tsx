import { useCart } from '../context/CartContext';
import { useSettings } from '../context/SettingsContext';
import { buildWhatsAppMessage } from '../utils/buildWhatsAppMessage';

interface CartPanelProps {
    isOpen: boolean;
    onClose: () => void;
}

// Normalize phone number for WhatsApp URL (remove spaces, dashes, parentheses, etc.)
function normalizePhone(phone: string): string {
    // Remove all non-digit characters except leading +
    let normalized = phone.replace(/[^\d+]/g, '');
    // Remove leading + if present (WhatsApp URL uses just digits)
    if (normalized.startsWith('+')) {
        normalized = normalized.slice(1);
    }
    // If number starts with 0, assume Turkish number and replace with 90
    if (normalized.startsWith('0')) {
        normalized = '90' + normalized.slice(1);
    }
    return normalized;
}

function CartPanel({ isOpen, onClose }: CartPanelProps) {
    const { items, removeItem } = useCart();
    const { settings } = useSettings();

    // Calculate total price
    const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    // Get normalized phone number from settings
    const whatsappPhone = settings?.phone ? normalizePhone(settings.phone) : '';

    const handleCheckout = () => {
        if (items.length === 0) return;
        if (!whatsappPhone) {
            alert('Sipariş için telefon numarası tanımlı değil.');
            return;
        }

        const message = buildWhatsAppMessage(items, totalPrice);
        const encodedMessage = encodeURIComponent(message);
        const url = `https://wa.me/${whatsappPhone}?text=${encodedMessage}`;

        window.open(url, '_blank');
    };

    if (!isOpen) return null;

    return (
        <div className="cart-overlay" onClick={onClose}>
            <div className="cart-panel" onClick={e => e.stopPropagation()}>
                <div className="cart-header">
                    <h3>Sepetim</h3>
                    <button className="close-cart-btn" onClick={onClose}>&times;</button>
                </div>

                <div className="cart-items">
                    {items.length === 0 ? (
                        <div className="empty-cart-message">
                            Sepetiniz boş.
                        </div>
                    ) : (
                        items.map((item) => (
                            <div key={item.id} className="cart-item">
                                <div className="cart-item-details">
                                    <div className="cart-item-header">
                                        <span className="cart-item-name">{item.name}</span>
                                        <span className="cart-item-price">
                                            {(item.price * item.quantity).toFixed(2)}₺
                                        </span>
                                    </div>
                                    <div className="cart-item-info">
                                        {item.portion && <span className="cart-item-portion">{item.portion.name}</span>}
                                        {item.extras.length > 0 && (
                                            <span className="cart-item-extras">
                                                + {item.extras.map(e => e.name).join(', ')}
                                            </span>
                                        )}
                                        {item.removed.length > 0 && (
                                            <span className="cart-item-removed">
                                                - {item.removed.join(', ')}
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <div className="cart-item-actions">
                                    <span className="cart-item-qty">x{item.quantity}</span>
                                    <button
                                        className="remove-item-btn"
                                        onClick={() => removeItem(item.id)}
                                    >
                                        &times;
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="cart-footer">
                    <div className="cart-total">
                        <span>Toplam:</span>
                        <span className="total-amount">{totalPrice.toFixed(2)}₺</span>
                    </div>
                    <button
                        className="checkout-btn"
                        disabled={items.length === 0}
                        onClick={handleCheckout}
                    >
                        Sipariş Ver
                    </button>
                </div>
            </div>
        </div>
    )
}

export default CartPanel
