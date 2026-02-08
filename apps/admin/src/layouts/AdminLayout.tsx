import { ReactNode, useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { t } from '../i18n';

export default function AdminLayout({ children }: { children: ReactNode }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const location = useLocation();

    // Close sidebar on route change
    useEffect(() => {
        setIsSidebarOpen(false);
    }, [location.pathname]);

    return (
        <div className="admin-layout">
            {/* Mobile Header */}
            <div className="mobile-header">
                <div className="mobile-logo">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="24" height="24" rx="6" fill="#F97316" />
                        <path d="M17 12L7 12" stroke="white" strokeWidth="2" strokeLinecap="round" />
                        <path d="M12 17L12 7" stroke="white" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    <div className="mobile-brand">
                        <div className="brand-name">{t('sidebar.brand')}</div>
                        <div className="brand-subtitle">{t('layout.subtitle')}</div>
                    </div>
                </div>
                <button
                    className="hamburger-btn"
                    onClick={() => setIsSidebarOpen(true)}
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="3" y1="12" x2="21" y2="12"></line>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                </button>
            </div>

            {/* Overlay */}
            {isSidebarOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            <Sidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            <main className="main-content">
                {children}
            </main>
        </div>
    );
}
