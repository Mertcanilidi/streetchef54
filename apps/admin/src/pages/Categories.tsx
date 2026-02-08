import { useState, useEffect } from 'react';
import ConfirmModal from '../components/ConfirmModal';
import { t } from '../i18n';
import { useMenuStore } from '../store/useMenuStore';
import { useAuthStore } from '../store/useAuthStore';
import { Category } from '../types';

type FormMode = 'none' | 'add' | 'edit';

export default function Categories() {
    // Get state and actions from store
    const {
        categories,
        products,
        fetchCategories,
        fetchProducts,
        addCategory,
        updateCategory,
        deleteCategory
    } = useMenuStore();

    // Get permissions from auth store
    const { canEdit, canDelete } = useAuthStore();

    // Form state
    const [mode, setMode] = useState<FormMode>('none');
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);
    const [categoryName, setCategoryName] = useState('');

    // Delete modal state
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
    const [deletingCategoryId, setDeletingCategoryId] = useState<string | null>(null);

    // Fetch data on mount
    useEffect(() => {
        fetchCategories();
        fetchProducts();
    }, [fetchCategories, fetchProducts]);

    // Check if category has linked products
    const hasLinkedProducts = (categoryId: string): boolean => {
        return products.some(p => p.categoryId === categoryId);
    };

    const openAddForm = () => {
        setMode('add');
        setEditingCategory(null);
        setCategoryName('');
    };

    const openEditForm = (category: Category) => {
        setMode('edit');
        setEditingCategory(category);
        setCategoryName(category.name);
    };

    const closeForm = () => {
        setMode('none');
        setEditingCategory(null);
        setCategoryName('');
    };

    const handleAdd = () => {
        if (!categoryName.trim()) return;
        addCategory({ name: categoryName.trim(), isActive: true });
        closeForm();
    };

    const handleUpdate = () => {
        if (!categoryName.trim() || !editingCategory) return;
        updateCategory({ ...editingCategory, name: categoryName.trim() });
        closeForm();
    };

    const openDeleteModal = (id: string) => {
        setDeletingCategoryId(id);
        setIsConfirmModalOpen(true);
    };

    const handleDelete = () => {
        if (deletingCategoryId && !hasLinkedProducts(deletingCategoryId)) {
            deleteCategory(deletingCategoryId);
            if (editingCategory?.id === deletingCategoryId) {
                closeForm();
            }
            setDeletingCategoryId(null);
            setIsConfirmModalOpen(false);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (mode === 'add') {
            handleAdd();
        } else if (mode === 'edit') {
            handleUpdate();
        }
    };

    // Determine if delete is blocked
    const isDeleteBlocked = deletingCategoryId ? hasLinkedProducts(deletingCategoryId) : false;

    return (
        <div className="dashboard-container">
            <header className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <div>
                    <h1 style={{ marginBottom: '0' }}>{t('pages.categories.title')}</h1>
                </div>
                {mode === 'none' && (
                    <button
                        className="primary"
                        onClick={openAddForm}
                        style={{ padding: '0.75rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        disabled={!canEdit()}
                        title={!canEdit() ? 'Bu işlem için yetkiniz yok' : ''}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                        {t('pages.categories.addButton')}
                    </button>
                )}
            </header>

            {/* Add/Edit Form */}
            {mode !== 'none' && (
                <div className="category-form-card">
                    <h3>{mode === 'add' ? t('pages.categories.addFormTitle') : t('pages.categories.editFormTitle')}</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="categoryName">{t('pages.categories.formLabel')}</label>
                            <input
                                id="categoryName"
                                type="text"
                                value={categoryName}
                                onChange={(e) => setCategoryName(e.target.value)}
                                placeholder={t('pages.categories.formPlaceholder')}
                                autoFocus
                            />
                        </div>
                        <div className="form-actions">
                            <button type="submit" className="btn primary" disabled={!categoryName.trim()}>
                                {mode === 'add' ? t('pages.categories.addAction') : t('pages.categories.updateAction')}
                            </button>
                            <button type="button" className="btn secondary" onClick={closeForm}>
                                {t('pages.categories.cancelAction')}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Categories Table */}
            <div className="product-card categories-table">
                <table>
                    <thead>
                        <tr>
                            <th style={{ width: '100px', paddingLeft: '1.5rem' }}>{t('pages.categories.tableId')}</th>
                            <th>{t('pages.categories.tableName')}</th>
                            <th style={{ width: '120px', textAlign: 'center' }}>{t('pages.categories.tableActions')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.length === 0 ? (
                            <tr>
                                <td colSpan={3} style={{ textAlign: 'center', color: '#9ca3af', padding: '2rem' }}>
                                    {t('pages.categories.emptyState')}
                                </td>
                            </tr>
                        ) : (
                            categories.map(category => (
                                <tr key={category.id}>
                                    <td style={{ paddingLeft: '1.5rem', color: '#6b7280', fontFamily: 'monospace', fontSize: '0.85rem' }}>
                                        {category.id.slice(-6).toUpperCase()}
                                    </td>
                                    <td>
                                        <span style={{ fontWeight: 500, color: '#111827' }}>{category.name}</span>
                                    </td>
                                    <td>
                                        <div className="category-actions">
                                            <button
                                                className="icon-btn action"
                                                title={!canEdit() ? 'Bu işlem için yetkiniz yok' : t('actions.edit')}
                                                onClick={() => openEditForm(category)}
                                                disabled={!canEdit()}
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                                            </button>
                                            <button
                                                className="icon-btn action danger"
                                                title={!canDelete() ? 'Bu işlem için yetkiniz yok' : t('actions.delete')}
                                                onClick={() => openDeleteModal(category.id)}
                                                disabled={!canDelete()}
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <ConfirmModal
                isOpen={isConfirmModalOpen}
                onClose={() => setIsConfirmModalOpen(false)}
                onConfirm={handleDelete}
                title={t('delete.category.title')}
                message={isDeleteBlocked ? t('delete.category.hasProducts') : t('delete.category.description')}
                cancelText={t('delete.cancel')}
                confirmText={t('delete.confirm')}
                confirmDisabled={isDeleteBlocked}
            />
        </div>
    );
}
