import { Facebook, Twitter, Instagram, Youtube, Linkedin } from 'lucide-react';

const categories = [
  { name: 'Gündem', href: '#' },
  { name: 'Dünya', href: '#' },
  { name: 'Ekonomi', href: '#' },
  { name: 'Spor', href: '#' },
  { name: 'Teknoloji', href: '#' },
  { name: 'Yaşam', href: '#' },
  { name: 'Sağlık', href: '#' },
  { name: 'Kültür', href: '#' },
];

const quickLinks = [
  { name: 'Hakkımızda', href: '#' },
  { name: 'İletişim', href: '#' },
  { name: 'Künye', href: '#' },
  { name: 'Gizlilik Politikası', href: '#' },
  { name: 'Kullanım Koşulları', href: '#' },
  { name: 'Çerez Politikası', href: '#' },
];

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'Youtube', icon: Youtube, href: '#' },
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-6">
              <div className="bg-red-600 text-white px-2.5 py-1 rounded-lg">
                <span className="text-lg font-black tracking-tight">G24</span>
              </div>
              <span className="text-lg font-bold">HABER</span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              G24 Haber, güncel ve tarafsız habercilik anlayışıyla Türkiye'nin ve dünyanın 
              en önemli gelişmelerini anında okuyucularına ulaştıran dijital haber platformudur.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-red-600 transition-colors"
                  title={social.name}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">
              Kategoriler
            </h3>
            <ul className="space-y-2">
              {categories.map((category) => (
                <li key={category.name}>
                  <a 
                    href={category.href}
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">
              Hızlı Bağlantılar
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">
              İletişim
            </h3>
            <div className="space-y-3 text-sm text-gray-300">
              <p>iletisim@g24haber.com</p>
              <p>+90 312 123 45 67</p>
              <p>Ankara, Türkiye</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2026 G24 Haber. Tüm hakları saklıdır.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">
                Gizlilik
              </a>
              <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">
                Kullanım Koşulları
              </a>
              <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">
                Çerezler
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
