import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';
import WhatsAppFloat from '../../components/feature/WhatsAppFloat';
import PromotionCountdown from '../../components/feature/PromotionCountdown';
import Button from '../../components/base/Button';
import { supabase } from '../../lib/supabase';

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  old_price: number | null;
  category_id: string;
  brand: string | null;
  image_url: string;
  images: string[] | null;
  stock_status: string;
  is_promotion: boolean;
  is_new: boolean;
  is_featured: boolean;
  specifications: Record<string, string> | null;
  stock: number;
  warranty: string | null;
  category?: Category;
}

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image_url: string;
}

const testimonials = [
  {
    id: 1,
    name: 'Marie Kouam',
    role: 'Cliente fidele',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%20in%20her%2030s%20with%20natural%20lighting%20clean%20background%20headshot%20photography&width=200&height=200&seq=testimonial001&orientation=squarish',
    rating: 5,
    comment: 'Excellent service ! J\'ai achete mon iPhone chez Elvis-Telecom et je suis tres satisfaite. Produits authentiques et prix competitifs.',
    date: '15 Mars 2024'
  },
  {
    id: 2,
    name: 'Jean-Paul Nkomo',
    role: 'Client regulier',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20confident%20african%20man%20in%20his%2040s%20with%20natural%20lighting%20clean%20background%20headshot%20photography&width=200&height=200&seq=testimonial002&orientation=squarish',
    rating: 5,
    comment: 'Boutique serieuse avec un personnel accueillant. J\'ai trouve exactement ce que je cherchais. Je recommande vivement !',
    date: '8 Mars 2024'
  },
  {
    id: 3,
    name: 'Sylvie Mbarga',
    role: 'Nouvelle cliente',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20cheerful%20african%20woman%20in%20her%2020s%20with%20natural%20lighting%20clean%20background%20headshot%20photography&width=200&height=200&seq=testimonial003&orientation=squarish',
    rating: 5,
    comment: 'Livraison rapide et produit conforme a la description. Le service apres-vente est au top. Merci Elvis-Telecom !',
    date: '2 Mars 2024'
  }
];

const categoryIcons: Record<string, string> = {
  'telephones': 'ri-smartphone-line',
  'electromenager': 'ri-tv-line',
  'accessoires': 'ri-headphone-line'
};

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [promotionProducts, setPromotionProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [productCounts, setProductCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      // Fetch featured products
      const { data: productsData, error: productsError } = await supabase
        .from('products')
        .select(`
          *,
          category:categories(*)
        `)
        .order('created_at', { ascending: false })
        .limit(8);

      if (productsError) throw productsError;
      setFeaturedProducts(productsData || []);

      // Fetch promotion products
      const { data: promoData, error: promoError } = await supabase
        .from('products')
        .select(`
          *,
          category:categories(*)
        `)
        .eq('is_promotion', true)
        .limit(3);

      if (promoError) throw promoError;
      setPromotionProducts(promoData || []);

      // Fetch categories
      const { data: categoriesData, error: categoriesError } = await supabase
        .from('categories')
        .select('*');

      if (categoriesError) throw categoriesError;
      setCategories(categoriesData || []);

      // Fetch product counts per category
      if (categoriesData) {
        const counts: Record<string, number> = {};
        for (const cat of categoriesData) {
          const { count } = await supabase
            .from('products')
            .select('*', { count: 'exact', head: true })
            .eq('category_id', cat.id);
          counts[cat.id] = count || 0;
        }
        setProductCounts(counts);
      }

    } catch (error) {
      console.error('Erreur lors du chargement des donnees:', error);
    } finally {
      setLoading(false);
    }
  };

  const heroSlides = featuredProducts.slice(0, 3);

  useEffect(() => {
    if (heroSlides.length > 0) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [heroSlides.length]);

  const getBadge = (product: Product) => {
    if (product.is_promotion) return 'Promotion';
    if (product.is_new) return 'Nouveau';
    if (product.stock_status === 'low_stock') return 'Derniere piece';
    return null;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="flex items-center justify-center py-32">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <WhatsAppFloat />

      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://static.readdy.ai/image/2cc1fd764c88cec0ebc40aa19f048a3c/94b57282dd870690c9946ec32981775c.jpeg"
            alt="Boutique Elvis-Telecom Messassi"
            className="w-full h-full object-cover object-center md:object-center"
            style={{ objectPosition: 'center 30%' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>
        </div>

        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="text-center text-white space-y-6">
              <div className="flex items-center justify-center space-x-2 text-sm">
                <i className="ri-map-pin-line text-gray-300"></i>
                <span className="text-white/90">Yaounde - Messassi</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                Votre boutique d'electronique<br />a Messassi
              </h1>
              <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
                Decouvrez notre selection de telephones, electromenager et accessoires authentiques aux meilleurs prix
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Link to="/catalogue">
                  <Button size="lg" className="min-w-[200px] bg-gray-900 hover:bg-gray-800">
                    Voir nos produits
                  </Button>
                </Link>
                <a href="https://wa.me/237658627307" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="lg" className="min-w-[200px] bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-gray-900">
                    <i className="ri-whatsapp-line mr-2"></i>
                    Contactez-nous
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>

        {heroSlides.length > 1 && (
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                  currentSlide === index ? 'bg-white w-8' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        )}
      </section>

      {/* Promotions Section */}
      {promotionProducts.length > 0 && (
        <section className="py-20 bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">🔥 Promotions Limitees</h2>
              <p className="text-lg text-gray-300">Profitez de nos offres exceptionnelles avant qu'il ne soit trop tard !</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {promotionProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    {product.old_price && (
                      <div className="absolute top-4 right-4 bg-gray-900 text-white px-4 py-2 rounded-full font-bold text-lg shadow-lg">
                        -{Math.round(((product.old_price - product.price) / product.old_price) * 100)}%
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
                    
                    <div className="flex items-baseline space-x-2 mb-4">
                      <span className="text-2xl font-bold text-gray-900">
                        {product.price.toLocaleString()} FCFA
                      </span>
                      {product.old_price && (
                        <span className="text-lg text-gray-400 line-through">
                          {product.old_price.toLocaleString()}
                        </span>
                      )}
                    </div>

                    <div className="mb-4">
                      <p className="text-sm font-semibold text-gray-700 mb-3">⏰ Offre limitee :</p>
                      <PromotionCountdown endDate={new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()} />
                    </div>

                    <Link
                      to={`/produit/${product.slug}`}
                      className="block w-full text-center px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-all font-semibold whitespace-nowrap cursor-pointer"
                    >
                      Voir le produit
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Categories Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nos Categories</h2>
            <p className="text-lg text-gray-600">Explorez notre large gamme de produits</p>
          </div>

          {/* Desktop Grid */}
          <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/catalogue?category=${category.slug}`}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={category.image_url}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="w-12 h-12 flex items-center justify-center bg-gray-900 rounded-full mb-3">
                    <i className={`${categoryIcons[category.slug] || 'ri-apps-line'} text-2xl`}></i>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                  <p className="text-white/90">{productCounts[category.id] || 0} produits disponibles</p>
                </div>
              </Link>
            ))}
          </div>

          {/* Mobile Swiper */}
          <div className="md:hidden">
            <Swiper
              modules={[Pagination, Autoplay]}
              spaceBetween={20}
              slidesPerView={1}
              pagination={{ clickable: true }}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              className="pb-12"
            >
              {categories.map((category) => (
                <SwiperSlide key={category.id}>
                  <Link
                    to={`/catalogue?category=${category.slug}`}
                    className="group relative overflow-hidden rounded-2xl shadow-lg block cursor-pointer"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={category.image_url}
                        alt={category.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <div className="w-12 h-12 flex items-center justify-center bg-gray-900 rounded-full mb-3">
                        <i className={`${categoryIcons[category.slug] || 'ri-apps-line'} text-2xl`}></i>
                      </div>
                      <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                      <p className="text-white/90">{productCounts[category.id] || 0} produits disponibles</p>
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Produits Phares
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Decouvrez notre selection des meilleurs produits du moment
            </p>
          </div>

          {featuredProducts.length === 0 ? (
            <div className="text-center py-12">
              <i className="ri-inbox-line text-6xl text-gray-300 mb-4"></i>
              <p className="text-gray-500">Aucun produit disponible pour le moment</p>
            </div>
          ) : (
            <>
              {/* Desktop Grid */}
              <div className="hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {featuredProducts.map((product) => (
                  <Link
                    key={product.id}
                    to={`/produit/${product.slug}`}
                    className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all overflow-hidden group cursor-pointer"
                    data-product-shop
                  >
                    <div className="aspect-square bg-gray-50 overflow-hidden relative">
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform"
                      />
                      {getBadge(product) && (
                        <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold ${
                          getBadge(product) === 'Promotion' ? 'bg-gray-900 text-white' :
                          getBadge(product) === 'Nouveau' ? 'bg-gray-700 text-white' :
                          'bg-gray-600 text-white'
                        }`}>
                          {getBadge(product)}
                        </span>
                      )}
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-gray-500 mb-1">{product.category?.name || 'Non categorise'}</p>
                      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                      <div className="flex items-center space-x-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <i
                            key={i}
                            className={`${
                              i < 4
                                ? 'ri-star-fill text-yellow-400'
                                : 'ri-star-line text-gray-300'
                            } text-sm`}
                          ></i>
                        ))}
                        <span className="text-xs text-gray-500 ml-1">(4.5)</span>
                      </div>
                      <div className="flex items-baseline space-x-2">
                        <span className="text-lg font-bold text-gray-900">
                          {product.price.toLocaleString()} FCFA
                        </span>
                        {product.old_price && (
                          <span className="text-sm text-gray-400 line-through">
                            {product.old_price.toLocaleString()}
                          </span>
                        )}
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
                    }
                  }}
                  className="pb-12"
                >
                  {featuredProducts.map((product) => (
                    <SwiperSlide key={product.id}>
                      <Link
                        to={`/produit/${product.slug}`}
                        className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all overflow-hidden block cursor-pointer"
                        data-product-shop
                      >
                        <div className="aspect-square bg-gray-50 overflow-hidden relative">
                          <img
                            src={product.image_url}
                            alt={product.name}
                            className="w-full h-full object-contain p-4"
                          />
                          {getBadge(product) && (
                            <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold ${
                              getBadge(product) === 'Promotion' ? 'bg-gray-900 text-white' :
                              getBadge(product) === 'Nouveau' ? 'bg-gray-700 text-white' :
                              'bg-gray-600 text-white'
                            }`}>
                              {getBadge(product)}
                            </span>
                          )}
                        </div>
                        <div className="p-4">
                          <p className="text-xs text-gray-500 mb-1">{product.category?.name || 'Non categorise'}</p>
                          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                          <div className="flex items-center space-x-1 mb-3">
                            {[...Array(5)].map((_, i) => (
                              <i
                                key={i}
                                className={`${
                                  i < 4
                                    ? 'ri-star-fill text-yellow-400'
                                    : 'ri-star-line text-gray-300'
                                } text-sm`}
                              ></i>
                            ))}
                            <span className="text-xs text-gray-500 ml-1">(4.5)</span>
                          </div>
                          <div className="flex items-baseline space-x-2">
                            <span className="text-lg font-bold text-gray-900">
                              {product.price.toLocaleString()} FCFA
                            </span>
                            {product.old_price && (
                              <span className="text-sm text-gray-400 line-through">
                                {product.old_price.toLocaleString()}
                              </span>
                            )}
                          </div>
                        </div>
                      </Link>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </>
          )}

          <div className="text-center mt-12">
            <Link
              to="/catalogue"
              className="inline-flex items-center space-x-2 px-8 py-3.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors font-medium whitespace-nowrap cursor-pointer"
            >
              <span>Voir tous les produits</span>
              <i className="ri-arrow-right-line text-lg"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Pourquoi nous choisir ?</h2>
            <p className="text-lg text-gray-600">Votre satisfaction est notre priorite</p>
          </div>

          {/* Desktop Grid */}
          <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-gray-50 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 flex items-center justify-center bg-gray-900 rounded-full mx-auto mb-4">
                <i className="ri-store-2-line text-3xl text-white"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Boutique Locale</h3>
              <p className="text-gray-600">
                Situee a Messassi, Yaounde. Venez decouvrir nos produits en magasin et beneficiez de conseils personnalises.
              </p>
            </div>

            <div className="text-center p-8 bg-gray-50 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 flex items-center justify-center bg-gray-900 rounded-full mx-auto mb-4">
                <i className="ri-shield-check-line text-3xl text-white"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Garantie Authentique</h3>
              <p className="text-gray-600">
                Tous nos produits sont 100% authentiques avec garantie constructeur. Achetez en toute confiance.
              </p>
            </div>

            <div className="text-center p-8 bg-gray-50 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 flex items-center justify-center bg-gray-900 rounded-full mx-auto mb-4">
                <i className="ri-customer-service-2-line text-3xl text-white"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Service Client</h3>
              <p className="text-gray-600">
                Notre equipe est disponible pour repondre a toutes vos questions via WhatsApp, telephone ou en magasin.
              </p>
            </div>
          </div>

          {/* Mobile Swiper */}
          <div className="md:hidden">
            <Swiper
              modules={[Pagination, Autoplay]}
              spaceBetween={20}
              slidesPerView={1}
              pagination={{ clickable: true }}
              autoplay={{ delay: 3500, disableOnInteraction: false }}
              className="pb-12"
            >
              <SwiperSlide>
                <div className="text-center p-8 bg-gray-50 rounded-2xl shadow-lg">
                  <div className="w-16 h-16 flex items-center justify-center bg-gray-900 rounded-full mx-auto mb-4">
                    <i className="ri-store-2-line text-3xl text-white"></i>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Boutique Locale</h3>
                  <p className="text-gray-600">
                    Situee a Messassi, Yaounde. Venez decouvrir nos produits en magasin et beneficiez de conseils personnalises.
                  </p>
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className="text-center p-8 bg-gray-50 rounded-2xl shadow-lg">
                  <div className="w-16 h-16 flex items-center justify-center bg-gray-900 rounded-full mx-auto mb-4">
                    <i className="ri-shield-check-line text-3xl text-white"></i>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Garantie Authentique</h3>
                  <p className="text-gray-600">
                    Tous nos produits sont 100% authentiques avec garantie constructeur. Achetez en toute confiance.
                  </p>
                </div>
              </SwiperSlide>

              <SwiperSlide>
                <div className="text-center p-8 bg-gray-50 rounded-2xl shadow-lg">
                  <div className="w-16 h-16 flex items-center justify-center bg-gray-900 rounded-full mx-auto mb-4">
                    <i className="ri-customer-service-2-line text-3xl text-white"></i>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Service Client</h3>
                  <p className="text-gray-600">
                    Notre equipe est disponible pour repondre a toutes vos questions via WhatsApp, telephone ou en magasin.
                  </p>
                </div>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Temoignages Clients</h2>
            <p className="text-lg text-gray-600">Ce que nos clients disent de nous</p>
          </div>

          {/* Desktop Grid */}
          <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <i key={i} className="ri-star-fill text-yellow-400"></i>
                  ))}
                </div>
                <p className="text-gray-700 mb-3 italic">"{testimonial.comment}"</p>
                <p className="text-xs text-gray-500">{testimonial.date}</p>
              </div>
            ))}
          </div>

          {/* Mobile Swiper */}
          <div className="md:hidden">
            <Swiper
              modules={[Pagination, Autoplay]}
              spaceBetween={20}
              slidesPerView={1}
              pagination={{ clickable: true }}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              className="pb-12"
            >
              {testimonials.map((testimonial) => (
                <SwiperSlide key={testimonial.id}>
                  <div className="bg-white p-8 rounded-2xl shadow-lg">
                    <div className="flex items-center mb-4">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-14 h-14 rounded-full object-cover mr-4"
                      />
                      <div>
                        <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                        <p className="text-sm text-gray-500">{testimonial.role}</p>
                      </div>
                    </div>
                    <div className="flex mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <i key={i} className="ri-star-fill text-yellow-400"></i>
                      ))}
                    </div>
                    <p className="text-gray-700 mb-3 italic">"{testimonial.comment}"</p>
                    <p className="text-xs text-gray-500">{testimonial.date}</p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Pret a faire vos achats ?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Visitez notre boutique a Messassi ou contactez-nous sur WhatsApp pour plus d'informations
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/catalogue">
              <Button size="lg" variant="outline" className="min-w-[200px] border-white text-white hover:bg-white hover:text-gray-900">
                Explorer le catalogue
              </Button>
            </Link>
            <a href="https://wa.me/237658627307" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="min-w-[200px] border-white text-white hover:bg-white hover:text-gray-900">
                <i className="ri-whatsapp-line mr-2"></i>
                WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
