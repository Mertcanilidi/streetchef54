import { createBrowserRouter } from 'react-router';
import LoginPage from '@/app/pages/LoginPage';
import DashboardLayout from '@/app/pages/DashboardLayout';
import DashboardHome from '@/app/pages/DashboardHome';
import ProductsPage from '@/app/pages/ProductsPage';
import ProductFormPage from '@/app/pages/ProductFormPage';
import CategoriesPage from '@/app/pages/CategoriesPage';
import SettingsPage from '@/app/pages/SettingsPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: LoginPage,
  },
  {
    path: '/login',
    Component: LoginPage,
  },
  {
    path: '/dashboard',
    Component: DashboardLayout,
    children: [
      {
        index: true,
        Component: DashboardHome,
      },
      {
        path: 'products',
        Component: ProductsPage,
      },
      {
        path: 'products/new',
        Component: ProductFormPage,
      },
      {
        path: 'products/edit/:id',
        Component: ProductFormPage,
      },
      {
        path: 'categories',
        Component: CategoriesPage,
      },
      {
        path: 'settings',
        Component: SettingsPage,
      },
    ],
  },
]);
