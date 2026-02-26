import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';
import WhatsAppFloat from '../../components/feature/WhatsAppFloat';
import Button from '../../components/base/Button';

export default function Services() {
  const services = [
    {
      id: 1,
      icon: 'ri-smartphone-line',
      title: 'Vente de Téléphones',
      description: 'Large sélection de smartphones neufs et authentiques des plus grandes marques : iPhone, Samsung, Huawei, Xiaomi et plus encore.',
      features: ['Produits 100% authentiques', 'Garantie constructeur', 'Prix compétitifs', 'Conseils personnalisés']
    },
    {
      id: 2,
      icon: 'ri-tv-line',
      title: 'Électroménager',
      description: 'Équipez votre maison avec nos appareils électroménagers de qualité : téléviseurs, réfrigérateurs, machines à laver et plus.',
      features: ['Grandes marques', 'Installation disponible', 'Service après-vente', 'Garantie étendue']
    },
    {
      id: 3,
      icon: 'ri-headphone-line',
      title: 'Accessoires',
      description: 'Tous les accessoires dont vous avez besoin : écouteurs, chargeurs, coques de protection, câbles et bien plus.',
      features: ['Large choix', 'Accessoires originaux', 'Prix abordables', 'Stock permanent']
    },
    {
      id: 4,
      icon: 'ri-shield-check-line',
      title: 'Garantie & SAV',
      description: 'Bénéficiez d\'une garantie complète sur tous nos produits avec un service après-vente réactif et professionnel.',
      features: ['Garantie constructeur', 'Réparations', 'Échanges possibles', 'Support technique']
    },
    {
      id: 5,
      icon: 'ri-truck-line',
      title: 'Livraison',
      description: 'Service de livraison rapide et sécurisé dans toute la ville de Yaoundé et ses environs.',
      features: ['Livraison rapide', 'Emballage sécurisé', 'Suivi de commande', 'Paiement à la livraison']
    },
    {
      id: 6,
      icon: 'ri-customer-service-2-line',
      title: 'Conseil Client',
      description: 'Notre équipe d\'experts est à votre disposition pour vous conseiller et vous aider à choisir le produit idéal.',
      features: ['Experts disponibles', 'Conseils gratuits', 'Démonstrations', 'Comparatifs produits']
    }
  ];

  const faqs = [
    {
      question: 'Vos produits sont-ils authentiques ?',
      answer: 'Oui, tous nos produits sont 100% authentiques et proviennent directement des distributeurs officiels. Chaque produit est accompagné de sa garantie constructeur.'
    },
    {
      question: 'Proposez-vous une garantie ?',
      answer: 'Absolument ! Tous nos produits bénéficient de la garantie constructeur. La durée varie selon les produits (généralement 12 à 24 mois).'
    },
    {
      question: 'Comment puis-je passer commande ?',
      answer: 'Vous pouvez commander directement via WhatsApp, par téléphone, ou en visitant notre boutique à Messassi. Notre équipe vous guidera dans le processus.'
    },
    {
      question: 'Livrez-vous à domicile ?',
      answer: 'Oui, nous proposons un service de livraison rapide dans toute la ville de Yaoundé et ses environs. Les frais de livraison varient selon la distance.'
    },
    {
      question: 'Quels sont vos moyens de paiement ?',
      answer: 'Nous acceptons les paiements en espèces, par Mobile Money (MTN, Orange), et par virement bancaire. Le paiement à la livraison est également possible.'
    },
    {
      question: 'Puis-je échanger un produit ?',
      answer: 'Oui, sous certaines conditions. Si le produit présente un défaut de fabrication ou ne correspond pas à la description, nous procédons à un échange dans les 7 jours suivant l\'achat.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <WhatsAppFloat />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gray-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Nos Services</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Découvrez l'ensemble de nos services conçus pour vous offrir la meilleure expérience d'achat
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border border-gray-100"
              >
                <div className="w-16 h-16 flex items-center justify-center bg-gray-900 rounded-2xl mb-6">
                  <i className={`${service.icon} text-3xl text-white`}></i>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-sm text-gray-700">
                      <i className="ri-check-line text-gray-900 mr-2"></i>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Comment ça marche ?</h2>
            <p className="text-lg text-gray-600">Un processus simple et rapide pour vos achats</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 flex items-center justify-center bg-gray-900 rounded-full mx-auto mb-4">
                <span className="text-3xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Choisissez</h3>
              <p className="text-gray-600">Parcourez notre catalogue et sélectionnez vos produits</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 flex items-center justify-center bg-gray-700 rounded-full mx-auto mb-4">
                <span className="text-3xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Contactez</h3>
              <p className="text-gray-600">Contactez-nous via WhatsApp ou téléphone</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 flex items-center justify-center bg-gray-900 rounded-full mx-auto mb-4">
                <span className="text-3xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Confirmez</h3>
              <p className="text-gray-600">Confirmez votre commande et choisissez le mode de livraison</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 flex items-center justify-center bg-gray-700 rounded-full mx-auto mb-4">
                <span className="text-3xl font-bold text-white">4</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Recevez</h3>
              <p className="text-gray-600">Recevez votre produit rapidement et en toute sécurité</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Questions Fréquentes</h2>
            <p className="text-lg text-gray-600">Trouvez les réponses à vos questions</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100"
              >
                <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-gray-50 transition-colors">
                  <h4 className="text-lg font-semibold text-gray-900 pr-4">{faq.question}</h4>
                  <i className="ri-arrow-down-s-line text-2xl text-gray-400 group-open:rotate-180 transition-transform"></i>
                </summary>
                <div className="px-6 pb-6">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Besoin d'aide ?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Notre équipe est disponible pour répondre à toutes vos questions
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="https://wa.me/237693456789" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="min-w-[200px] bg-white text-gray-900 hover:bg-gray-100">
                <i className="ri-whatsapp-line mr-2"></i>
                WhatsApp
              </Button>
            </a>
            <a href="tel:+237693456789">
              <Button size="lg" variant="outline" className="min-w-[200px] border-white text-white hover:bg-white hover:text-gray-900">
                <i className="ri-phone-line mr-2"></i>
                Appelez-nous
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}