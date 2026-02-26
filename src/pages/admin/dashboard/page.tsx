import { useEffect, useState } from 'react';
import { supabase } from '../../../lib/supabase';
import { Link, useNavigate } from 'react-router-dom';
import AdminSidebar from '../../../components/feature/AdminSidebar';

interface Stats {
  totalProducts: number;
  totalCategories: number;
  lowStock: number;
  recentProducts: number;
}

interface Product {
  id: string;
  name: string;
  price: number;
  image_url: string;
  stock: number;
  created_at: string;
}

interface CategoryStats {
  category: string;
  count: number;
}

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const [stats, setStats] = useState<Stats>({
    totalProducts: 0,
    totalCategories: 0,
    lowStock: 0,
    recentProducts: 0
  });
  const [recentProducts, setRecentProducts] = useState<Product[]>([]);
  const [categoryStats, setCategoryStats] = useState<CategoryStats[]>([]);
  const [totalValue, setTotalValue] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
    loadDashboardData();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      navigate('/auth/login');
    }
  };

  const loadDashboardData = async () => {
    try {
      const [productsRes, categoriesRes, recentRes] = await Promise.all([
        supabase.from('products').select('stock, price, category_id', { count: 'exact' }),
        supabase.from('categories').select('*', { count: 'exact' }),
        supabase.from('products').select('*').order('created_at', { ascending: false }).limit(5)
      ]);

      const lowStockCount = productsRes.data?.filter(p => p.stock < 5).length || 0;
      const recentCount = recentRes.data?.filter(p => {
        const daysDiff = (Date.now() - new Date(p.created_at).getTime()) / (1000 * 60 * 60 * 24);
        return daysDiff <= 7;
      }).length || 0;

      // Calculate total inventory value
      const inventoryValue = productsRes.data?.reduce((sum, p) => sum + (p.price * p.stock), 0) || 0;

      setStats({
        totalProducts: productsRes.count || 0,
        totalCategories: categoriesRes.count || 0,
        lowStock: lowStockCount,
        recentProducts: recentCount
      });

      setTotalValue(inventoryValue);
      setRecentProducts(recentRes.data || []);

      // Get category statistics
      if (productsRes.data && categoriesRes.data) {
        const catMap = new Map(categoriesRes.data.map(c => [c.id, c.name]));
        const catCounts = productsRes.data.reduce((acc, p) => {
          const catName = catMap.get(p.category_id) || 'Non catégorisé';
          acc[catName] = (acc[catName] || 0) + 1;
          return acc;
        }, {} as Record<string, number>);

        const catStats = Object.entries(catCounts)
          .map(([category, count]) => ({ category, count }))
          .sort((a, b) => b.count - a.count)
          .slice(0, 5);

        setCategoryStats(catStats);
      }
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/auth/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <i className="ri-loader-4-line text-4xl text-teal-600 animate-spin"></i>
          <p className="mt-4 text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <AdminSidebar activePage="dashboard" />

      {/* Main Content */}
      <div className="lg:ml-64">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
          <div className="px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="ml-12 lg:ml-0">
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Tableau de bord</h1>
                <p className="text-sm text-gray-600 mt-1 hidden sm:block">Bienvenue dans votre espace administrateur</p>
              </div>
              <Link
                to="/admin/products/new"
                className="bg-gradient-to-r from-teal-500 to-teal-600 text-white px-3 sm:px-5 py-2.5 rounded-lg font-medium hover:from-teal-600 hover:to-teal-700 transition-all flex items-center gap-2 shadow-sm whitespace-nowrap cursor-pointer text-sm sm:text-base"
              >
                <i className="ri-add-line text-lg"></i>
                <span className="hidden sm:inline">Nouveau produit</span>
              </Link>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-4 sm:p-6 lg:p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
            {/* Total Products */}
            <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                  <i className="ri-shopping-bag-line text-xl sm:text-2xl text-teal-600"></i>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 mb-1">Total Produits</p>
              <p className="text-2xl sm:text-3xl font-bold text-gray-900">{stats.totalProducts}</p>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <i className="ri-folder-line text-xl sm:text-2xl text-purple-600"></i>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 mb-1">Catégories</p>
              <p className="text-2xl sm:text-3xl font-bold text-gray-900">{stats.totalCategories}</p>
            </div>

            {/* Low Stock */}
            <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <i className="ri-alert-line text-xl sm:text-2xl text-orange-600"></i>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 mb-1">Stock Faible</p>
              <p className="text-2xl sm:text-3xl font-bold text-gray-900">{stats.lowStock}</p>
            </div>

            {/* Recent Products */}
            <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <i className="ri-time-line text-xl sm:text-2xl text-green-600"></i>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-gray-600 mb-1">Nouveaux (7j)</p>
              <p className="text-2xl sm:text-3xl font-bold text-gray-900">{stats.recentProducts}</p>
            </div>
          </div>

          {/* Analytics Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
            {/* Inventory Value */}
            <div className="bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl p-4 sm:p-6 text-white shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-lg flex items-center justify-center">
                  <i className="ri-money-dollar-circle-line text-xl sm:text-2xl"></i>
                </div>
                <i className="ri-arrow-up-line text-xl sm:text-2xl"></i>
              </div>
              <p className="text-xs sm:text-sm text-white/80 mb-1">Valeur du Stock</p>
              <p className="text-xl sm:text-3xl font-bold">{totalValue.toLocaleString()} FCFA</p>
              <p className="text-xs text-white/70 mt-2">Valeur totale de l'inventaire</p>
            </div>

            {/* Top Categories */}
            <div className="bg-white rounded-xl p-4 sm:p-6 border border-gray-100 shadow-sm">
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4">Top Catégories</h3>
              <div className="space-y-3">
                {categoryStats.length === 0 ? (
                  <p className="text-sm text-gray-500">Aucune donnée disponible</p>
                ) : (
                  categoryStats.map((cat, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center">
                          <span className="text-xs font-bold text-teal-600">{index + 1}</span>
                        </div>
                        <span className="text-sm font-medium text-gray-900">{cat.category}</span>
                      </div>
                      <span className="text-sm font-bold text-gray-900">{cat.count}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Recent Products - Mobile Cards + Desktop Table */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-4 sm:px-6 py-4 border-b border-gray-100">
              <h2 className="text-base sm:text-lg font-bold text-gray-900">Produits récents</h2>
            </div>

            {/* Desktop Table */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Produit
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Prix
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Stock
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {recentProducts.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                          <i className="ri-inbox-line text-3xl text-gray-400"></i>
                        </div>
                        <p className="text-gray-600">Aucun produit récent</p>
                      </td>
                    </tr>
                  ) : (
                    recentProducts.map((product) => (
                      <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={product.image_url}
                              alt={product.name}
                              className="w-10 h-10 rounded-lg object-cover"
                            />
                            <span className="font-medium text-gray-900 text-sm">{product.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="font-semibold text-gray-900 text-sm">
                            {product.price.toLocaleString()} FCFA
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            product.stock > 10 ? 'bg-green-100 text-green-800' :
                            product.stock > 0 ? 'bg-orange-100 text-orange-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {product.stock}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {new Date(product.created_at).toLocaleDateString('fr-FR')}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <Link
                            to={`/admin/products/edit/${product.id}`}
                            className="inline-flex items-center gap-1 text-teal-600 hover:text-teal-700 font-medium text-sm whitespace-nowrap cursor-pointer"
                          >
                            Modifier
                            <i className="ri-arrow-right-line"></i>
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="sm:hidden divide-y divide-gray-100">
              {recentProducts.length === 0 ? (
                <div className="px-4 py-12 text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <i className="ri-inbox-line text-3xl text-gray-400"></i>
                  </div>
                  <p className="text-gray-600">Aucun produit récent</p>
                </div>
              ) : (
                recentProducts.map((product) => (
                  <div key={product.id} className="p-4 flex items-center gap-3">
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 text-sm truncate">{product.name}</p>
                      <p className="text-sm font-semibold text-gray-700">{product.price.toLocaleString()} FCFA</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                          product.stock > 10 ? 'bg-green-100 text-green-800' :
                          product.stock > 0 ? 'bg-orange-100 text-orange-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          Stock: {product.stock}
                        </span>
                      </div>
                    </div>
                    <Link
                      to={`/admin/products/edit/${product.id}`}
                      className="w-9 h-9 flex items-center justify-center text-teal-600 hover:bg-teal-50 rounded-lg flex-shrink-0 cursor-pointer"
                    >
                      <i className="ri-edit-line text-lg"></i>
                    </Link>
                  </div>
                ))
              )}
            </div>

            {recentProducts.length > 0 && (
              <div className="px-4 sm:px-6 py-4 border-t border-gray-100 bg-gray-50">
                <Link
                  to="/admin/products"
                  className="text-sm text-teal-600 hover:text-teal-700 font-medium flex items-center gap-1 whitespace-nowrap cursor-pointer"
                >
                  Voir tous les produits
                  <i className="ri-arrow-right-line"></i>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
