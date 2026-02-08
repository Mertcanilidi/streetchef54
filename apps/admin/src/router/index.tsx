import { ReactNode } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import Login from '../pages/Login';
import Dashboard from '../pages/Dashboard';
import Products from '../pages/Products';
import Categories from '../pages/Categories';
import Settings from '../pages/Settings';
import AdminLayout from '../layouts/AdminLayout';

// Simple protected route wrapper
const ProtectedRoute = ({ children }: { children: ReactNode }) => {
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return <AdminLayout>{children}</AdminLayout>;
};

export const router = createBrowserRouter([
    {
        path: '/login',
        element: <Login />,
    },
    {
        path: '/dashboard',
        element: (
            <ProtectedRoute>
                <Dashboard />
            </ProtectedRoute>
        ),
    },
    {
        path: '/products',
        element: (
            <ProtectedRoute>
                <Products />
            </ProtectedRoute>
        ),
    },
    {
        path: '/categories',
        element: (
            <ProtectedRoute>
                <Categories />
            </ProtectedRoute>
        ),
    },
    {
        path: '/settings',
        element: (
            <ProtectedRoute>
                <Settings />
            </ProtectedRoute>
        ),
    },
    {
        path: '/',
        element: <Navigate to="/dashboard" replace />,
    },
], {
    basename: '/admin'
});
