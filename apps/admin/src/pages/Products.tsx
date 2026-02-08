import { useEffect, useState } from 'react';
import ProductModal from '../components/ProductModal';
import ConfirmModal from '../components/ConfirmModal';
import { t } from '../i18n';
import { useMenuStore } from '../store/useMenuStore';
import { useAuthStore } from '../store/useAuthStore';
import { Product } from '../types';
import LazyImage from '../components/LazyImage';

export default function Products() {
    // Get state and actions from store
    const {
        products,
        categories,
        fetchProducts,
        fetchCategories,
        addProduct,
        updateProduct,
        deleteProduct
    } = useMenuStore();

    // Get permissions from auth store
    const { canEdit, canDelete } = useAuthStore();

    // Modal States
    const [isProductModalOpen, setIsProductModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
    const [deletingProductId, setDeletingProductId] = useState<string | null>(null);

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 10;

    // Fetch data on mount
    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, [fetchProducts, fetchCategories]);

    const getCategoryName = (categoryId: string) => {
        const category = categories.find(c => c.id === categoryId);
        return category ? category.name : t('pages.products.form.unknownCategory');
    };

    const handleCreateOrUpdate = (productData: Omit<Product, 'id'> | Product) => {
        if ('id' in productData) {
            // Update existing
            updateProduct(productData as Product);
        } else {
            // Create new
            addProduct(productData);
        }
        setIsProductModalOpen(false);
        setEditingProduct(null);
    };

    const handleDelete = () => {
        if (deletingProductId) {
            deleteProduct(deletingProductId);
            setDeletingProductId(null);
            setIsConfirmModalOpen(false);
        }
    };

    const toggleStatus = (id: string) => {
        const product = products.find(p => p.id === id);
        if (product) {
            updateProduct({ ...product, isActive: !product.isActive });
        }
    };

    // Pagination Logic
    const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);
    const paginatedProducts = products.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    return (
        <div className="dashboard-layout">
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <div>
                    <h1 style={{ marginBottom: '0' }}>{t('pages.products.title')}</h1>
                </div>
                <button
                    className="primary"
                    onClick={() => {
                        setEditingProduct(null);
                        setIsProductModalOpen(true);
                    }}
                    style={{ padding: '0.75rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    disabled={!canEdit()}
                    title={!canEdit() ? 'Bu işlem için yetkiniz yok' : ''}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                    {t('pages.products.addButton')}
                </button>
            </div>


            <>
                {/* Desktop Table View */}
                <div className="desktop-table-wrapper">
                    <div className="product-card products-table">
                        <table>
                            <thead>
                                <tr>
                                    <th style={{ width: '80px', paddingLeft: '1.5rem' }}>ID</th>
                                    <th style={{ width: '80px' }}>{t('pages.products.tableImage')}</th>
                                    <th>{t('pages.products.tableName')}</th>
                                    <th>{t('pages.products.tableCategory')}</th>
                                    <th>{t('pages.products.tablePrice')}</th>
                                    <th>{t('pages.products.tableStatus')}</th>
                                    <th className="product-actions-cell">{t('pages.products.tableActions')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginatedProducts.map(product => {
                                    const isDiscounted = product.discount && product.discount.value && product.discount.value > 0;
                                    const finalPrice = isDiscounted && product.discount?.type === 'percent'
                                        ? product.price * (1 - (product.discount.value! / 100))
                                        : isDiscounted && product.discount?.type === 'amount'
                                            ? product.price - product.discount.value!
                                            : product.price;

                                    const contentStyle = {
                                        opacity: product.isActive ? 1 : 0.5,
                                        transition: 'opacity 0.2s',
                                    };

                                    return (
                                        <tr key={product.id}>
                                            <td style={{ paddingLeft: '1.5rem', color: '#6b7280', fontFamily: 'monospace', fontSize: '0.85rem', fontWeight: 500 }}>
                                                <div style={contentStyle}>
                                                    {product.id.slice(-6).toUpperCase()}
                                                </div>
                                            </td>
                                            <td className="image-cell">
                                                <div className="product-image-wrapper">
                                                    {product.image ? (
                                                        <LazyImage src={product.image} alt={product.name} className="product-image" />
                                                    ) : (
                                                        <span style={{ fontSize: '10px', color: '#9ca3af' }}>{t('pages.products.form.noImage')}</span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="name-cell">
                                                <div className="product-name-wrapper" style={contentStyle}>
                                                    <span className="product-name">{product.name}</span>
                                                </div>
                                            </td>
                                            <td className="category-cell">
                                                <div className="product-category">{getCategoryName(product.categoryId)}</div>
                                            </td>
                                            <td className="price-cell">
                                                <div style={contentStyle}>
                                                    {isDiscounted ? (
                                                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', lineHeight: 1.2 }}>
                                                            <span style={{ textDecoration: 'line-through', color: '#9ca3af', fontSize: '0.75rem' }}>
                                                                {product.price} ₺
                                                            </span>
                                                            <span style={{ color: '#f97316', fontWeight: 600 }}>
                                                                {finalPrice.toFixed(2)} ₺
                                                            </span>
                                                        </div>
                                                    ) : (
                                                        <span style={{ fontWeight: 600, color: '#111827' }}>
                                                            {product.price} ₺
                                                        </span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="status-cell">
                                                <span className={`badge ${product.isActive ? 'active' : 'passive'}`}>
                                                    {product.isActive ? t('pages.products.statusActive') : t('pages.products.statusPassive')}
                                                </span>
                                            </td>
                                            <td className="product-actions-cell">
                                                <div className="product-actions">
                                                    <button
                                                        className="icon-btn action"
                                                        title={!canEdit() ? 'Bu işlem için yetkiniz yok' : t('actions.edit')}
                                                        onClick={() => {
                                                            setEditingProduct(product);
                                                            setIsProductModalOpen(true);
                                                        }}
                                                        disabled={!canEdit()}
                                                    >
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                                                    </button>
                                                    <button
                                                        className="icon-btn action"
                                                        title={t('actions.discount')}
                                                        onClick={() => {
                                                            setEditingProduct(product);
                                                            setIsProductModalOpen(true);
                                                        }}
                                                    >
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="5" x2="5" y2="19"></line><circle cx="6.5" cy="6.5" r="2.5"></circle><circle cx="17.5" cy="17.5" r="2.5"></circle></svg>
                                                    </button>
                                                    <button
                                                        className="icon-btn action"
                                                        title={product.isActive ? t('actions.deactivate') : t('actions.activate')}
                                                        onClick={() => toggleStatus(product.id)}
                                                        style={{ color: product.isActive ? '#10b981' : '#9ca3af' }}
                                                    >
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18.36 6.64a9 9 0 1 1-12.73 0"></path><line x1="12" y1="2" x2="12" y2="12"></line></svg>
                                                    </button>
                                                    <button
                                                        className="icon-btn action danger"
                                                        title={!canDelete() ? 'Bu işlem için yetkiniz yok' : t('actions.delete')}
                                                        onClick={() => {
                                                            setDeletingProductId(product.id);
                                                            setIsConfirmModalOpen(true);
                                                        }}
                                                        disabled={!canDelete()}
                                                    >
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Mobile Card List View */}
                <div className="mobile-card-list">
                    {paginatedProducts.map(product => {
                        const isDiscounted = product.discount && product.discount.value && product.discount.value > 0;
                        const finalPrice = isDiscounted && product.discount?.type === 'percent'
                            ? product.price * (1 - (product.discount.value! / 100))
                            : isDiscounted && product.discount?.type === 'amount'
                                ? product.price - product.discount.value!
                                : product.price;

                        return (
                            <div key={product.id} className="mobile-product-card" style={{ opacity: product.isActive ? 1 : 0.7 }}>
                                <div className="mobile-card-header">
                                    <div className="mobile-card-image">
                                        {product.image ? (
                                            <LazyImage src={product.image} alt={product.name} className="product-image" />
                                        ) : (
                                            <span style={{ fontSize: '10px', color: '#9ca3af' }}>{t('pages.products.form.noImage')}</span>
                                        )}
                                    </div>
                                    <div className="mobile-card-info">
                                        <div className="mobile-card-name">{product.name}</div>
                                        <div className="mobile-card-category">{getCategoryName(product.categoryId)}</div>
                                        <div className="mobile-card-price">
                                            {isDiscounted ? (
                                                <>
                                                    <span className="original-price">{product.price} ₺</span>
                                                    <span className="discounted-price">{finalPrice.toFixed(2)} ₺</span>
                                                </>
                                            ) : (
                                                <span className="current-price">{product.price} ₺</span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="mobile-card-status">
                                        <span className={`badge ${product.isActive ? 'active' : 'passive'}`}>
                                            {product.isActive ? t('pages.products.statusActive') : t('pages.products.statusPassive')}
                                        </span>
                                    </div>
                                </div>
                                <div className="mobile-card-actions">
                                    <button
                                        className="mobile-action-btn"
                                        onClick={() => {
                                            setEditingProduct(product);
                                            setIsProductModalOpen(true);
                                        }}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                                        <span>{t('actions.edit')}</span>
                                    </button>
                                    <button
                                        className="mobile-action-btn"
                                        onClick={() => {
                                            setEditingProduct(product);
                                            setIsProductModalOpen(true);
                                        }}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="5" x2="5" y2="19"></line><circle cx="6.5" cy="6.5" r="2.5"></circle><circle cx="17.5" cy="17.5" r="2.5"></circle></svg>
                                        <span>{t('actions.discount')}</span>
                                    </button>
                                    <button
                                        className="mobile-action-btn"
                                        onClick={() => toggleStatus(product.id)}
                                        style={{ color: product.isActive ? '#10b981' : '#9ca3af' }}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18.36 6.64a9 9 0 1 1-12.73 0"></path><line x1="12" y1="2" x2="12" y2="12"></line></svg>
                                        <span>{product.isActive ? t('actions.deactivate') : t('actions.activate')}</span>
                                    </button>
                                    <button
                                        className="mobile-action-btn danger"
                                        onClick={() => {
                                            setDeletingProductId(product.id);
                                            setIsConfirmModalOpen(true);
                                        }}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                                        <span>{t('actions.delete')}</span>
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </>

            {/* Pagination Controls */}
            {totalPages > 1 && (
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
                    <button
                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        style={{
                            padding: '0.5rem 1rem',
                            border: '1px solid #e5e7eb',
                            background: 'white',
                            borderRadius: '6px',
                            cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                            opacity: currentPage === 1 ? 0.5 : 1
                        }}
                    >
                        {t('pages.products.pagination.previous')}
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                        <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            style={{
                                padding: '0.5rem 1rem',
                                border: page === currentPage ? 'none' : '1px solid #e5e7eb',
                                background: page === currentPage ? 'var(--primary-color)' : 'white',
                                color: page === currentPage ? 'white' : '#374151',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontWeight: 500
                            }}
                        >
                            {page}
                        </button>
                    ))}
                    <button
                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                        style={{
                            padding: '0.5rem 1rem',
                            border: '1px solid #e5e7eb',
                            background: 'white',
                            borderRadius: '6px',
                            cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                            opacity: currentPage === totalPages ? 0.5 : 1
                        }}
                    >
                        {t('pages.products.pagination.next')}
                    </button>
                </div>
            )}

            <ProductModal
                isOpen={isProductModalOpen}
                onClose={() => setIsProductModalOpen(false)}
                onSubmit={handleCreateOrUpdate}
                categories={categories}
                initialData={editingProduct}
            />

            <ConfirmModal
                isOpen={isConfirmModalOpen}
                onClose={() => setIsConfirmModalOpen(false)}
                onConfirm={handleDelete}
                title={t('delete.product.title')}
                message={t('delete.product.description')}
                cancelText={t('delete.cancel')}
                confirmText={t('delete.confirm')}
            />
        </div>
    );
}
