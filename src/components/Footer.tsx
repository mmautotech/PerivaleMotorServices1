import { Facebook, Instagram, MapPin, Phone, Mail } from 'lucide-react';
import '../declarations.d.ts';
import logo from '../assets/logo.png';

interface FooterProps {
  onNavigate: (page: 'home' | 'services' | 'about' | 'blog' | 'contact') => void;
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
                src={logo}
                alt="Perivale Motor Services 1"
                className="h-24 sm:h-24 w-auto"
              />
            </div>
            <p className="text-gray-400 mb-6">
              Your trusted partner for all automotive needs in London. Professional service since 1995.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/checkpoint/1501092823525282/?next=https%3A%2F%2Fwww.facebook.com%2Fperivalemotorservices%2F#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>

              {/* WhatsApp Icon */}
              <a
                href="https://api.whatsapp.com/message/DSTM3QAEEC2IO1?autoload=1&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-500 transition-colors"
              >
                <svg
                  xmlns="https://cdn.vectorstock.com/i/1000v/00/62/whatsapp-social-media-icon-design-template-vector-22340062.jpg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-5 w-5 text-white"
                >
                  <path d="M20.52 3.48a11.82 11.82 0 0 0-16.7 0c-4.66 4.66-4.66 12.25 0 16.91L2 22l3.6-1.2a11.81 11.81 0 0 0 14.92-17.32zM12 20.5c-4.14 0-7.5-3.36-7.5-7.5s3.36-7.5 7.5-7.5 7.5 3.36 7.5 7.5-3.36 7.5-7.5 7.5zm3.5-10.5c-.18-.3-.5-.4-.84-.3l-1.96.58c-.26.08-.48.28-.55.54l-.28.94c-.06.21-.19.39-.37.52-.23.18-.48.36-.7.53-.17.13-.37.19-.57.16-.2-.03-.39-.12-.55-.24l-.92-.74c-.17-.14-.36-.2-.56-.18-.2.03-.37.13-.5.27-.38.36-.8.66-1.23.88-.37.18-.39.66-.05.85l.92.53c.35.2.74.31 1.14.31.58 0 1.15-.14 1.66-.41.28-.15.55-.33.81-.53l.92.54c.33.2.74.1.92-.23l.27-.47c.15-.27.2-.58.14-.88l-.3-1.06z" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/perivalemotorservices1/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 text-white">Our Services</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="text-gray-400 hover:text-red-600 transition-colors text-left"
                >
                  MOT Testing
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="text-gray-400 hover:text-red-600 transition-colors text-left"
                >
                  Full Service
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="text-gray-400 hover:text-red-600 transition-colors text-left"
                >
                  Diagnostics
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="text-gray-400 hover:text-red-600 transition-colors text-left"
                >
                  Brake Repairs
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="text-gray-400 hover:text-red-600 transition-colors text-left"
                >
                  Clutch Replacement
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="text-gray-400 hover:text-red-600 transition-colors text-left"
                >
                  Air Conditioning
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => onNavigate(link.page)}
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
            <h4 className="mb-4 text-white">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400">
                  67 Bideford Ave,<br />
                  Perivale, Greenford<br />
                  7PP, United Kingdom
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
              <button className="text-gray-400 hover:text-red-600 transition-colors">
                Privacy Policy
              </button>
              <button className="text-gray-400 hover:text-red-600 transition-colors">
                Terms of Service
              </button>
              <button className="text-gray-400 hover:text-red-600 transition-colors">
                Cookie Policy
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
