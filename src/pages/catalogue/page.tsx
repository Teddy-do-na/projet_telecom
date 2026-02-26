
import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Navbar from "../../components/feature/Navbar";
import Footer from "../../components/feature/Footer";
import WhatsAppFloat from "../../components/feature/WhatsAppFloat";
import { Link } from "react-router-dom";
import { supabase, Product, Category } from "../../lib/supabase";

export default function CataloguePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Tous");
  const [sortBy, setSortBy] = useState<string>("popularity");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000000]);
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      // Fetch categories
      const { data: categoriesData, error: categoriesError } = await supabase
        .from("categories")
        .select("*")
        .order("name");

      if (categoriesError) throw categoriesError;
      setCategories(categoriesData ?? []);

      // Fetch products with their categories
      const { data: productsData, error: productsError } = await supabase
        .from("products")
        .select(`
          *,
          category:categories(*)
        `)
        .order("created_at", { ascending: false });

      if (productsError) throw productsError;
      setProducts(productsData ?? []);
    } catch (error) {
      console.error("Erreur lors du chargement des données:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter((product) => {
    if (selectedCategory !== "Tous" && product.category?.name !== selectedCategory)
      return false;
    if (product.price < priceRange[0] || product.price > priceRange[1]) return false;
    if (
      searchQuery &&
      !product.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !product.category?.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
      return false;
    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "name") return a.name.localeCompare(b.name);
    // Default: sort by newest (popularity placeholder)
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
  });

  const getCategoryCount = (categoryName: string) => {
    return products.filter((p) => p.category?.name === categoryName).length;
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <WhatsAppFloat />

      {/* Header */}
      <div className="bg-gray-900 text-white pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-4">Nos Produits</h1>
          <p className="text-xl text-gray-300">Découvrez tous nos produits authentiques</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
          <Link to="/" className="hover:text-[#14B8A6] cursor-pointer">
            Accueil
          </Link>
          <i className="ri-arrow-right-s-line"></i>
          <span className="text-gray-900 font-medium">Nos Produits</span>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-2xl mx-auto">
            <input
              type="text"
              placeholder="Rechercher un produit, une marque..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-4 pl-14 pr-14 text-base rounded-xl border-2 border-gray-200 focus:border-[#14B8A6] focus:outline-none transition-colors"
            />
            <i className="ri-search-line absolute left-5 top-1/2 transform -translate-y-1/2 text-xl text-gray-400"></i>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-5 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <i className="ri-close-line text-xl"></i>
              </button>
            )}
          </div>
          {searchQuery && (
            <p className="text-center mt-3 text-sm text-gray-600">
              {sortedProducts.length} résultat{sortedProducts.length > 1 ? "s" : ""} pour "
              {searchQuery}"
            </p>
          )}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar - Desktop */}
            <div className="hidden lg:block lg:w-64 flex-shrink-0">
              <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-gray-900">Filtres</h3>
                  <button
                    onClick={() => {
                      setSelectedCategory("Tous");
                      setPriceRange([0, 2000000]);
                      setSearchQuery("");
                    }}
                    className="text-sm text-[#14B8A6] hover:underline cursor-pointer"
                  >
                    Réinitialiser
                  </button>
                </div>

                {/* Categories */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Catégories</h4>
                  <div className="space-y-2">
                    <button
                      onClick={() => setSelectedCategory("Tous")}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                        selectedCategory === "Tous"
                          ? "bg-gray-900 text-white"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      Tous les produits ({products.length})
                    </button>
                    {categories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.name)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                          selectedCategory === category.name
                            ? "bg-gray-900 text-white"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                      >
                        {category.name} ({getCategoryCount(category.name)})
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Prix (FCFA)</h4>
                  <div className="space-y-3">
                    <input
                      type="range"
                      min="0"
                      max="2000000"
                      step="50000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                      className="w-full"
                    />
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>0</span>
                      <span className="font-medium text-gray-900">
                        {priceRange[1].toLocaleString()} FCFA
                      </span>
                    </div>
                  </div>
                </div>

                {/* Availability */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Disponibilité</h4>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input type="checkbox" className="rounded text-gray-900" defaultChecked />
                    <span className="text-sm text-gray-700">En stock uniquement</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Mobile Filters Button */}
            <div className="lg:hidden mb-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors cursor-pointer"
              >
                <i className="ri-filter-3-line text-lg"></i>
                <span>Filtres</span>
              </button>

              {/* Mobile Filters Panel */}
              {showFilters && (
                <div
                  className="fixed inset-0 bg-black/50 z-50"
                  onClick={() => setShowFilters(false)}
                >
                  <div
                    className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-2xl overflow-y-auto"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-gray-900">Filtres</h3>
                        <button
                          onClick={() => setShowFilters(false)}
                          className="text-gray-500 hover:text-gray-700 cursor-pointer"
                        >
                          <i className="ri-close-line text-2xl"></i>
                        </button>
                      </div>

                      {/* Categories */}
                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-gray-900 mb-3">Catégories</h4>
                        <div className="space-y-2">
                          <button
                            onClick={() => {
                              setSelectedCategory("Tous");
                              setShowFilters(false);
                            }}
                            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                              selectedCategory === "Tous"
                                ? "bg-gray-900 text-white"
                                : "text-gray-700 hover:bg-gray-100"
                            }`}
                          >
                            Tous les produits ({products.length})
                          </button>
                          {categories.map((category) => (
                            <button
                              key={category.id}
                              onClick={() => {
                                setSelectedCategory(category.name);
                                setShowFilters(false);
                              }}
                              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                                selectedCategory === category.name
                                  ? "bg-gray-900 text-white"
                                  : "text-gray-700 hover:bg-gray-100"
                              }`}
                            >
                              {category.name} ({getCategoryCount(category.name)})
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Price Range */}
                      <div className="mb-6">
                        <h4 className="text-sm font-semibold text-gray-900 mb-3">Prix (FCFA)</h4>
                        <div className="space-y-3">
                          <input
                            type="range"
                            min="0"
                            max="2000000"
                            step="50000"
                            value={priceRange[1]}
                            onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                            className="w-full"
                          />
                          <div className="flex items-center justify-between text-sm text-gray-600">
                            <span>0</span>
                            <span className="font-medium text-gray-900">
                              {priceRange[1].toLocaleString()} FCFA
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setSelectedCategory("Tous");
                          setPriceRange([0, 2000000]);
                          setSearchQuery("");
                          setShowFilters(false);
                        }}
                        className="w-full px-4 py-2 text-sm text-gray-900 border border-gray-900 rounded-lg hover:bg-gray-900 hover:text-white transition-colors cursor-pointer"
                      >
                        Réinitialiser tous les filtres
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Products Grid */}
            <div className="flex-1">
              {/* Sort and Count */}
              <div className="flex items-center justify-between mb-6">
                <p className="text-sm text-gray-600">
                  <strong>{sortedProducts.length}</strong> produit
                  {sortedProducts.length > 1 ? "s" : ""}
                </p>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:border-gray-900 cursor-pointer"
                >
                  <option value="popularity">Popularité</option>
                  <option value="price-asc">Prix croissant</option>
                  <option value="price-desc">Prix décroissant</option>
                  <option value="name">Nom A-Z</option>
                </select>
              </div>

              {sortedProducts.length === 0 ? (
                <div className="text-center py-16">
                  <i className="ri-search-line text-6xl text-gray-300 mb-4"></i>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Aucun produit trouvé
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Essayez de modifier vos critères de recherche
                  </p>
                  <button
                    onClick={() => {
                      setSelectedCategory("Tous");
                      setPriceRange([0, 2000000]);
                      setSearchQuery("");
                    }}
                    className="px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Réinitialiser les filtres
                  </button>
                </div>
              ) : (
                <>
                  {/* Desktop Grid */}
                  <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {sortedProducts.map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.slug}`}
                        className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all overflow-hidden group cursor-pointer"
                        data-product-shop
                      >
                        <div className="aspect-square bg-gray-50 overflow-hidden relative">
                          <img
                            src={product.image_url}
                            alt={product.name}
                            className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform"
                          />
                          {product.is_promotion && (
                            <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-gray-900 text-white">
                              Promotion
                            </span>
                          )}
                          {product.is_new && !product.is_promotion && (
                            <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-gray-700 text-white">
                              Nouveau
                            </span>
                          )}
                        </div>
                        <div className="p-4">
                          <p className="text-xs text-gray-500 mb-1">
                            {product.category?.name || "Non catégorisé"}
                          </p>
                          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                            {product.name}
                          </h3>
                          <div className="flex items-baseline space-x-2 mb-3">
                            <span className="text-lg font-bold text-gray-900">
                              {product.price.toLocaleString()} FCFA
                            </span>
                            {product.old_price && (
                              <span className="text-sm text-gray-400 line-through">
                                {product.old_price.toLocaleString()}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center justify-between">
                            <span
                              className={`text-xs font-medium ${
                                product.stock_status === "in_stock"
                                  ? "text-gray-700"
                                  : "text-gray-500"
                              }`}
                            >
                              {product.stock_status === "in_stock"
                                ? "✓ En stock"
                                : "Bientôt disponible"}
                            </span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>

                  {/* Mobile Swiper */}
                  <div className="md:hidden">
                    <Swiper
                      modules={[Pagination, Autoplay]}
                      spaceBetween={16}
                      slidesPerView={1.2}
                      pagination={{ clickable: true }}
                      autoplay={{ delay: 3000, disableOnInteraction: false }}
                      breakpoints={{
                        480: {
                          slidesPerView: 1.5,
                        },
                        640: {
                          slidesPerView: 2,
                        },
                      }}
                      className="pb-12"
                    >
                      {sortedProducts.map((product) => (
                        <SwiperSlide key={product.id}>
                          <Link
                            to={`/product/${product.slug}`}
                            className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all overflow-hidden block cursor-pointer"
                            data-product-shop
                          >
                            <div className="aspect-square bg-gray-50 overflow-hidden relative">
                              <img
                                src={product.image_url}
                                alt={product.name}
                                className="w-full h-full object-contain p-4"
                              />
                              {product.is_promotion && (
                                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-gray-900 text-white">
                                  Promotion
                                </span>
                              )}
                              {product.is_new && !product.is_promotion && (
                                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-gray-700 text-white">
                                  Nouveau
                                </span>
                              )}
                            </div>
                            <div className="p-4">
                              <p className="text-xs text-gray-500 mb-1">
                                {product.category?.name || "Non catégorisé"}
                              </p>
                              <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                                {product.name}
                              </h3>
                              <div className="flex items-baseline space-x-2 mb-3">
                                <span className="text-lg font-bold text-gray-900">
                                  {product.price.toLocaleString()} FCFA
                                </span>
                                {product.old_price && (
                                  <span className="text-sm text-gray-400 line-through">
                                    {product.old_price.toLocaleString()}
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center justify-between">
                                <span
                                  className={`text-xs font-medium ${
                                    product.stock_status === "in_stock"
                                      ? "text-gray-700"
                                      : "text-gray-500"
                                  }`}
                                >
                                  {product.stock_status === "in_stock"
                                    ? "✓ En stock"
                                    : "Bientôt disponible"}
                                </span>
                              </div>
                            </div>
                          </Link>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
