import React from 'react';
import { Link } from 'wouter';

export default function Footer() {
  return (
    <footer className="bg-primary text-white py-12">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <h2 className="font-heading font-bold text-2xl mb-2">Supervalue Pharmacy</h2>
            <p className="text-primary-foreground/80 font-medium">Precision. Trust. Care.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/about" className="hover:text-accent transition-colors">About</Link>
            <Link href="/services" className="hover:text-accent transition-colors">Services</Link>
            <Link href="/contact" className="hover:text-accent transition-colors">Contact</Link>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 pt-8 text-center text-primary-foreground/60 text-sm">
          <p>&copy; {new Date().getFullYear()} Supervalue Pharmacy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
