import { useState } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import '../declarations.d.ts';
import logo from '../assets/logo.png';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: 'home' | 'services' | 'about' | 'blog' | 'contact') => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', page: 'home' as const },
    { name: 'Services', page: 'services' as const },
    { name: 'About', page: 'about' as const },
    { name: 'Blog', page: 'blog' as const },
    { name: 'Contact', page: 'contact' as const },
  ];

  const handleNavClick = (page: 'home' | 'services' | 'about' | 'blog' | 'contact') => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  const openWhatsApp = () => {
    window.open(
      "https://api.whatsapp.com/message/DSTM3QAEEC2IO1?autoload=1&app_absent=0",
      "_blank"
    );
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-black text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
            <div className="flex flex-wrap items-center gap-2 sm:gap-4">
              <a href="tel:02031504243" className="flex items-center gap-1 sm:gap-2 hover:text-red-500 transition-colors">
                <Phone className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="text-xs sm:text-sm">02031504243</span>
              </a>
              <button
                onClick={openWhatsApp}
                className="flex items-center gap-1 sm:gap-2 hover:text-red-500 transition-colors"
              >
                <MapPin className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="text-xs sm:text-sm hidden sm:inline">Perivale, London</span>
                <span className="text-xs sm:text-sm sm:hidden">London</span>
              </button>
            </div>
            <div className="text-xs sm:text-sm hidden lg:block">
              Mon - Fri: 8:00 AM - 6:00 PM | Sat: 9:00 AM - 4:00 PM
            </div>
            <div className="text-xs sm:text-sm lg:hidden">
              Mon - Sat: 8AM - 6PM
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-24 lg:h-28">
          {/* Logo */}
          <div className="flex-shrink-0">
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center"
            >
              <img
                src={logo}
                alt="Perivale Motor Services"
                className="h-16 sm:h-20 lg:h-24 w-auto"
              />
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item.page)}
                className={`transition-colors ${currentPage === item.page
                  ? 'text-red-600'
                  : 'text-black hover:text-red-600'
                  }`}
              >
                {item.name}
              </button>
            ))}
            <Button
              onClick={openWhatsApp}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Book Now
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-black p-2"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col gap-4">
              {navigation.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.page)}
                  className={`text-left py-2 transition-colors ${currentPage === item.page
                    ? 'text-red-600'
                    : 'text-black hover:text-red-600'
                    }`}
                >
                  {item.name}
                </button>
              ))}
              <Button
                onClick={openWhatsApp}
                className="bg-red-600 hover:bg-red-700 text-white w-full"
              >
                Book Now
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
