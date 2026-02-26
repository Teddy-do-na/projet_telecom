import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <img 
              src="https://public.readdy.ai/ai/img_res/5f687519-f042-4f8c-8f0d-48df14d52add.png" 
              alt="Elvis-Telecom" 
              className="h-12 w-auto"
            />
            <p className="text-sm text-gray-400">
              Votre boutique d'électronique de confiance à Messassi, Yaoundé. Produits authentiques et service de qualité.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-gray-700 transition-colors cursor-pointer">
                <i className="ri-facebook-fill text-lg"></i>
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-gray-700 transition-colors cursor-pointer">
                <i className="ri-instagram-line text-lg"></i>
              </a>
              <a href="https://wa.me/658627307" target="_blank" rel="noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-gray-800 rounded-full hover:bg-gray-700 transition-colors cursor-pointer">
                <i className="ri-whatsapp-line text-lg"></i>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-sm text-gray-400 hover:text-white transition-colors">Accueil</Link></li>
              <li><Link to="/nos-produits" className="text-sm text-gray-400 hover:text-white transition-colors">Nos Produits</Link></li>
              <li><Link to="/services" className="text-sm text-gray-400 hover:text-white transition-colors">Services</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Catégories</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Téléphones</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Électroménager</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">Accessoires</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <i className="ri-map-pin-line text-lg mt-0.5"></i>
                <span className="text-sm text-gray-400">Carrefour Messassi, à côté de CCA Bank<br/>Yaoundé, Cameroun</span>
              </li>
              <li className="flex items-center space-x-2">
                <i className="ri-phone-line text-lg"></i>
                <a href="tel:658627307" className="text-sm text-gray-400 hover:text-white transition-colors">658 627 307</a>
              </li>
              <li className="flex items-center space-x-2">
                <i className="ri-mail-line text-lg"></i>
                <a href="mailto:contact@elvis-telecom.cm" className="text-sm text-gray-400 hover:text-white transition-colors">contact@elvis-telecom.cm</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-gray-400">
            © {currentYear} Elvis-Telecom. Tous droits réservés.
          </p>
          <a 
            href="https://readdy.ai/?ref=logo" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm text-gray-400 hover:text-white transition-colors"
          >
            Powered by Readdy
          </a>
        </div>
      </div>
    </footer>
  );
}