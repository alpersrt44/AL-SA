import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#002C5F] text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-4">sahibinden.com Hakkında</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="hover:text-[#FFD000] transition-colors">
                  Hakkımızda
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FFD000] transition-colors">
                  İletişim
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-[#FFD000] transition-colors">
                  Kariyer
                </Link>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="font-bold text-lg mb-4">Yardım</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/help" className="hover:text-[#FFD000] transition-colors">
                  Sıkça Sorulan Sorular
                </Link>
              </li>
              <li>
                <Link to="/how-to-sell" className="hover:text-[#FFD000] transition-colors">
                  Nasıl İlan Veririm?
                </Link>
              </li>
              <li>
                <Link to="/safety" className="hover:text-[#FFD000] transition-colors">
                  Güvenli Alışveriş
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-bold text-lg mb-4">Yasal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/terms" className="hover:text-[#FFD000] transition-colors">
                  Kullanım Koşulları
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-[#FFD000] transition-colors">
                  Gizlilik Politikası
                </Link>
              </li>
              <li>
                <Link to="/cookies" className="hover:text-[#FFD000] transition-colors">
                  Çerez Politikası
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-bold text-lg mb-4">Bizi Takip Edin</h3>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FFD000] transition-colors"
              >
                <Facebook className="w-6 h-6" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FFD000] transition-colors"
              >
                <Twitter className="w-6 h-6" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FFD000] transition-colors"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FFD000] transition-colors"
              >
                <Youtube className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2025 sahibinden.com - Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
