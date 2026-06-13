import { useState, useEffect } from 'react';
import { Phone } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { motion, AnimatePresence } from 'framer-motion';
import StorePickerSheet from './StorePickerSheet';

type PickerMode = 'whatsapp' | 'call' | null;

export default function FloatingActions() {
  const [show, setShow] = useState(false);
  const [picker, setPicker] = useState<PickerMode>(null);

  useEffect(() => {
    const handleScroll = () => setShow(window.scrollY > 200 || window.innerWidth < 768);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <>
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 z-50 flex flex-col gap-4"
          >
            {/* Phone Call */}
            <div className="relative group">
              <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-gray-900 text-white text-sm font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                Call a Store
              </div>
              <button
                onClick={() => setPicker('call')}
                data-testid="button-float-call"
                aria-label="Call Supervalue Pharmacy"
                className="w-14 h-14 bg-accent text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform relative z-10"
              >
                <Phone size={24} />
              </button>
            </div>

            {/* WhatsApp */}
            <div className="relative group">
              <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-gray-900 text-white text-sm font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                WhatsApp a Store
              </div>
              <button
                onClick={() => setPicker('whatsapp')}
                data-testid="button-float-whatsapp"
                aria-label="WhatsApp Supervalue Pharmacy"
                className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform relative z-10"
              >
                <SiWhatsapp size={26} />
                <div className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-50" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {picker && (
        <StorePickerSheet mode={picker} onClose={() => setPicker(null)} />
      )}
    </>
  );
}
