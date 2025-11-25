import { Facebook, Instagram, MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import '../declarations.d.ts';

interface FooterProps {
  onNavigate?: (page: 'home' | 'services' | 'about' | 'blog' | 'contact') => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', page: 'home' as const },
    { name: 'About Us', page: 'about' as const },
    { name: 'Services', page: 'services' as const },
    { name: 'Blog', page: 'blog' as const },
    { name: 'Contact', page: 'contact' as const },
  ];

  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="mb-4">
              <img
                src="/assets/logo.png"
                alt="Perivale Motor Services 1"
                className="h-24 sm:h-24 w-auto"
              />
            </div>
            <p className="text-gray-400 mb-6">
              Your trusted partner for all automotive needs in London. Professional service since 1995.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/perivalemotorservices/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>

              <a
                href="https://api.whatsapp.com/message/DSTM3QAEEC2IO1?autoload=1&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-500 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5 text-white" />
              </a>

              <a
                href="https://www.instagram.com/perivalemotorservices1/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 text-white font-semibold">Our Services</h4>
            <ul className="space-y-2">
              {['MOT Testing', 'Full Service', 'Diagnostics', 'Brake Repairs', 'Clutch Replacement', 'Air Conditioning'].map((service) => (
                <li key={service}>
                  <button
                    onClick={() => onNavigate?.('services')}
                    className="text-gray-400 hover:text-red-600 transition-colors text-left"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-white font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => onNavigate?.(link.page)}
                    className="text-gray-400 hover:text-red-600 transition-colors text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-4 text-white font-semibold">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">
                  67 Bideford Ave,<br />
                  Perivale, Greenford<br />
                  UB6 7PP, United Kingdom
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-red-600 flex-shrink-0" />
                <a href="tel:02031504243" className="text-gray-400 hover:text-red-600 transition-colors">
                  02031504243
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-red-600 flex-shrink-0" />
                <a href="mailto:perivalemotorservices1@gmail.com" className="text-gray-400 hover:text-red-600 transition-colors">
                  perivalemotorservices1@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {currentYear} Perivale Motor Services 1. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
                <button key={item} className="text-gray-400 hover:text-red-600 transition-colors">
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
