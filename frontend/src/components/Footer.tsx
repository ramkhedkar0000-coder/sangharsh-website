import { Button } from '@/components/ui/button';
import { 
  Instagram, 
  Facebook, 
  MessageCircle, 
  Mail, 
  Phone, 
  MapPin,
  Heart
} from 'lucide-react';
const Footer = () => {

  const quickLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#services', label: 'Services' },
    { href: '#contact', label: 'Contact' }
  ];

  const services = [
    'Logo & Branding',
    'Social Media Graphics',
    'Political Campaigns',
    'Print Design',
    'Product Packaging',
    'UI/UX Design'
  ];

  const socialLinks = [
    { icon: Instagram, href: 'https://instagram.com/sangharsh_graphics', label: 'Instagram' },
    { icon: Facebook, href: 'https://facebook.com/sangharshgraphics', label: 'Facebook' },
    { icon: MessageCircle, href: 'https://wa.me/919876543210', label: 'WhatsApp' }
  ];

  return (
    <footer className="relative bg-primary text-white overflow-hidden">

      <div className="container mx-auto px-4 py-16 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 xl:gap-12">
          {/* Company Info */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-6">
            <h3 className="text-2xl font-bold">Sangharsh Graphics</h3>
            <p className="text-white/80 leading-relaxed">
              Transforming ideas into stunning visual experiences. Your trusted partner for all graphic design needs, from branding to digital.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center transition-all duration-300 hover:bg-white/20 hover:scale-110"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a 
                    href={link.href}
                    className="text-white/80 hover:text-white transition-all duration-300 hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service} className="flex items-start">
                  <span className="text-white/80 hover:text-white transition-colors">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-semibold mb-6">Get in Touch</h4>
            <div className="space-y-4 text-white/80">
               <a href="tel:+919876543210" className="flex items-center space-x-3 group">
                <Phone className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" />
                <span className="group-hover:text-white transition-colors">+91 98765 43210</span>
              </a>
              <a href="mailto:hello@sangharshgraphics.com" className="flex items-center space-x-3 group">
                <Mail className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" />
                <span className="group-hover:text-white transition-colors">hello@sangharshgraphics.com</span>
              </a>
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-white/60 mt-1" />
                <span>Nanded, Maharashtra</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-2 text-sm text-white/80 text-center sm:text-left">
              <span>© {new Date().getFullYear()} Binary Tech Buddies Made with</span>
              <Heart className="w-4 h-4 text-red-400 fill-current inline-block" />
              <span>in India</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
