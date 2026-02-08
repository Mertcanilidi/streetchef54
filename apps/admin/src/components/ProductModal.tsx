import { useState, useEffect } from 'react';
import { t } from '../i18n';
import { Product, Category } from '../types';

interface ProductModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (product: Omit<Product, 'id'> | Product) => void;
    categories: Category[];
    initialData?: Product | null;
}

const emptyProduct: Omit<Product, 'id'> = {
    name: '',
    price: 0,
    image: '',
    categoryId: '',
    ingredients: {
        main: [],
        extras: [],
        removable: []
    },
    portions: [],
    isActive: true,
    discount: null
};

export default function ProductModal({ isOpen, onClose, onSubmit, categories, initialData }: ProductModalProps) {
    const [formData, setFormData] = useState<Omit<Product, 'id'> | Product>(emptyProduct);

    // Temp states for adding items
    const [mainIngInput, setMainIngInput] = useState('');
    const [removableIngInput, setRemovableIngInput] = useState('');
    const [extraInput, setExtraInput] = useState({ name: '', price: '' });
    const [portionInput, setPortionInput] = useState({ name: '', price: '', gram: '' });

    useEffect(() => {
        if (isOpen) {
            setFormData(initialData || { ...emptyProduct, categoryId: categories[0]?.id || '' });
            // Reset temp inputs
            setMainIngInput('');
            setRemovableIngInput('');
            setExtraInput({ name: '', price: '' });
            setPortionInput({ name: '', price: '', gram: '' });
        }
    }, [isOpen, initialData, categories]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    // Helpes
    const addMainIngredient = () => {
        if (!mainIngInput.trim()) return;
        setFormData({
            ...formData,
            ingredients: {
                ...formData.ingredients,
                main: [...formData.ingredients.main, mainIngInput.trim()]
            }
        });
        setMainIngInput('');
    };

    const removeMainIngredient = (index: number) => {
        const updated = [...formData.ingredients.main];
        updated.splice(index, 1);
        setFormData({
            ...formData,
            ingredients: { ...formData.ingredients, main: updated }
        });
    };

    const addRemovableIngredient = () => {
        if (!removableIngInput.trim()) return;
        setFormData({
            ...formData,
            ingredients: {
                ...formData.ingredients,
                removable: [...formData.ingredients.removable, removableIngInput.trim()]
            }
        });
        setRemovableIngInput('');
    };

    const removeRemovableIngredient = (index: number) => {
        const updated = [...formData.ingredients.removable];
        updated.splice(index, 1);
        setFormData({
            ...formData,
            ingredients: { ...formData.ingredients, removable: updated }
        });
    };

    const addExtra = () => {
        if (!extraInput.name.trim() || !extraInput.price) return;
        setFormData({
            ...formData,
            ingredients: {
                ...formData.ingredients,
                extras: [...formData.ingredients.extras, { name: extraInput.name.trim(), price: Number(extraInput.price) }]
            }
        });
        setExtraInput({ name: '', price: '' });
    };

    const removeExtra = (index: number) => {
        const updated = [...formData.ingredients.extras];
        updated.splice(index, 1);
        setFormData({
            ...formData,
            ingredients: { ...formData.ingredients, extras: updated }
        });
    };

    const addPortion = () => {
        if (!portionInput.name.trim() || !portionInput.price || !portionInput.gram) return;
        setFormData({
            ...formData,
            portions: [...formData.portions, {
                name: portionInput.name.trim(),
                price: Number(portionInput.price),
                gram: Number(portionInput.gram)
            }]
        });
        setPortionInput({ name: '', price: '', gram: '' });
    };

    const removePortion = (index: number) => {
        const updated = [...formData.portions];
        updated.splice(index, 1);
        setFormData({ ...formData, portions: updated });
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content large">
                <h2>{initialData ? t('pages.products.form.editTitle') : t('pages.products.form.addTitle')}</h2>
                <form onSubmit={handleSubmit} className="product-form">

                    {/* 1. Basic Information */}
                    <div className="modal-section">
                        <h3 className="modal-section-title">{t('pages.products.form.basicInfo')}</h3>
                        <div className="form-group">
                            <label>{t('pages.products.form.name')}</label>
                            <input
                                required
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                placeholder={t('pages.products.form.namePlaceholder')}
                            />
                        </div>

                        {initialData && (
                            <div className="form-group">
                                <label style={{ color: '#6b7280', fontSize: '0.85rem' }}>{t('pages.products.form.id')} (Auto)</label>
                                <input
                                    value={initialData.id}
                                    disabled
                                    readOnly
                                    style={{ background: '#f3f4f6', color: '#6b7280', fontFamily: 'monospace' }}
                                />
                            </div>
                        )}
                        <div className="form-row">
                            <div className="form-group">
                                <label>{t('pages.products.form.price')}</label>
                                <input
                                    type="number"
                                    required
                                    min="0"
                                    step="0.01"
                                    value={formData.price}
                                    onChange={e => setFormData({ ...formData, price: Number(e.target.value) })}
                                />
                            </div>
                            <div className="form-group">
                                <label>{t('pages.products.form.category')}</label>
                                <select
                                    value={formData.categoryId}
                                    onChange={e => setFormData({ ...formData, categoryId: e.target.value })}
                                >
                                    <option value="" disabled>{t('pages.products.form.selectCategory')}</option>
                                    {categories.map(c => (
                                        <option key={c.id} value={c.id}>{c.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* 2. Product Image */}
                    <div className="modal-section">
                        <h3 className="modal-section-title">{t('pages.products.form.imageSection')}</h3>
                        <div className="form-group">
                            <label>{t('pages.products.form.imageUrl')}</label>
                            <div className="image-row">
                                <input
                                    value={formData.image}
                                    onChange={e => setFormData({ ...formData, image: e.target.value })}
                                    placeholder="https://..."
                                />
                                <button type="button" className="secondary" title="Upload">{t('pages.products.form.upload')}</button>
                                {formData.image && (
                                    <div className="image-preview">
                                        <img src={formData.image} alt="Preview" />
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* 3. Main Ingredients */}
                    <div className="modal-section">
                        <h3 className="modal-section-title">{t('pages.products.form.mainIngredients')}</h3>
                        <div className="add-row">
                            <input
                                value={mainIngInput}
                                onChange={e => setMainIngInput(e.target.value)}
                                placeholder={t('pages.products.form.addIngredientPlaceholder')}
                                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addMainIngredient())}
                            />
                            <button type="button" className="secondary" onClick={addMainIngredient}>+</button>
                        </div>
                        <div className="chip-container">
                            {formData.ingredients.main.map((ing, idx) => (
                                <span key={idx} className="chip">
                                    {ing}
                                    <span className="chip-remove" onClick={() => removeMainIngredient(idx)}>×</span>
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* 4. Optional Add-ons */}
                    <div className="modal-section">
                        <h3 className="modal-section-title">{t('pages.products.form.extras')}</h3>
                        <div className="add-row">
                            <input
                                value={extraInput.name}
                                onChange={e => setExtraInput({ ...extraInput, name: e.target.value })}
                                placeholder={t('pages.products.form.extraNamePlaceholder')}
                            />
                            <input
                                type="number"
                                placeholder={t('pages.products.form.extraPricePlaceholder')}
                                style={{ maxWidth: '100px' }}
                                value={extraInput.price}
                                onChange={e => setExtraInput({ ...extraInput, price: e.target.value })}
                            />
                            <button type="button" className="secondary" onClick={addExtra}>+</button>
                        </div>
                        <div className="item-list">
                            {formData.ingredients.extras.map((extra, idx) => (
                                <div key={idx} className="item-row">
                                    <span className="item-info">
                                        <span>{extra.name}</span>
                                        <span style={{ color: '#f97316' }}>+{extra.price} ₺</span>
                                    </span>
                                    <span className="chip-remove" onClick={() => removeExtra(idx)}>×</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* 5. Removable Ingredients */}
                    <div className="modal-section">
                        <h3 className="modal-section-title">{t('pages.products.form.removables')}</h3>
                        <div className="add-row">
                            <input
                                value={removableIngInput}
                                onChange={e => setRemovableIngInput(e.target.value)}
                                placeholder={t('pages.products.form.removablePlaceholder')}
                                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addRemovableIngredient())}
                            />
                            <button type="button" className="secondary" onClick={addRemovableIngredient}>+</button>
                        </div>
                        <div className="chip-container">
                            {formData.ingredients.removable.map((item, idx) => (
                                <span key={idx} className="chip">
                                    {item}
                                    <span className="chip-remove" onClick={() => removeRemovableIngredient(idx)}>×</span>
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* 6. Portions */}
                    <div className="modal-section">
                        <h3 className="modal-section-title">{t('pages.products.form.portions')}</h3>
                        <div className="add-row">
                            <input
                                value={portionInput.name}
                                onChange={e => setPortionInput({ ...portionInput, name: e.target.value })}
                                placeholder={t('pages.products.form.portionNamePlaceholder')}
                            />
                            <input
                                type="number"
                                placeholder={t('pages.products.form.portionGramPlaceholder')}
                                style={{ maxWidth: '100px' }}
                                value={portionInput.gram}
                                onChange={e => setPortionInput({ ...portionInput, gram: e.target.value })}
                            />
                            <input
                                type="number"
                                placeholder={t('pages.products.form.portionPricePlaceholder')}
                                style={{ maxWidth: '100px' }}
                                value={portionInput.price}
                                onChange={e => setPortionInput({ ...portionInput, price: e.target.value })}
                            />
                            <button type="button" className="secondary" onClick={addPortion}>+</button>
                        </div>
                        <div className="item-list">
                            {formData.portions.map((portion, idx) => (
                                <div key={idx} className="item-row">
                                    <span className="item-info">
                                        <span>{portion.name} ({portion.gram}g)</span>
                                        <span style={{ color: '#f97316' }}>{portion.price} ₺</span>
                                    </span>
                                    <span className="chip-remove" onClick={() => removePortion(idx)}>×</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* 7. Discount Configuration */}
                    <div className="modal-section">
                        <h3 className="modal-section-title">{t('pages.products.form.discountStatus')}</h3>
                        <div className="form-row">
                            <div className="form-group">
                                <label>{t('pages.products.form.discountType')}</label>
                                <select
                                    value={formData.discount?.type || ''}
                                    onChange={e => {
                                        const type = e.target.value as 'percent' | 'amount';
                                        setFormData({
                                            ...formData,
                                            discount: type ? { type, value: formData.discount?.value || 0 } : null
                                        });
                                    }}
                                >
                                    <option value="">{t('pages.products.form.noDiscount')}</option>
                                    <option value="percent">{t('pages.products.form.percentage')}</option>
                                    <option value="amount">{t('pages.products.form.amount')}</option>
                                </select>
                            </div>
                            {formData.discount && (
                                <div className="form-group">
                                    <label>{t('pages.products.form.discountValue')}</label>
                                    <input
                                        type="number"
                                        min="0"
                                        value={formData.discount.value || ''}
                                        onChange={e => setFormData({
                                            ...formData,
                                            discount: { ...formData.discount!, value: Number(e.target.value) }
                                        })}
                                    />
                                </div>
                            )}
                        </div>
                        <div className="form-group" style={{ marginTop: '1rem' }}>
                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontWeight: 600 }}>
                                <input
                                    type="checkbox"
                                    checked={formData.isActive}
                                    onChange={e => setFormData({ ...formData, isActive: e.target.checked })}
                                    style={{ width: '1.2rem', height: '1.2rem' }}
                                />
                                {t('pages.products.form.activeProduct')}
                            </label>
                        </div>
                    </div>

                    <div className="modal-actions">
                        <button type="button" className="secondary" onClick={onClose}>{t('pages.products.form.cancel')}</button>
                        <button type="submit" className="primary">
                            {initialData ? t('pages.products.form.update') : t('pages.products.form.save')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
