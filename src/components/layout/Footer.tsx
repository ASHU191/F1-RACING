import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail, MapPin, Phone } from 'lucide-react';

const footerLinks = {
  racing: [
    { name: 'Drivers', path: '/racers' },
    { name: 'Teams', path: '/teams' },
    { name: 'Cars', path: '/cars' },
    { name: 'Calendar', path: '/calendar' },
  ],
  info: [
    { name: 'Standings', path: '/standings' },
    { name: 'Results', path: '/standings' },
    { name: 'News', path: '/' },
    { name: 'Videos', path: '/' },
  ],
  legal: [
    { name: 'Privacy Policy', path: '/' },
    { name: 'Terms of Use', path: '/' },
    { name: 'Cookie Policy', path: '/' },
    { name: 'Contact', path: '/contact' },
  ],
};

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'Youtube' },
];

export function Footer() {
  return (
    <footer className="bg-card border-t border-border/50 mt-auto">
      <div className="container mx-auto px-4 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-primary rounded-sm flex items-center justify-center transform -skew-x-6">
                <span className="font-racing text-primary-foreground text-lg font-bold transform skew-x-6">
                  F1
                </span>
              </div>
              <span className="font-racing text-xl tracking-wider">RACING</span>
            </Link>
            <p className="text-muted-foreground text-sm mb-6 max-w-xs">
              Experience the thrill of Formula 1 racing. The pinnacle of motorsport, where speed meets precision.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center
                           hover:bg-primary hover:text-primary-foreground transition-all duration-300
                           hover:scale-110"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Racing Links */}
          <div>
            <h4 className="font-racing text-sm uppercase tracking-wider mb-4 text-foreground">
              Racing
            </h4>
            <ul className="space-y-3">
              {footerLinks.racing.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground text-sm hover:text-primary transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info Links */}
          <div>
            <h4 className="font-racing text-sm uppercase tracking-wider mb-4 text-foreground">
              Information
            </h4>
            <ul className="space-y-3">
              {footerLinks.info.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground text-sm hover:text-primary transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-racing text-sm uppercase tracking-wider mb-4 text-foreground">
              Legal
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-muted-foreground text-sm hover:text-primary transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-1">
            <h4 className="font-racing text-sm uppercase tracking-wider mb-4 text-foreground">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-muted-foreground text-sm">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Monaco, Europe</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground text-sm">
                <Phone className="w-4 h-4 text-primary" />
                <a href="tel:03010209887" className="hover:text-primary transition-colors">03010209887</a>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground text-sm">
                <Mail className="w-4 h-4 text-primary" />
                <span>info@f1racing.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm text-center md:text-left">
            © {new Date().getFullYear()} F1 Racing. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-muted-foreground text-xs uppercase tracking-wider">
              The Pinnacle of Motorsport
            </span>
            <div className="flex gap-1">
              <span className="w-4 h-1 bg-primary rounded-full" />
              <span className="w-2 h-1 bg-muted rounded-full" />
              <span className="w-1 h-1 bg-muted rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
