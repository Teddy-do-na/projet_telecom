import { useEffect, useState } from 'react';
import { supabase } from '../../../../../lib/supabase';
import { Link, useNavigate, useParams } from 'react-router-dom';
import AdminSidebar from '../../../../../components/feature/AdminSidebar';

interface Category {
  id: string;
  name: string;
}

interface Specification {
  key: string;
  value: string;
}

export default function EditProductPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [specifications, setSpecifications] = useState<Specification[]>([
    { key: '', value: '' }
  ]);
  const [formData, setFormData] = useState({
    name: '',
    quick_specs: '',
    description: '',
    price: '',
    old_price: '',
    category_id: '',
    brand: '',
    stock: '',
    image_url: '',
    is_promotion: false,
    is_new: false,
  });

  useEffect(() => {
    checkAuth();
    loadCategories();
    loadProduct();
  }, [id]);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      navigate('/auth/login');
    }
  };

  const loadCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name');

      if (error) throw error;
      setCategories(data || []);
    } catch (error) {
      console.error('Erreur lors du chargement des catégories:', error);
    }
  };

  const loadProduct = async () => {
    if (!id) return;

    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .maybeSingle();

      if (error) throw error;
      
      if (data) {
        setFormData({
          name: data.name || '',
          quick_specs: data.quick_specs || '',
          description: data.description || '',
          price: data.price ? data.price.toString() : '',
          old_price: data.old_price ? data.old_price.toString() : '',
          category_id: data.category_id || '',
          brand: data.brand || '',
          stock: data.stock !== undefined && data.stock !== null ? data.stock.toString() : '0',
          image_url: data.image_url || '',
          is_promotion: data.is_promotion || false,
          is_new: data.is_new || false,
        });
        if (data.image_url) {
          setImagePreview(data.image_url);
        }
        
        // Load specifications
        if (data.specifications && typeof data.specifications === 'object') {
          const specsArray = Object.entries(data.specifications).map(([key, value]) => ({
            key,
            value: String(value)
          }));
          if (specsArray.length > 0) {
            setSpecifications(specsArray);
          }
        }
      }
    } catch (error) {
      console.error('Erreur lors du chargement du produit:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Veuillez sélectionner une image valide');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('L\'image ne doit pas dépasser 5MB');
      return;
    }

    setUploadingImage(true);

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
      const filePath = `products/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('product-images')
        .getPublicUrl(filePath);

      setFormData({ ...formData, image_url: publicUrl });
      setImagePreview(publicUrl);
    } catch (error: any) {
      console.error('Erreur upload:', error);
      alert('Erreur lors de l\'upload de l\'image: ' + error.message);
    } finally {
      setUploadingImage(false);
    }
  };

  /* -------------------------------------------------------------------------- */
  /*                         Specifications handling                             */
  /* -------------------------------------------------------------------------- */
  const addSpecification = () => {
    setSpecifications([...specifications, { key: '', value: '' }]);
  };

  const removeSpecification = (index: number) => {
    if (specifications.length > 1) {
      setSpecifications(specifications.filter((_, i) => i !== index));
    }
  };

  const updateSpecification = (index: number, field: 'key' | 'value', value: string) => {
    const updated = [...specifications];
    updated[index][field] = value;
    setSpecifications(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.image_url) {
      alert('Veuillez uploader une image');
      return;
    }
    
    setSaving(true);

    try {
      // Convert specifications array to object
      const specsObject: Record<string, string> = {};
      specifications.forEach(spec => {
        if (spec.key.trim() && spec.value.trim()) {
          specsObject[spec.key.trim()] = spec.value.trim();
        }
      });

      const { error } = await supabase
        .from('products')
        .update({
          name: formData.name,
          description: formData.description,
          price: parseFloat(formData.price),
          old_price: formData.old_price ? parseFloat(formData.old_price) : null,
          category_id: formData.category_id,
          brand: formData.brand || null,
          stock: parseInt(formData.stock),
          image_url: formData.image_url,
          is_promotion: formData.is_promotion,
          is_new: formData.is_new,
          specifications: Object.keys(specsObject).length > 0 ? specsObject : null,
          quick_specs: formData.quick_specs || null,
        })
        .eq('id', id);

      if (error) throw error;

      navigate('/admin/products');
    } catch (error: any) {
      console.error('Erreur lors de la modification du produit:', error);
      alert('Erreur lors de la modification du produit: ' + error.message);
    } finally {
      setSaving(false);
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
      <AdminSidebar activePage="products" />

      {/* Main Content */}
      <div className="lg:ml-64">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
          <div className="px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center gap-4">
              <Link to="/admin/products" className="text-gray-600 hover:text-gray-900 ml-12 lg:ml-0">
                <i className="ri-arrow-left-line text-xl"></i>
              </Link>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Modifier le produit</h1>
                <p className="text-sm text-gray-600 mt-1 hidden sm:block">Mettez à jour les informations du produit</p>
              </div>
            </div>
          </div>
        </header>

        <div className="p-4 sm:p-6 lg:p-8">
          <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
              {/* Image Upload Section */}
              <div className="p-4 sm:p-6 border-b border-gray-100">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4">Image du produit</h3>
                <div className="flex flex-col items-center">
                  {imagePreview ? (
                    <div className="relative w-full max-w-md">
                      <img
                        src={imagePreview}
                        alt="Aperçu"
                        className="w-full h-48 sm:h-64 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setImagePreview('');
                          setFormData({ ...formData, image_url: '' });
                        }}
                        className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer"
                      >
                        <i className="ri-close-line"></i>
                      </button>
                      <label className="absolute bottom-2 right-2 px-4 py-2 bg-white/90 backdrop-blur-sm text-gray-700 rounded-lg cursor-pointer hover:bg-white transition-colors text-sm font-medium">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                          disabled={uploadingImage}
                        />
                        Changer l'image
                      </label>
                    </div>
                  ) : (
                    <label className="w-full max-w-md h-48 sm:h-64 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-teal-500 transition-colors">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        disabled={uploadingImage}
                      />
                      {uploadingImage ? (
                        <>
                          <i className="ri-loader-4-line text-4xl text-teal-600 animate-spin mb-3"></i>
                          <p className="text-gray-600">Upload en cours...</p>
                        </>
                      ) : (
                        <>
                          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                            <i className="ri-image-add-line text-3xl text-gray-400"></i>
                          </div>
                          <p className="text-gray-900 font-medium mb-1">Cliquez pour uploader</p>
                          <p className="text-sm text-gray-500">PNG, JPG jusqu'à 5MB</p>
                        </>
                      )}
                    </label>
                  )}
                </div>
              </div>

              {/* Form Fields */}
              <div className="p-4 sm:p-6 space-y-5 sm:space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom du produit *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                    placeholder="Ex: iPhone 15 Pro Max"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Caractéristiques rapides
                  </label>
                  <input
                    type="text"
                    value={formData.quick_specs}
                    onChange={(e) => setFormData({ ...formData, quick_specs: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                    placeholder="Ex : 8 Go RAM / 256 Go ROM / Écran 6.7 pouces"
                  />
                  <p className="text-xs text-gray-500 mt-1">Ces infos s'afficheront directement avant le prix du produit</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Marque
                  </label>
                  <input
                    type="text"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                    placeholder="Ex : Apple, Samsung, LG..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                    placeholder="Description détaillée du produit... (Ex: Livraison au frais du client)"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Prix actuel (FCFA) *
                    </label>
                    <input
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      required
                      min="0"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                      placeholder="150000"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ancien prix (FCFA)
                    </label>
                    <input
                      type="number"
                      value={formData.old_price}
                      onChange={(e) => setFormData({ ...formData, old_price: e.target.value })}
                      min="0"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                      placeholder="200000"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Catégorie *
                    </label>
                    <select
                      value={formData.category_id}
                      onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                    >
                      <option value="">Sélectionner...</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Stock *
                    </label>
                    <input
                      type="number"
                      value={formData.stock}
                      onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                      required
                      min="0"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                      placeholder="10"
                    />
                  </div>
                </div>

                {/* Specifications Section */}
                <div className="border-t border-gray-200 pt-5 sm:pt-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-gray-900">Caractéristiques techniques</h3>
                      <p className="text-sm text-gray-600 mt-1">Ajoutez les détails et spécifications du produit</p>
                    </div>
                    <button
                      type="button"
                      onClick={addSpecification}
                      className="px-3 sm:px-4 py-2 bg-teal-50 text-teal-700 rounded-lg hover:bg-teal-100 transition-colors text-sm font-medium flex items-center gap-1 sm:gap-2 whitespace-nowrap cursor-pointer"
                    >
                      <i className="ri-add-line text-lg" />
                      <span className="hidden sm:inline">Ajouter</span>
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    {specifications.map((spec, index) => (
                      <div key={index} className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                        <input
                          type="text"
                          value={spec.key}
                          onChange={(e) => updateSpecification(index, 'key', e.target.value)}
                          placeholder="Ex: Écran, Processeur, RAM..."
                          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                        />
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={spec.value}
                            onChange={(e) => updateSpecification(index, 'value', e.target.value)}
                            placeholder="Ex: 6.7 pouces, A17 Pro, 8 Go..."
                            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm"
                          />
                          <button
                            type="button"
                            onClick={() => removeSpecification(index)}
                            disabled={specifications.length === 1}
                            className="w-10 h-10 flex items-center justify-center text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed flex-shrink-0 cursor-pointer"
                          >
                            <i className="ri-delete-bin-line text-lg" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 sm:gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.is_promotion}
                      onChange={(e) => setFormData({ ...formData, is_promotion: e.target.checked })}
                      className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
                    />
                    <span className="text-sm font-medium text-gray-700">En promotion</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.is_new}
                      onChange={(e) => setFormData({ ...formData, is_new: e.target.checked })}
                      className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
                    />
                    <span className="text-sm font-medium text-gray-700">Nouveau produit</span>
                  </label>
                </div>
              </div>

              {/* Actions */}
              <div className="px-4 sm:px-6 py-4 bg-gray-50 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/admin/products"
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-white transition-colors text-center font-medium whitespace-nowrap"
                >
                  Annuler
                </Link>
                <button
                  type="submit"
                  disabled={saving || uploadingImage}
                  className="flex-1 bg-gradient-to-r from-teal-500 to-teal-600 text-white px-4 py-3 rounded-lg font-medium hover:from-teal-600 hover:to-teal-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
                >
                  {saving ? 'Enregistrement...' : 'Enregistrer les modifications'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
