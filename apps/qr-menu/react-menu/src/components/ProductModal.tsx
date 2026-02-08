import { useState, useEffect } from 'react'
import type { Product } from '../context/MenuContext'
import { useCart } from '../context/CartContext'

interface ProductModalProps {
    product: Product | null;
    isOpen: boolean;
    onClose: () => void;
}

function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
    const { addItem } = useCart();
    const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
    const [removedIngredients, setRemovedIngredients] = useState<string[]>([]);
    const [selectedPortion, setSelectedPortion] = useState<{ name: string; price: number } | null>(null);

    // Reset state when product opens
    useEffect(() => {
        if (isOpen && product) {
            setSelectedExtras([]);
            setRemovedIngredients([]);

            if (product.portions && product.portions.length > 0) {
                // Default to first portion
                setSelectedPortion(product.portions[0]);
            } else {
                setSelectedPortion(null);
            }
        }
    }, [isOpen, product]);

    if (!isOpen || !product) return null;

    // Calculate totals
    const extrasTotal = selectedExtras.reduce((total, extraName) => {
        const extra = product.ingredients?.extras.find(e => e.name === extraName);
        return total + (extra?.price || 0);
    }, 0);

    const portionPrice = selectedPortion ? selectedPortion.price : 0;

    // Base price + Portion price + Extras
    const totalPrice = product.price + portionPrice + extrasTotal;

    const toggleExtra = (name: string) => {
        setSelectedExtras(prev =>
            prev.includes(name)
                ? prev.filter(item => item !== name)
                : [...prev, name]
        );
    };

    const toggleRemovable = (name: string) => {
        setRemovedIngredients(prev =>
            prev.includes(name)
                ? prev.filter(item => item !== name)
                : [...prev, name]
        );
    };

    const handleAddToCart = () => {
        // Collect full extra objects
        const extras = product.ingredients?.extras.filter(e => selectedExtras.includes(e.name)) || [];

        addItem({
            productId: product.id,
            name: product.name,
            price: totalPrice,
            quantity: 1,
            extras: extras,
            removed: removedIngredients,
            portion: selectedPortion || undefined
        });

        onClose();
    };

    // Main ingredients list (comma separated)
    const mainIngredientsText = product.ingredients?.main?.join(', ') || '';

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h3>{product.name}</h3>
                    <button className="close-btn" onClick={onClose} aria-label="Kapat">&times;</button>
                </div>

                <div className="modal-body">
                    {/* 1. Ürün Ana Malzemeleri */}
                    {mainIngredientsText && (
                        <div className="product-description-section">
                            <p className="main-ingredients">
                                {mainIngredientsText}
                            </p>
                        </div>
                    )}

                    {/* 2. Porsiyon Seçimi */}
                    {product.portions && product.portions.length > 0 && (
                        <div className="ingredients-section">
                            <h4>Porsiyon Seçimi</h4>
                            <div className="ingredients-list">
                                {product.portions.map(portion => (
                                    <label key={portion.name} className="ingredient-item">
                                        <input
                                            type="radio"
                                            name="portion"
                                            checked={selectedPortion?.name === portion.name}
                                            onChange={() => setSelectedPortion(portion)}
                                        />
                                        <div className="ingredient-info">
                                            <span className="name">{portion.name} ({portion.gram}g)</span>
                                            {portion.price > 0 && <span className="price">+{portion.price} ₺</span>}
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* 3. Çıkarılacak Malzemeler */}
                    {product.ingredients?.removable && product.ingredients.removable.length > 0 && (
                        <div className="ingredients-section">
                            <h4>Çıkarılacak Malzemeler</h4>
                            <div className="ingredients-list">
                                {product.ingredients.removable.map(item => (
                                    <label key={item} className="ingredient-item removable">
                                        <input
                                            type="checkbox"
                                            checked={removedIngredients.includes(item)}
                                            onChange={() => toggleRemovable(item)}
                                        />
                                        <div className="ingredient-info">
                                            <span className="name">{item}</span>
                                            <span className="action-hint">Çıkar</span>
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* 4. Eklenecek Malzemeler */}
                    {product.ingredients?.extras && product.ingredients.extras.length > 0 && (
                        <div className="ingredients-section">
                            <h4>Ekstra Malzemeler</h4>
                            <div className="ingredients-list">
                                {product.ingredients.extras.map(extra => (
                                    <label key={extra.name} className="ingredient-item">
                                        <input
                                            type="checkbox"
                                            checked={selectedExtras.includes(extra.name)}
                                            onChange={() => toggleExtra(extra.name)}
                                        />
                                        <div className="ingredient-info">
                                            <span className="name">{extra.name}</span>
                                            <span className="price">+{extra.price} ₺</span>
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="price-summary">
                        <span>Toplam Tutar:</span>
                        <p className="price-tag">{totalPrice} ₺</p>
                    </div>
                </div>

                <div className="modal-actions">
                    <button className="add-to-cart-btn" onClick={handleAddToCart}>
                        Sepete Ekle ({totalPrice} ₺)
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ProductModal
