import { useState } from 'react';
import { useCart } from '../context/CartContext';
import CartPanel from './CartPanel';

function FloatingCart() {
    const { items } = useCart();

    const [isCartOpen, setIsCartOpen] = useState(false);

    // Calculate total quantity of items
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <>
            {!isCartOpen && (
                <div className="floating-cart-container">
                    <button
                        className="floating-cart-btn"
                        aria-label="Sepet"
                        onClick={() => setIsCartOpen(true)}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="9" cy="21" r="1"></circle>
                            <circle cx="20" cy="21" r="1"></circle>
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                        </svg>
                        {itemCount > 0 && (
                            <span className="floating-cart-badge">{itemCount}</span>
                        )}
                    </button>
                </div>
            )}
            <CartPanel
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
            />
        </>
    )
}

export default FloatingCart
