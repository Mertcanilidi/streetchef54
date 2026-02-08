import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { t } from '../i18n';
import { useMenuStore } from '../store/useMenuStore';

export default function Dashboard() {
    // Get state and actions from store
    const { products, categories, fetchProducts, fetchCategories } = useMenuStore();

    // Fetch data on mount
    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, [fetchProducts, fetchCategories]);

    // Calculate stats from store data
    const totalProducts = products.length;
    const activeProducts = products.filter(p => p.isActive).length;
    const passiveProducts = totalProducts - activeProducts;
    const totalCategories = categories.length;

    // Calculate product count per category for chips
    const categoryChips = categories.map(cat => ({
        name: cat.name,
        count: products.filter(p => p.categoryId === cat.id).length
    }));

    return (
        <div className="dashboard-container">
            <header className="page-header">
                <h1>{t('pages.dashboard.title')}</h1>
            </header>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-header">
                        <span>{t('pages.dashboard.totalProducts')}</span>
                        <div className="icon-box blue">📦</div>
                    </div>
                    <div className="stat-value">{totalProducts}</div>
                </div>

                <div className="stat-card">
                    <div className="stat-header">
                        <span>{t('pages.dashboard.activeProducts')}</span>
                        <div className="icon-box green">✅</div>
                    </div>
                    <div className="stat-value">{activeProducts}</div>
                </div>

                <div className="stat-card">
                    <div className="stat-header">
                        <span>{t('pages.dashboard.passiveProducts')}</span>
                        <div className="icon-box gray">🔒</div>
                    </div>
                    <div className="stat-value">{passiveProducts}</div>
                </div>

                <div className="stat-card">
                    <div className="stat-header">
                        <span>{t('pages.dashboard.totalCategories')}</span>
                        <div className="icon-box orange">📂</div>
                    </div>
                    <div className="stat-value">{totalCategories}</div>
                </div>
            </div>

            <div className="dashboard-section">
                <h3>{t('pages.dashboard.quickActions')}</h3>
                <div className="card-content">
                    <Link to="/products" className="action-btn primary">
                        <span>+</span> {t('pages.dashboard.addNewProduct')}
                    </Link>
                </div>
            </div>

            <div className="dashboard-section">
                <h3>{t('pages.dashboard.categoriesOverview')}</h3>
                <div className="card-content">
                    <div className="category-chips">
                        {categoryChips.map((cat, index) => (
                            <div key={index} className="cat-chip">
                                <span className="cat-name">{cat.name}</span>
                                <span className="cat-badge">{cat.count} {t('pages.dashboard.items')}</span>
                            </div>
                        ))}
                        {categoryChips.length === 0 && <p className="text-gray">{t('pages.dashboard.noCategories')}</p>}
                    </div>
                </div>
            </div>
        </div>
    );
}
