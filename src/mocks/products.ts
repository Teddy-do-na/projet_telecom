export const featuredProducts = [
  {
    id: 1,
    name: 'iPhone 15 Pro Max',
    category: 'Téléphones',
    price: 850000,
    oldPrice: 950000,
    image: 'https://readdy.ai/api/search-image?query=modern%20sleek%20iPhone%2015%20Pro%20Max%20smartphone%20with%20titanium%20frame%20displayed%20on%20minimal%20clean%20white%20studio%20background%20with%20soft%20professional%20lighting%20product%20photography%20style&width=600&height=600&seq=iphone15promax001&orientation=squarish',
    badge: 'Promotion',
    inStock: true,
    rating: 4.8,
    reviews: 124,
    description: 'Le dernier iPhone avec puce A17 Pro, caméra 48MP et design en titane. Performance exceptionnelle.',
    specs: {
      screen: '6.7" Super Retina XDR',
      processor: 'A17 Pro',
      camera: '48MP + 12MP + 12MP',
      battery: '4422 mAh',
      storage: '256GB'
    }
  },
  {
    id: 2,
    name: 'Samsung Galaxy S24 Ultra',
    category: 'Téléphones',
    price: 780000,
    oldPrice: null,
    image: 'https://readdy.ai/api/search-image?query=elegant%20Samsung%20Galaxy%20S24%20Ultra%20smartphone%20with%20sleek%20design%20on%20pristine%20white%20minimalist%20background%20studio%20lighting%20premium%20product%20shot&width=600&height=600&seq=samsungs24ultra002&orientation=squarish',
    badge: 'Nouveau',
    inStock: true,
    rating: 4.7,
    reviews: 98,
    description: 'Smartphone premium avec S Pen intégré, écran Dynamic AMOLED 2X et caméra 200MP révolutionnaire.',
    specs: {
      screen: '6.8" Dynamic AMOLED 2X',
      processor: 'Snapdragon 8 Gen 3',
      camera: '200MP + 50MP + 12MP + 10MP',
      battery: '5000 mAh',
      storage: '512GB'
    }
  },
  {
    id: 3,
    name: 'MacBook Air M3',
    category: 'Électronique',
    price: 1200000,
    oldPrice: null,
    image: 'https://readdy.ai/api/search-image?query=sophisticated%20MacBook%20Air%20M3%20laptop%20computer%20open%20display%20on%20clean%20white%20surface%20minimal%20background%20professional%20studio%20photography%20modern%20tech%20aesthetic&width=600&height=600&seq=macbookairm3003&orientation=squarish',
    badge: 'Nouveau',
    inStock: true,
    rating: 4.9,
    reviews: 156,
    description: 'Ordinateur portable ultra-fin avec puce M3, autonomie exceptionnelle de 18h et écran Liquid Retina.',
    specs: {
      screen: '13.6" Liquid Retina',
      processor: 'Apple M3',
      ram: '16GB',
      storage: '512GB SSD',
      weight: '1.24 kg'
    }
  },
  {
    id: 4,
    name: 'AirPods Pro 2',
    category: 'Accessoires',
    price: 95000,
    oldPrice: 110000,
    image: 'https://readdy.ai/api/search-image?query=premium%20AirPods%20Pro%202%20wireless%20earbuds%20with%20charging%20case%20on%20pure%20white%20background%20clean%20minimal%20studio%20setup%20product%20photography&width=600&height=600&seq=airpodspro2004&orientation=squarish',
    badge: 'Promotion',
    inStock: true,
    rating: 4.6,
    reviews: 203,
    description: 'Écouteurs sans fil avec réduction de bruit active 2x plus puissante et audio spatial personnalisé.',
    specs: {
      battery: '6h (30h avec boîtier)',
      connectivity: 'Bluetooth 5.3',
      features: 'ANC, Audio Spatial, IPX4',
      charging: 'USB-C, MagSafe, Qi'
    }
  },
  {
    id: 5,
    name: 'Sony WH-1000XM5',
    category: 'Accessoires',
    price: 145000,
    oldPrice: null,
    image: 'https://readdy.ai/api/search-image?query=luxurious%20Sony%20WH1000XM5%20noise%20cancelling%20headphones%20displayed%20on%20clean%20white%20minimal%20background%20professional%20product%20photography%20studio%20lighting&width=600&height=600&seq=sonywh1000xm5005&orientation=squarish',
    badge: null,
    inStock: true,
    rating: 4.8,
    reviews: 187,
    description: 'Casque premium avec la meilleure réduction de bruit du marché et qualité audio Hi-Res.',
    specs: {
      battery: '30h avec ANC',
      connectivity: 'Bluetooth 5.2, NFC',
      features: 'ANC, LDAC, Multipoint',
      weight: '250g'
    }
  },
  {
    id: 6,
    name: 'iPad Pro 12.9"',
    category: 'Électronique',
    price: 950000,
    oldPrice: null,
    image: 'https://readdy.ai/api/search-image?query=elegant%20iPad%20Pro%20129%20inch%20tablet%20with%20magic%20keyboard%20on%20pristine%20white%20background%20minimal%20clean%20studio%20photography%20premium%20tech%20product&width=600&height=600&seq=ipadpro129006&orientation=squarish',
    badge: null,
    inStock: true,
    rating: 4.7,
    reviews: 142,
    description: 'Tablette professionnelle avec puce M2, écran Liquid Retina XDR et compatibilité Apple Pencil.',
    specs: {
      screen: '12.9" Liquid Retina XDR',
      processor: 'Apple M2',
      storage: '256GB',
      camera: '12MP + 10MP',
      connectivity: '5G, Wi-Fi 6E'
    }
  },
  {
    id: 7,
    name: 'Samsung Smart TV 55"',
    category: 'Électroménager',
    price: 450000,
    oldPrice: 520000,
    image: 'https://readdy.ai/api/search-image?query=modern%20Samsung%2055%20inch%204K%20smart%20television%20with%20thin%20bezels%20on%20clean%20white%20background%20minimal%20studio%20setup%20professional%20product%20photography&width=600&height=600&seq=samsungtv55007&orientation=squarish',
    badge: 'Promotion',
    inStock: true,
    rating: 4.5,
    reviews: 89,
    description: 'Smart TV 4K QLED avec processeur Quantum, HDR10+ et système Tizen pour streaming fluide.',
    specs: {
      screen: '55" QLED 4K',
      resolution: '3840 x 2160',
      refresh: '120Hz',
      smart: 'Tizen OS',
      ports: '4x HDMI 2.1, 2x USB'
    }
  },
  {
    id: 8,
    name: 'Apple Watch Series 9',
    category: 'Accessoires',
    price: 185000,
    oldPrice: null,
    image: 'https://readdy.ai/api/search-image?query=sophisticated%20Apple%20Watch%20Series%209%20smartwatch%20with%20sport%20band%20displayed%20on%20pure%20white%20minimal%20background%20clean%20studio%20lighting%20product%20shot&width=600&height=600&seq=applewatch9008&orientation=squarish',
    badge: 'Nouveau',
    inStock: true,
    rating: 4.8,
    reviews: 176,
    description: 'Montre connectée avec puce S9, écran Always-On plus lumineux et nouvelles fonctionnalités santé.',
    specs: {
      screen: '1.9" OLED Always-On',
      processor: 'Apple S9',
      battery: '18h',
      features: 'ECG, SpO2, GPS',
      water: '50m'
    }
  },
  {
    id: 9,
    name: 'Google Pixel 8 Pro',
    category: 'Téléphones',
    price: 720000,
    oldPrice: null,
    image: 'https://readdy.ai/api/search-image?query=premium%20Google%20Pixel%208%20Pro%20smartphone%20with%20distinctive%20camera%20bar%20on%20clean%20white%20minimal%20background%20professional%20product%20photography%20studio%20lighting&width=600&height=600&seq=googlepixel8pro009&orientation=squarish',
    badge: 'Nouveau',
    inStock: true,
    rating: 4.7,
    reviews: 134,
    description: 'Smartphone Google avec IA avancée, caméra exceptionnelle et Android pur pour 7 ans de mises à jour.',
    specs: {
      screen: '6.7" LTPO OLED',
      processor: 'Google Tensor G3',
      camera: '50MP + 48MP + 48MP',
      battery: '5050 mAh',
      storage: '256GB'
    }
  },
  {
    id: 10,
    name: 'OnePlus 12',
    category: 'Téléphones',
    price: 650000,
    oldPrice: 720000,
    image: 'https://readdy.ai/api/search-image?query=sleek%20OnePlus%2012%20flagship%20smartphone%20with%20curved%20display%20on%20pristine%20white%20background%20minimal%20studio%20photography%20premium%20product%20shot&width=600&height=600&seq=oneplus12010&orientation=squarish',
    badge: 'Promotion',
    inStock: true,
    rating: 4.6,
    reviews: 112,
    description: 'Flagship killer avec charge rapide 100W, écran 120Hz et partenariat Hasselblad pour la photo.',
    specs: {
      screen: '6.82" AMOLED 120Hz',
      processor: 'Snapdragon 8 Gen 3',
      camera: '50MP Hasselblad',
      battery: '5400 mAh',
      charging: '100W SuperVOOC'
    }
  },
  {
    id: 11,
    name: 'Xiaomi 14 Ultra',
    category: 'Téléphones',
    price: 680000,
    oldPrice: null,
    image: 'https://readdy.ai/api/search-image?query=sophisticated%20Xiaomi%2014%20Ultra%20smartphone%20with%20Leica%20camera%20system%20on%20clean%20white%20minimal%20background%20professional%20studio%20photography&width=600&height=600&seq=xiaomi14ultra011&orientation=squarish',
    badge: null,
    inStock: true,
    rating: 4.7,
    reviews: 95,
    description: 'Smartphone photo avec système Leica, capteur 1" et zoom optique 5x pour des clichés professionnels.',
    specs: {
      screen: '6.73" AMOLED 120Hz',
      processor: 'Snapdragon 8 Gen 3',
      camera: '50MP Leica 1"',
      battery: '5000 mAh',
      storage: '512GB'
    }
  },
  {
    id: 12,
    name: 'Dell XPS 15',
    category: 'Électronique',
    price: 1350000,
    oldPrice: null,
    image: 'https://readdy.ai/api/search-image?query=elegant%20Dell%20XPS%2015%20laptop%20with%20infinity%20edge%20display%20on%20clean%20white%20surface%20minimal%20background%20professional%20studio%20photography&width=600&height=600&seq=dellxps15012&orientation=squarish',
    badge: null,
    inStock: true,
    rating: 4.8,
    reviews: 167,
    description: 'Ordinateur portable créateur avec écran 4K OLED, Intel Core i9 et NVIDIA RTX 4060.',
    specs: {
      screen: '15.6" 4K OLED',
      processor: 'Intel Core i9-13900H',
      gpu: 'NVIDIA RTX 4060',
      ram: '32GB',
      storage: '1TB SSD'
    }
  },
  {
    id: 13,
    name: 'Sony PlayStation 5',
    category: 'Électronique',
    price: 420000,
    oldPrice: 480000,
    image: 'https://readdy.ai/api/search-image?query=modern%20Sony%20PlayStation%205%20gaming%20console%20with%20controller%20on%20pristine%20white%20background%20minimal%20studio%20setup%20product%20photography&width=600&height=600&seq=ps5013&orientation=squarish',
    badge: 'Promotion',
    inStock: true,
    rating: 4.9,
    reviews: 289,
    description: 'Console nouvelle génération avec SSD ultra-rapide, ray tracing et manette DualSense haptique.',
    specs: {
      cpu: 'AMD Zen 2',
      gpu: 'AMD RDNA 2',
      storage: '825GB SSD',
      resolution: '4K 120fps',
      features: 'Ray Tracing, 3D Audio'
    }
  },
  {
    id: 14,
    name: 'Bose QuietComfort Ultra',
    category: 'Accessoires',
    price: 165000,
    oldPrice: null,
    image: 'https://readdy.ai/api/search-image?query=premium%20Bose%20QuietComfort%20Ultra%20headphones%20with%20luxurious%20design%20on%20clean%20white%20minimal%20background%20professional%20product%20photography&width=600&height=600&seq=boseqc014&orientation=squarish',
    badge: null,
    inStock: true,
    rating: 4.7,
    reviews: 143,
    description: 'Casque audio haut de gamme avec réduction de bruit immersive et audio spatial Bose.',
    specs: {
      battery: '24h avec ANC',
      connectivity: 'Bluetooth 5.3',
      features: 'ANC, Audio Spatial',
      weight: '254g'
    }
  },
  {
    id: 15,
    name: 'Samsung Galaxy Buds2 Pro',
    category: 'Accessoires',
    price: 85000,
    oldPrice: 98000,
    image: 'https://readdy.ai/api/search-image?query=elegant%20Samsung%20Galaxy%20Buds2%20Pro%20wireless%20earbuds%20with%20charging%20case%20on%20pure%20white%20background%20minimal%20studio%20photography&width=600&height=600&seq=galaxybuds2pro015&orientation=squarish',
    badge: 'Promotion',
    inStock: true,
    rating: 4.5,
    reviews: 178,
    description: 'Écouteurs sans fil avec ANC intelligent, audio Hi-Fi 24bit et intégration parfaite Galaxy.',
    specs: {
      battery: '5h (18h avec boîtier)',
      connectivity: 'Bluetooth 5.3',
      features: 'ANC, IPX7, 360 Audio',
      drivers: '10mm'
    }
  },
  {
    id: 16,
    name: 'LG OLED C3 65"',
    category: 'Électroménager',
    price: 1250000,
    oldPrice: null,
    image: 'https://readdy.ai/api/search-image?query=luxurious%20LG%20OLED%20C3%2065%20inch%20television%20with%20gallery%20design%20on%20clean%20white%20background%20minimal%20studio%20setup%20professional%20photography&width=600&height=600&seq=lgoled65016&orientation=squarish',
    badge: 'Nouveau',
    inStock: true,
    rating: 4.9,
    reviews: 156,
    description: 'TV OLED premium avec processeur α9 Gen6, Dolby Vision IQ et parfait pour gaming 4K 120Hz.',
    specs: {
      screen: '65" OLED evo',
      resolution: '4K 3840x2160',
      refresh: '120Hz VRR',
      smart: 'webOS 23',
      gaming: 'HDMI 2.1, G-Sync'
    }
  },
  {
    id: 17,
    name: 'DJI Mini 4 Pro',
    category: 'Électronique',
    price: 580000,
    oldPrice: null,
    image: 'https://readdy.ai/api/search-image?query=sophisticated%20DJI%20Mini%204%20Pro%20drone%20with%20compact%20design%20on%20pristine%20white%20background%20minimal%20studio%20photography%20professional%20product%20shot&width=600&height=600&seq=djimini4pro017&orientation=squarish',
    badge: 'Nouveau',
    inStock: true,
    rating: 4.8,
    reviews: 124,
    description: 'Drone compact avec caméra 4K HDR, détection omnidirectionnelle et autonomie de 34 minutes.',
    specs: {
      camera: '4K/60fps HDR',
      sensor: '1/1.3" CMOS',
      flight: '34 min',
      range: '20 km',
      weight: '249g'
    }
  },
  {
    id: 18,
    name: 'Canon EOS R6 Mark II',
    category: 'Électronique',
    price: 2100000,
    oldPrice: null,
    image: 'https://readdy.ai/api/search-image?query=professional%20Canon%20EOS%20R6%20Mark%20II%20mirrorless%20camera%20with%20lens%20on%20clean%20white%20background%20minimal%20studio%20photography%20premium%20product%20shot&width=600&height=600&seq=canonr6ii018&orientation=squarish',
    badge: null,
    inStock: true,
    rating: 4.9,
    reviews: 87,
    description: 'Appareil photo hybride professionnel 24MP avec stabilisation IBIS 8 stops et vidéo 4K 60fps.',
    specs: {
      sensor: '24MP Full Frame',
      video: '4K 60fps',
      stabilization: 'IBIS 8 stops',
      autofocus: 'Dual Pixel II',
      fps: '40 fps'
    }
  },
  {
    id: 19,
    name: 'Dyson V15 Detect',
    category: 'Électroménager',
    price: 385000,
    oldPrice: 450000,
    image: 'https://readdy.ai/api/search-image?query=modern%20Dyson%20V15%20Detect%20cordless%20vacuum%20cleaner%20with%20laser%20technology%20on%20pristine%20white%20background%20minimal%20studio%20photography&width=600&height=600&seq=dysonv15019&orientation=squarish',
    badge: 'Promotion',
    inStock: true,
    rating: 4.7,
    reviews: 201,
    description: 'Aspirateur sans fil intelligent avec laser détecteur de poussière et écran LCD en temps réel.',
    specs: {
      battery: '60 min',
      power: '230W',
      capacity: '0.76L',
      features: 'Laser, LCD, HEPA',
      weight: '3.1 kg'
    }
  },
  {
    id: 20,
    name: 'Nespresso Vertuo Next',
    category: 'Électroménager',
    price: 125000,
    oldPrice: null,
    image: 'https://readdy.ai/api/search-image?query=elegant%20Nespresso%20Vertuo%20Next%20coffee%20machine%20with%20sleek%20design%20on%20clean%20white%20background%20minimal%20studio%20photography%20product%20shot&width=600&height=600&seq=nespresso020&orientation=squarish',
    badge: null,
    inStock: true,
    rating: 4.6,
    reviews: 167,
    description: 'Machine à café connectée avec technologie Centrifusion pour 5 tailles de tasses différentes.',
    specs: {
      capacity: '1.1L',
      pressure: '19 bars',
      sizes: '5 tailles',
      features: 'Bluetooth, Auto-off',
      heating: '30 secondes'
    }
  }
];

export const categories = [
  {
    id: 1,
    name: 'Téléphones',
    icon: 'ri-smartphone-line',
    count: 156,
    image: 'https://readdy.ai/api/search-image?query=collection%20of%20modern%20premium%20smartphones%20arranged%20artistically%20on%20clean%20white%20background%20minimal%20studio%20photography%20tech%20category%20display&width=800&height=600&seq=categoryphones001&orientation=landscape'
  },
  {
    id: 2,
    name: 'Électroménager',
    icon: 'ri-tv-line',
    count: 89,
    image: 'https://readdy.ai/api/search-image?query=modern%20home%20appliances%20and%20electronics%20arranged%20on%20pristine%20white%20background%20minimal%20clean%20studio%20setup%20category%20showcase&width=800&height=600&seq=categoryappliances002&orientation=landscape'
  },
  {
    id: 3,
    name: 'Accessoires',
    icon: 'ri-headphone-line',
    count: 234,
    image: 'https://readdy.ai/api/search-image?query=premium%20tech%20accessories%20headphones%20chargers%20cases%20arranged%20beautifully%20on%20white%20minimal%20background%20clean%20studio%20photography&width=800&height=600&seq=categoryaccessories003&orientation=landscape'
  }
];

export const testimonials = [
  {
    id: 1,
    name: 'Marie Kouam',
    role: 'Cliente fidèle',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20smiling%20african%20woman%20in%20her%2030s%20with%20natural%20lighting%20clean%20background%20headshot%20photography&width=200&height=200&seq=testimonial001&orientation=squarish',
    rating: 5,
    comment: 'Excellent service ! J\'ai acheté mon iPhone chez Elvis-Telecom et je suis très satisfaite. Produits authentiques et prix compétitifs.',
    date: '15 Mars 2024'
  },
  {
    id: 2,
    name: 'Jean-Paul Nkomo',
    role: 'Client régulier',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20confident%20african%20man%20in%20his%2040s%20with%20natural%20lighting%20clean%20background%20headshot%20photography&width=200&height=200&seq=testimonial002&orientation=squarish',
    rating: 5,
    comment: 'Boutique sérieuse avec un personnel accueillant. J\'ai trouvé exactement ce que je cherchais. Je recommande vivement !',
    date: '8 Mars 2024'
  },
  {
    id: 3,
    name: 'Sylvie Mbarga',
    role: 'Nouvelle cliente',
    avatar: 'https://readdy.ai/api/search-image?query=professional%20portrait%20of%20cheerful%20african%20woman%20in%20her%2020s%20with%20natural%20lighting%20clean%20background%20headshot%20photography&width=200&height=200&seq=testimonial003&orientation=squarish',
    rating: 5,
    comment: 'Livraison rapide et produit conforme à la description. Le service après-vente est au top. Merci Elvis-Telecom !',
    date: '2 Mars 2024'
  }
];

export const promotions = [
  {
    id: 1,
    title: 'Méga Promo iPhone',
    description: 'Jusqu\'à 100 000 FCFA de réduction sur les iPhone 15',
    discount: '100 000 FCFA',
    endDate: '2024-04-30T23:59:59',
    image: 'https://readdy.ai/api/search-image?query=exciting%20promotional%20banner%20for%20iPhone%20sale%20with%20vibrant%20colors%20modern%20design%20clean%20white%20background%20professional%20marketing%20photography&width=800&height=400&seq=promo001&orientation=landscape',
    products: [1]
  },
  {
    id: 2,
    title: 'Offre Spéciale TV',
    description: 'Économisez sur nos Smart TV Samsung et LG',
    discount: 'Jusqu\'à -15%',
    endDate: '2024-04-25T23:59:59',
    image: 'https://readdy.ai/api/search-image?query=attractive%20promotional%20banner%20for%20smart%20TV%20sale%20with%20modern%20design%20vibrant%20colors%20clean%20white%20background%20professional%20marketing%20photography&width=800&height=400&seq=promo002&orientation=landscape',
    products: [7, 16]
  },
  {
    id: 3,
    title: 'Pack Accessoires',
    description: 'Achetez 2 accessoires, obtenez 10% de réduction',
    discount: '-10%',
    endDate: '2024-04-20T23:59:59',
    image: 'https://readdy.ai/api/search-image?query=dynamic%20promotional%20banner%20for%20tech%20accessories%20bundle%20with%20modern%20design%20vibrant%20colors%20clean%20white%20background%20professional%20marketing%20photography&width=800&height=400&seq=promo003&orientation=landscape',
    products: [4, 5, 14, 15]
  }
];
