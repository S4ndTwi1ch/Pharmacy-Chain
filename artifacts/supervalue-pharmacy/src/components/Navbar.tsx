import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/technology', label: 'Technology' },
  { href: '/supply-network', label: 'Supply Network' },
  { href: '/products', label: 'Products' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white border-b border-gray-100 z-50 h-20 flex items-center">
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        <Link href="/" className="font-heading font-bold text-2xl text-primary">
          Supervalue Pharmacy
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-accent ${
                location === link.href ? 'text-accent' : 'text-gray-600'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/order" className="bg-accent text-white px-5 py-2 rounded-full text-sm font-bold shadow-sm hover:bg-accent/90 transition-all hover:-translate-y-0.5">
            Order Now
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-primary p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="absolute top-20 left-0 right-0 bg-white border-b border-gray-100 p-4 shadow-lg md:hidden">
          <div className="flex flex-col space-y-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-base font-medium px-4 py-2 rounded-md ${
                  location === link.href ? 'bg-primary/5 text-primary' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/order"
              onClick={() => setIsOpen(false)}
              className="text-base font-bold px-4 py-3 rounded-md bg-accent text-white text-center mt-2"
            >
              Order Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
