import React, { useEffect } from 'react';
import { useLocation } from 'wouter';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingActions from './FloatingActions';
import GridBackground from './GridBackground';
import { OrderModalProvider } from './OrderModal';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <OrderModalProvider>
      <GridBackground />
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow pt-20">
          {children}
        </main>
        <Footer />
        <FloatingActions />
      </div>
    </OrderModalProvider>
  );
}
