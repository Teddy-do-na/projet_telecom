
import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const HomePage = lazy(() => import('../pages/home/page'));
const CataloguePage = lazy(() => import('../pages/catalogue/page'));
const ProductPage = lazy(() => import('../pages/product/page'));
const ServicesPage = lazy(() => import('../pages/services/page'));
const ContactPage = lazy(() => import('../pages/contact/page'));
const NotFoundPage = lazy(() => import('../pages/NotFound'));

// Auth pages
const LoginPage = lazy(() => import('../pages/auth/login/page'));
const SignupPage = lazy(() => import('../pages/auth/signup/page'));

// Admin pages
const AdminDashboard = lazy(() => import('../pages/admin/dashboard/page'));
const AdminProductsPage = lazy(() => import('../pages/admin/products/page'));
const NewProductPage = lazy(() => import('../pages/admin/products/new/page'));
const EditProductPage = lazy(() => import('../pages/admin/products/edit/[id]/page'));
const AdminCategoriesPage = lazy(() => import('../pages/admin/categories/page'));

const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/nos-produits',
    element: <CataloguePage />,
  },
  {
    path: '/catalogue',
    element: <CataloguePage />,
  },
  {
    path: '/produit/:id',
    element: <ProductPage />,
  },
  {
    path: '/product/:id',
    element: <ProductPage />,
  },
  {
    path: '/services',
    element: <ServicesPage />,
  },
  {
    path: '/contact',
    element: <ContactPage />,
  },
  {
    path: '/auth/login',
    element: <LoginPage />,
  },
  {
    path: '/auth/signup',
    element: <SignupPage />,
  },
  {
    path: '/admin/dashboard',
    element: <AdminDashboard />,
  },
  {
    path: '/admin/products',
    element: <AdminProductsPage />,
  },
  {
    path: '/admin/products/new',
    element: <NewProductPage />,
  },
  {
    path: '/admin/products/edit/:id',
    element: <EditProductPage />,
  },
  {
    path: '/admin/categories',
    element: <AdminCategoriesPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];

export default routes;
