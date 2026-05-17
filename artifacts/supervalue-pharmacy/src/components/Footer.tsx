import { Link } from 'wouter';
import { SiInstagram, SiFacebook, SiWhatsapp } from 'react-icons/si';
import { Phone, Mail } from 'lucide-react';

const PHONE = '+918726085555';
const WHATSAPP_URL = 'https://wa.me/918726085555';
const INSTAGRAM_URL = 'https://www.instagram.com/supervaluepharmacy_lko?igsh=MTV5ZTlidzd5a2wwZQ==';
const FACEBOOK_URL = 'https://www.facebook.com/SupervaluePharmacyCentral';

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-6 max-w-7xl py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

          {/* Brand */}
          <div className="flex flex-col items-start gap-4">
            <img src="/logo.png" alt="Supervalue Pharmacy" className="h-16 w-auto object-contain brightness-0 invert" />
            <p className="text-primary-foreground/80 text-sm leading-relaxed max-w-xs">
              Integrated. Intelligent. भरोसेमंद.
            </p>
            <p className="text-primary-foreground/60 text-xs">Supervalue Pharmacy Pvt. Ltd.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4 uppercase tracking-wider text-xs">Quick Links</h4>
            <div className="flex flex-col gap-3">
              {[
                { href: '/about', label: 'About Us' },
                { href: '/services', label: 'Services' },
                { href: '/technology', label: 'Technology' },
                { href: '/supply-network', label: 'Supply Network' },
                { href: '/products', label: 'Products' },
                { href: '/contact', label: 'Contact' },
              ].map(link => (
                <Link key={link.href} href={link.href} className="text-primary-foreground/70 hover:text-accent transition-colors text-sm">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="font-bold text-white mb-4 uppercase tracking-wider text-xs">Connect</h4>
            <div className="flex flex-col gap-4">
              <a href={`tel:${PHONE}`} className="flex items-center gap-3 text-primary-foreground/70 hover:text-accent transition-colors text-sm group" data-testid="link-footer-phone">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <span>+91 87260 85555</span>
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="flex items-center gap-3 text-primary-foreground/70 hover:text-accent transition-colors text-sm group" data-testid="link-footer-whatsapp">
                <SiWhatsapp className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>WhatsApp Us</span>
              </a>
              <a href="mailto:info@supervaluepharmacy.in" className="flex items-center gap-3 text-primary-foreground/70 hover:text-accent transition-colors text-sm">
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <span>info@supervaluepharmacy.in</span>
              </a>

              {/* Social Icons */}
              <div className="flex items-center gap-4 mt-2">
                <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" data-testid="link-footer-instagram" aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                  <SiInstagram className="w-4 h-4" />
                </a>
                <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" data-testid="link-footer-facebook" aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors">
                  <SiFacebook className="w-4 h-4" />
                </a>
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" data-testid="link-footer-whatsapp-icon" aria-label="WhatsApp"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#25D366] transition-colors">
                  <SiWhatsapp className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-primary-foreground/50 text-sm">
          <p>&copy; {new Date().getFullYear()} Supervalue Pharmacy Pvt. Ltd. All rights reserved.</p>
          <p>Lucknow, Uttar Pradesh, India</p>
        </div>
      </div>
    </footer>
  );
}
