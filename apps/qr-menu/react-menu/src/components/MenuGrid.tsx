import { useState, useMemo, useEffect } from 'react'
import { useMenu, type Product } from '../context/MenuContext'
import ProductCard from './ProductCard'
import ProductModal from './ProductModal'

// Pagination config
const ITEMS_PER_PAGE = 20;

// Special value for "Tüm Ürünler"
const ALL_PRODUCTS_ID = '__ALL__';

function MenuGrid() {
    const { products, categories, loading } = useMenu();

    // State
    const [activeCategory, setActiveCategory] = useState<string>(ALL_PRODUCTS_ID);
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Sort categories by order (if available) or keep original order
    const sortedCategories = useMemo(() => {
        return [...categories].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    }, [categories]);

    // Get all active products sorted by category order, then by insertion order
    const allActiveProducts = useMemo(() => {
        // Filter only active products
        const activeProducts = products.filter(p => p.isActive !== false);

        // Create category order map for sorting
        const categoryOrderMap = new Map<string, number>();
        sortedCategories.forEach((cat, index) => {
            categoryOrderMap.set(cat.id, index);
        });

        // Sort products: first by category order, then preserve original array order (insertion order)
        return [...activeProducts].sort((a, b) => {
            const catOrderA = categoryOrderMap.get(a.categoryId) ?? 999;
            const catOrderB = categoryOrderMap.get(b.categoryId) ?? 999;
            return catOrderA - catOrderB;
        });
    }, [products, sortedCategories]);

    // Filter products based on selected category
    const filteredProducts = useMemo(() => {
        if (activeCategory === ALL_PRODUCTS_ID) {
            return allActiveProducts;
        }
        return allActiveProducts.filter(product => product.categoryId === activeCategory);
    }, [allActiveProducts, activeCategory]);

    // Calculate pagination
    const totalPages = useMemo(() => {
        return Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
    }, [filteredProducts.length]);

    // Get visible products for current page
    const visibleProducts = useMemo(() => {
        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;
        return filteredProducts.slice(startIndex, endIndex);
    }, [filteredProducts, currentPage]);

    // Reset to page 1 when category changes
    useEffect(() => {
        setCurrentPage(1);
    }, [activeCategory]);

    // Handle page becoming empty after product deletion
    useEffect(() => {
        if (currentPage > totalPages && totalPages > 0) {
            setCurrentPage(totalPages);
        }
    }, [currentPage, totalPages]);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isMobileMenuOpen]);

    // Handlers
    const handleCategoryChange = (categoryId: string) => {
        setActiveCategory(categoryId);
        setIsMobileMenuOpen(false);
    };

    const handleProductClick = (product: Product) => {
        setSelectedProduct(product);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setTimeout(() => setSelectedProduct(null), 300);
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        document.getElementById('menu-section')?.scrollIntoView({ behavior: 'smooth' });
    };

    // Get display name for current filter
    const getDisplayName = () => {
        if (activeCategory === ALL_PRODUCTS_ID) {
            return 'Tüm Ürünler';
        }
        return categories.find(c => c.id === activeCategory)?.name || '';
    };

    // Loading state
    if (loading) {
        return (
            <section id="menu-section" className="menu-full">
                <div className="menu-inner">
                    <div className="empty-category">
                        <p>Menü yükleniyor...</p>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section id="menu-section" className="menu-full">
            <div className="menu-inner">
                {/* Mobile Hamburger Button */}
                <button
                    className="mobile-menu-toggle"
                    onClick={() => setIsMobileMenuOpen(true)}
                    aria-label="Kategori menüsünü aç"
                >
                    <span className="hamburger-icon">
                        <span></span>
                        <span></span>
                        <span></span>
                    </span>
                    <span className="current-category">{getDisplayName()}</span>
                </button>

                {/* Mobile Slide Menu */}
                <div className={`mobile-menu-overlay ${isMobileMenuOpen ? 'open' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>
                    <div className="mobile-menu-panel" onClick={e => e.stopPropagation()}>
                        <div className="mobile-menu-header">
                            <h3>Kategoriler</h3>
                            <button className="mobile-menu-close" onClick={() => setIsMobileMenuOpen(false)}>×</button>
                        </div>
                        <nav className="mobile-menu-nav">
                            {/* Tüm Ürünler - Always first */}
                            <button
                                className={`mobile-menu-item ${activeCategory === ALL_PRODUCTS_ID ? 'active' : ''}`}
                                onClick={() => handleCategoryChange(ALL_PRODUCTS_ID)}
                            >
                                Tüm Ürünler
                            </button>
                            {/* Category list */}
                            {sortedCategories.map(category => (
                                <button
                                    key={category.id}
                                    className={`mobile-menu-item ${activeCategory === category.id ? 'active' : ''}`}
                                    onClick={() => handleCategoryChange(category.id)}
                                >
                                    {category.name}
                                </button>
                            ))}
                        </nav>
                    </div>
                </div>

                {/* Desktop Category Tabs */}
                <div className="category-tabs desktop-only">
                    {/* Tüm Ürünler - Always first */}
                    <button
                        className={`tab-btn ${activeCategory === ALL_PRODUCTS_ID ? 'active' : ''}`}
                        onClick={() => handleCategoryChange(ALL_PRODUCTS_ID)}
                    >
                        Tüm Ürünler
                    </button>
                    {sortedCategories.map(category => (
                        <button
                            key={category.id}
                            className={`tab-btn ${activeCategory === category.id ? 'active' : ''}`}
                            onClick={() => handleCategoryChange(category.id)}
                        >
                            {category.name}
                        </button>
                    ))}
                </div>

                {/* Products Grid */}
                {visibleProducts.length > 0 ? (
                    <>
                        <div className="menu-grid">
                            {visibleProducts.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    name={product.name}
                                    price={product.price}
                                    image={product.image}
                                    onClick={() => handleProductClick(product)}
                                />
                            ))}
                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="pagination">
                                <button
                                    className="pagination-btn"
                                    onClick={() => handlePageChange(currentPage - 1)}
                                    disabled={currentPage === 1}
                                >
                                    ‹
                                </button>

                                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                    <button
                                        key={page}
                                        className={`pagination-btn ${currentPage === page ? 'active' : ''}`}
                                        onClick={() => handlePageChange(page)}
                                    >
                                        {page}
                                    </button>
                                ))}

                                <button
                                    className="pagination-btn"
                                    onClick={() => handlePageChange(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                >
                                    ›
                                </button>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="empty-category">
                        <p>{getDisplayName() ? `${getDisplayName()} içinde henüz ürün bulunmamaktadır.` : 'Henüz ürün bulunmamaktadır.'}</p>
                    </div>
                )}
            </div>

            {/* Product Modal */}
            <ProductModal
                product={selectedProduct}
                isOpen={isModalOpen}
                onClose={handleCloseModal}
            />
        </section>
    )
}

export default MenuGrid
