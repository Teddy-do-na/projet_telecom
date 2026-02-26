import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  // Add scroll listener with proper cleanup and safety checks
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check in case the page loads already scrolled
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navLinks = [
    { path: '/', label: 'Accueil' },
    { path: '/nos-produits', label: 'Nos Produits' },
    { path: '/services', label: 'Services' },
    { path: '/contact', label: 'Contact' },
  ];

  const shouldBeTransparent = isHomePage && !isScrolled;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        shouldBeTransparent ? 'bg-transparent' : 'bg-white shadow-lg'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-3">
            <img
              src="https://public.readdy.ai/ai/img_res/5f687519-f042-4f8c-8f0d-48df14d52add.png"
              alt="Elvis-Telecom Logo"
              className="h-12 w-auto"
            />
            <div className="flex flex-col">
              <span
                className={`text-xl font-bold transition-colors ${
                  shouldBeTransparent ? 'text-white' : 'text-gray-900'
                }`}
              >
                Elvis-Telecom
              </span>
              <span
                className={`text-xs transition-colors ${
                  shouldBeTransparent ? 'text-white/90' : 'text-gray-600'
                }`}
              >
                Yaoundé - Messassi
              </span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-base font-medium transition-colors ${
                  location.pathname === link.path ||
                  (link.path === '/nos-produits' && location.pathname === '/catalogue')
                    ? shouldBeTransparent
                      ? 'text-white font-semibold'
                      : 'text-[#1E90FF]'
                    : shouldBeTransparent
                    ? 'text-white/90 hover:text-white'
                    : 'text-gray-700 hover:text-[#1E90FF]'
                }`}
              >
                {link.label}
              </Link>
            ))}

            <a
              href="https://wa.me/658627307"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 px-5 py-2.5 bg-[#25D366] text-white rounded-lg hover:bg-[#20BA5A] transition-colors whitespace-nowrap cursor-pointer"
            >
              <i className="ri-whatsapp-line text-lg"></i>
              <span className="text-sm font-medium">Contactez-nous</span>
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg cursor-pointer ${
              shouldBeTransparent ? 'text-white' : 'text-gray-900'
            }`}
            aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            <i className={`${isMobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl`}></i>
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-lg text-base font-medium transition-colors ${
                  location.pathname === link.path ||
                  (link.path === '/nos-produits' && location.pathname === '/catalogue')
                    ? 'bg-[#1E90FF] text-white'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </Link>
            ))}

            <a
              href="https://wa.me/658627307"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 px-4 py-2.5 bg-[#25D366] text-white rounded-lg hover:bg-[#20BA5A] transition-colors cursor-pointer"
            >
              <i className="ri-whatsapp-line text-lg"></i>
              <span className="text-sm font-medium">Contactez-nous</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
