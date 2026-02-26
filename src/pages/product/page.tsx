import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';
import WhatsAppFloat from '../../components/feature/WhatsAppFloat';
import { supabase } from '../../lib/supabase';

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image_url: string;
}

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
  features: string[] | null;
  faqs: Array<{ question: string; answer: string }> | null;
  quick_specs: string | null;
  category?: Category;
}

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'reviews' | 'warranty' | 'faq'>('description');

  useEffect(() => {
    if (id) {
      fetchProduct();
    }
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);

      // Check if id is a valid UUID format
      const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id || '');

      let productData = null;
      let productError = null;

      // Try to fetch by slug first (most common case)
      const { data: productBySlug, error: errorBySlug } = await supabase
        .from('products')
        .select(`
          *,
          category:categories(*)
        `)
        .eq('slug', id)
        .maybeSingle();

      if (productBySlug) {
        productData = productBySlug;
        productError = errorBySlug;
      } else if (isUUID) {
        // Only try by ID if it's a valid UUID
        const { data: productById, error: errorById } = await supabase
          .from('products')
          .select(`
            *,
            category:categories(*)
          `)
          .eq('id', id)
          .maybeSingle();
        
        productData = productById;
        productError = errorById;
      }

      if (productError) throw productError;
      
      if (productData) {
        setProduct(productData);

        // Fetch related products from same category
        const { data: relatedData, error: relatedError } = await supabase
          .from('products')
          .select(`
            *,
            category:categories(*)
          `)
          .eq('category_id', productData.category_id)
          .neq('id', productData.id)
          .limit(4);

        if (relatedError) throw relatedError;
        setRelatedProducts(relatedData ?? []);
      }
    } catch (error) {
      console.error('Erreur lors du chargement du produit:', error);
    } finally {
      setLoading(false);
    }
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

  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <i className="ri-error-warning-line text-6xl text-gray-300 mb-4"></i>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Produit introuvable</h2>
          <p className="text-gray-600 mb-6">Le produit que vous recherchez n'existe pas ou a ete supprime.</p>
          <Link
            to="/catalogue"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors cursor-pointer whitespace-nowrap"
          >
            <i className="ri-arrow-left-line"></i>
            <span>Retour au catalogue</span>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const productImages = product.images && product.images.length > 0 
    ? [product.image_url, ...product.images]
    : [product.image_url];

  const getSpecifications = () => {
    if (!product.specifications) return [];
    
    return Object.entries(product.specifications).map(([key, value]) => ({
      label: key.charAt(0).toUpperCase() + key.slice(1).replace(/_/g, ' '),
      value: String(value)
    }));
  };

  const reviews = [
    {
      id: 1,
      author: 'Thomas K.',
      rating: 5,
      date: '10 Mars 2024',
      comment: 'Excellent produit ! Livraison rapide et conforme a la description. Je recommande Elvis-Telecom.',
      verified: true
    },
    {
      id: 2,
      author: 'Sophie M.',
      rating: 5,
      date: '5 Mars 2024',
      comment: 'Tres satisfaite de mon achat. Le personnel est professionnel et a l\'ecoute.',
      verified: true
    },
    {
      id: 3,
      author: 'David N.',
      rating: 4,
      date: '28 Fevrier 2024',
      comment: 'Bon rapport qualite-prix. Produit authentique avec garantie.',
      verified: true
    }
  ];

  const handleWhatsAppOrder = () => {
    const message = `Bonjour, je suis interesse(e) par :\n\n📱 ${product.name}\n💰 Prix: ${product.price.toLocaleString()} FCFA\n📦 Quantite: ${quantity}\n\nLien: ${window.location.href}`;
    window.open(`https://wa.me/237658627307?text=${encodeURIComponent(message)}`, '_blank');
  };

  const maxQuantity = product.stock > 0 ? product.stock : 10;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <WhatsAppFloat />

      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
            <Link to="/" className="hover:text-gray-900 transition-colors cursor-pointer">Accueil</Link>
            <i className="ri-arrow-right-s-line"></i>
            <Link to="/catalogue" className="hover:text-gray-900 transition-colors cursor-pointer">Catalogue</Link>
            <i className="ri-arrow-right-s-line"></i>
            {product.category && (
              <>
                <Link to={`/catalogue?category=${product.category.slug}`} className="hover:text-gray-900 transition-colors cursor-pointer">
                  {product.category.name}
                </Link>
                <i className="ri-arrow-right-s-line"></i>
              </>
            )}
            <span className="text-gray-900 font-medium">{product.name}</span>
          </nav>

          {/* Product Main Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Image Gallery */}
            <div>
              <div className="bg-gray-50 rounded-2xl overflow-hidden mb-4 relative group">
                <div className="aspect-square w-full h-full">
                  <img
                    src={productImages[selectedImage]}
                    alt={product.name}
                    className="w-full h-full object-contain p-8"
                  />
                </div>
                {product.is_promotion && (
                  <span className="absolute top-4 left-4 px-4 py-2 rounded-full text-sm font-semibold bg-gray-900 text-white">
                    Promotion
                  </span>
                )}
                {product.is_new && !product.is_promotion && (
                  <span className="absolute top-4 left-4 px-4 py-2 rounded-full text-sm font-semibold bg-gray-700 text-white">
                    Nouveau
                  </span>
                )}
                <button className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:bg-gray-50">
                  <i className="ri-zoom-in-line text-xl text-gray-700"></i>
                </button>
              </div>
              {productImages.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {productImages.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`aspect-square bg-gray-50 rounded-lg overflow-hidden border-2 transition-all cursor-pointer hover:border-gray-400 ${
                        selectedImage === index ? 'border-gray-900' : 'border-transparent'
                      }`}
                    >
                      <img src={img} alt={`${product.name} ${index + 1}`} className="w-full h-full object-contain p-2" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>
              
              {product.brand && (
                <p className="text-sm text-gray-600 mb-4">
                  Marque: <span className="font-medium text-gray-900">{product.brand}</span>
                </p>
              )}

              {/* Quick Specs - displayed before price */}
              {product.quick_specs && (
                <div className="bg-teal-50 border border-teal-100 rounded-xl px-5 py-3 mb-5">
                  <p className="text-sm font-semibold text-teal-800 flex items-center gap-2">
                    <i className="ri-cpu-line text-base w-5 h-5 flex items-center justify-center"></i>
                    {product.quick_specs}
                  </p>
                </div>
              )}

              {/* Specifications - displayed directly */}
              {getSpecifications().length > 0 && (
                <div className="bg-gray-50 rounded-xl p-5 mb-6">
                  <h3 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <i className="ri-list-check text-lg w-5 h-5 flex items-center justify-center"></i>
                    Caractéristiques
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                    {getSpecifications().map((spec, index) => (
                      <div key={index} className="flex justify-between py-2 border-b border-gray-200 last:border-0">
                        <span className="text-sm text-gray-600">{spec.label}</span>
                        <span className="text-sm font-medium text-gray-900">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mb-6">
                <div className="flex items-baseline space-x-3">
                  <span className="text-4xl font-bold text-gray-900">
                    {product.price.toLocaleString()} FCFA
                  </span>
                  {product.old_price && (
                    <span className="text-xl text-gray-400 line-through">
                      {product.old_price.toLocaleString()} FCFA
                    </span>
                  )}
                </div>
                {product.old_price && (
                  <p className="text-sm text-green-600 font-medium mt-2">
                    Economisez {(product.old_price - product.price).toLocaleString()} FCFA
                  </p>
                )}
              </div>

              <div className={`border rounded-lg p-4 mb-6 flex items-center space-x-3 ${
                product.stock_status === 'in_stock' 
                  ? 'bg-green-50 border-green-200' 
                  : product.stock_status === 'coming_soon'
                  ? 'bg-yellow-50 border-yellow-200'
                  : 'bg-gray-50 border-gray-200'
              }`}>
                <i className={`text-xl ${
                  product.stock_status === 'in_stock' 
                    ? 'ri-checkbox-circle-fill text-green-600' 
                    : product.stock_status === 'coming_soon'
                    ? 'ri-time-line text-yellow-600'
                    : 'ri-close-circle-line text-gray-600'
                }`}></i>
                <div>
                  <span className={`text-sm font-medium ${
                    product.stock_status === 'in_stock' 
                      ? 'text-green-800' 
                      : product.stock_status === 'coming_soon'
                      ? 'text-yellow-800'
                      : 'text-gray-800'
                  }`}>
                    {product.stock_status === 'in_stock' 
                      ? 'En stock - Livraison sous 24-48h' 
                      : product.stock_status === 'coming_soon'
                      ? 'Bientot disponible'
                      : 'Rupture de stock'}
                  </span>
                  {product.stock > 0 && product.stock <= 5 && (
                    <p className="text-xs text-orange-600 mt-1">Plus que {product.stock} en stock !</p>
                  )}
                </div>
              </div>

              {/* Short Description */}
              {product.description && (
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {product.description}
                </p>
              )}

              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <i className="ri-shield-check-line text-gray-900 text-xl"></i>
                  <span>Garantie officielle {product.warranty || '12 mois'}</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <i className="ri-truck-line text-gray-900 text-xl"></i>
                  <span>Livraison au frais du client</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <i className="ri-refresh-line text-gray-900 text-xl"></i>
                  <span>Retour sous 7 jours si defaut</span>
                </div>
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <i className="ri-secure-payment-line text-gray-900 text-xl"></i>
                  <span>Paiement securise</span>
                </div>
              </div>

              {product.stock_status === 'in_stock' && (
                <div className="mb-8">
                  <label className="block text-sm font-medium text-gray-700 mb-3">Quantite</label>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center border border-gray-300 rounded-lg">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-4 py-2 hover:bg-gray-50 transition-colors cursor-pointer"
                      >
                        <i className="ri-subtract-line text-lg"></i>
                      </button>
                      <span className="px-6 py-2 font-medium border-x border-gray-300">{quantity}</span>
                      <button
                        onClick={() => setQuantity(Math.min(maxQuantity, quantity + 1))}
                        className="px-4 py-2 hover:bg-gray-50 transition-colors cursor-pointer"
                      >
                        <i className="ri-add-line text-lg"></i>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={handleWhatsAppOrder}
                disabled={product.stock_status !== 'in_stock'}
                className={`w-full px-6 py-4 rounded-lg font-medium text-lg flex items-center justify-center space-x-3 mb-4 whitespace-nowrap cursor-pointer transition-colors ${
                  product.stock_status === 'in_stock'
                    ? 'bg-[#25D366] text-white hover:bg-[#20BA5A]'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <i className="ri-whatsapp-line text-2xl"></i>
                <span>Commander via WhatsApp</span>
              </button>

              <Link
                to="/contact"
                className="w-full px-6 py-4 border-2 border-gray-900 text-gray-900 rounded-lg hover:bg-gray-900 hover:text-white transition-colors font-medium flex items-center justify-center space-x-2 whitespace-nowrap cursor-pointer"
              >
                <i className="ri-customer-service-line text-xl"></i>
                <span>Nous contacter</span>
              </Link>
            </div>
          </div>

          {/* Tabs Section */}
          <div className="mb-16">
            <div className="border-b border-gray-200 mb-8">
              <div className="flex space-x-8 overflow-x-auto">
                {[
                  { id: 'description', label: 'Description', icon: 'ri-file-text-line' },
                  { id: 'reviews', label: 'Avis clients', icon: 'ri-star-line' },
                  { id: 'warranty', label: 'Garantie', icon: 'ri-shield-check-line' },
                  ...(product.faqs && product.faqs.length > 0 ? [{ id: 'faq', label: 'FAQ', icon: 'ri-question-line' }] : [])
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`pb-4 px-2 font-medium transition-colors flex items-center space-x-2 whitespace-nowrap cursor-pointer ${
                      activeTab === tab.id
                        ? 'text-gray-900 border-b-2 border-gray-900'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <i className={`${tab.icon} text-lg`}></i>
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {activeTab === 'description' && (
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed mb-6">
                  {product.description || `Le ${product.name} represente l'excellence technologique dans sa categorie. Concu pour offrir des performances exceptionnelles, ce produit combine innovation et fiabilite.`}
                </p>
                
                {product.features && product.features.length > 0 && (
                  <>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Points forts</h3>
                    <ul className="space-y-3 text-gray-700">
                      {product.features.map((feature, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <i className="ri-check-line text-green-600 text-xl mt-0.5 flex-shrink-0"></i>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                {(!product.features || product.features.length === 0) && (
                  <>
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Points forts</h3>
                    <ul className="space-y-3 text-gray-700">
                      <li className="flex items-start space-x-3">
                        <i className="ri-check-line text-green-600 text-xl mt-0.5"></i>
                        <span>Design premium et finitions soignees</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <i className="ri-check-line text-green-600 text-xl mt-0.5"></i>
                        <span>Performances de pointe pour une utilisation quotidienne</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <i className="ri-check-line text-green-600 text-xl mt-0.5"></i>
                        <span>Autonomie optimisee pour une journee complete</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <i className="ri-check-line text-green-600 text-xl mt-0.5"></i>
                        <span>Garantie officielle et service apres-vente de qualite</span>
                      </li>
                    </ul>
                  </>
                )}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-xl p-6 flex items-center justify-between">
                  <div>
                    <div className="text-4xl font-bold text-gray-900 mb-1">4.8</div>
                    <div className="flex items-center space-x-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className={`${i < 4 ? 'ri-star-fill text-yellow-400' : 'ri-star-line text-gray-300'} text-lg`}></i>
                      ))}
                    </div>
                    <p className="text-sm text-gray-600">3 avis clients</p>
                  </div>
                </div>

                {reviews.map((review) => (
                  <div key={review.id} className="border-b border-gray-200 pb-6">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center text-white font-semibold">
                          {review.author[0]}
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-medium text-gray-900">{review.author}</span>
                            {review.verified && (
                              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Achat verifie</span>
                            )}
                          </div>
                          <div className="flex items-center space-x-1">
                            {[...Array(5)].map((_, i) => (
                              <i key={i} className={`${i < review.rating ? 'ri-star-fill text-yellow-400' : 'ri-star-line text-gray-300'} text-sm`}></i>
                            ))}
                          </div>
                        </div>
                      </div>
                      <span className="text-sm text-gray-500">{review.date}</span>
                    </div>
                    <p className="text-gray-700">{review.comment}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'warranty' && (
              <div className="space-y-6">
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                    <i className="ri-shield-check-line text-gray-900 text-2xl"></i>
                    <span>Garantie officielle {product.warranty || '12 mois'}</span>
                  </h3>
                  <p className="text-gray-700 mb-4">
                    Tous nos produits sont couverts par une garantie officielle du fabricant. 
                    Cette garantie couvre les defauts de fabrication et les dysfonctionnements materiels.
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start space-x-3">
                      <i className="ri-check-line text-green-600 text-xl mt-0.5"></i>
                      <span className="text-gray-700">Reparation ou remplacement gratuit en cas de defaut</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <i className="ri-check-line text-green-600 text-xl mt-0.5"></i>
                      <span className="text-gray-700">Service apres-vente reactif et professionnel</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <i className="ri-check-line text-green-600 text-xl mt-0.5"></i>
                      <span className="text-gray-700">Pieces de rechange d'origine disponibles</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'faq' && product.faqs && product.faqs.length > 0 && (
              <div className="space-y-4">
                {product.faqs.map((faq, index) => (
                  <div key={index} className="bg-gray-50 rounded-xl p-6">
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-start space-x-2">
                      <i className="ri-question-line text-gray-700 text-xl mt-0.5"></i>
                      <span>{faq.question}</span>
                    </h4>
                    <p className="text-gray-700 ml-7">{faq.answer}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Produits similaires</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((relatedProduct) => (
                  <Link
                    key={relatedProduct.id}
                    to={`/produit/${relatedProduct.slug}`}
                    className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden group cursor-pointer"
                    data-product-shop
                  >
                    <div className="aspect-square bg-gray-50 overflow-hidden relative">
                      <img
                        src={relatedProduct.image_url}
                        alt={relatedProduct.name}
                        className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform"
                      />
                      {relatedProduct.is_promotion && (
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-gray-900 text-white">
                          Promotion
                        </span>
                      )}
                      {relatedProduct.is_new && !relatedProduct.is_promotion && (
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold bg-gray-700 text-white">
                          Nouveau
                        </span>
                      )}
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-gray-500 mb-1">
                        {relatedProduct.category?.name || 'Non categorise'}
                      </p>
                      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1">{relatedProduct.name}</h3>
                      <div className="flex items-baseline space-x-2">
                        <span className="text-lg font-bold text-gray-900">
                          {relatedProduct.price.toLocaleString()} FCFA
                        </span>
                        {relatedProduct.old_price && (
                          <span className="text-sm text-gray-400 line-through">
                            {relatedProduct.old_price.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
