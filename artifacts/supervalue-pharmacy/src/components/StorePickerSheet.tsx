import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, ChevronRight, MessageCircle, ChevronLeft } from 'lucide-react';
import { stores, Store } from '@/data/stores';

type Mode = 'whatsapp' | 'call';
type Step = 'store' | 'number';

interface Props {
  mode: Mode;
  onClose: () => void;
}

const WA_PREFILL = encodeURIComponent("Hi, I'd like to enquire about medicines at Supervalue Pharmacy");

export default function StorePickerSheet({ mode, onClose }: Props) {
  const [step, setStep] = useState<Step>('store');
  const [selected, setSelected] = useState<Store | null>(null);

  const handleStoreClick = (store: Store) => {
    if (mode === 'whatsapp') {
      window.open(`https://wa.me/${store.whatsapp}?text=${WA_PREFILL}`, '_blank');
      onClose();
    } else {
      setSelected(store);
      setStep('number');
    }
  };

  const handleNumberClick = (tel: string) => {
    window.location.href = `tel:${tel.replace(/[^+\d]/g, '')}`;
    onClose();
  };

  return (
    <AnimatePresence>
      {/* Backdrop */}
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Sheet */}
      <motion.div
        key="sheet"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 28, stiffness: 300 }}
        className="fixed bottom-0 left-0 right-0 z-[70] bg-white dark:bg-gray-900 rounded-t-3xl shadow-2xl max-h-[85vh] flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1 shrink-0">
          <div className="w-10 h-1 bg-gray-200 dark:bg-gray-700 rounded-full" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100 dark:border-gray-800 shrink-0">
          <div className="flex items-center gap-2">
            {step === 'number' && (
              <button
                onClick={() => { setStep('store'); setSelected(null); }}
                className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors mr-1"
                aria-label="Back"
              >
                <ChevronLeft size={20} className="text-gray-600 dark:text-gray-300" />
              </button>
            )}
            {mode === 'whatsapp'
              ? <MessageCircle size={20} className="text-[#25D366]" />
              : <Phone size={20} className="text-accent" />
            }
            <div>
              <p className="font-semibold text-gray-900 dark:text-white text-sm">
                {mode === 'whatsapp'
                  ? 'Choose a store to WhatsApp'
                  : step === 'store'
                    ? 'Choose a store to call'
                    : `Call ${selected?.short}`
                }
              </p>
              {step === 'store' && (
                <p className="text-xs text-gray-400">Tap a store — opens your {mode === 'whatsapp' ? 'WhatsApp' : 'phone'} app</p>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="Close"
          >
            <X size={18} className="text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto flex-1 py-2">
          {step === 'store' && (
            <ul>
              {stores.map(store => (
                <li key={store.id}>
                  <button
                    onClick={() => handleStoreClick(store)}
                    className="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left active:bg-gray-100 dark:active:bg-gray-700"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-gray-900 dark:text-white text-sm">{store.short}</span>
                        {store.isMain && (
                          <span className="text-xs bg-accent/10 text-accent font-bold px-2 py-0.5 rounded-full">Main</span>
                        )}
                        <span className="text-xs text-gray-400">{store.tag}</span>
                      </div>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                        {mode === 'whatsapp' ? store.phone : store.phone}
                        {mode === 'call' && store.landline ? ` / ${store.landline}` : ''}
                      </p>
                    </div>
                    <ChevronRight size={16} className="text-gray-300 shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          )}

          {step === 'number' && selected && (
            <div className="px-4 py-2 space-y-3">
              <div className="text-xs text-gray-400 uppercase tracking-wider px-1 mb-4">
                Choose a number to dial
              </div>

              {/* Mobile / Store number */}
              <button
                onClick={() => handleNumberClick(selected.phone)}
                className="w-full flex items-center gap-4 p-4 rounded-xl border border-gray-100 dark:border-gray-800 hover:border-accent hover:bg-accent/5 transition-all active:scale-98 text-left"
              >
                <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-accent" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Store / Mobile</p>
                  <p className="font-bold text-gray-900 dark:text-white">{selected.phone}</p>
                  <p className="text-xs text-gray-400 mt-0.5">Tap to dial</p>
                </div>
              </button>

              {/* Landline */}
              {selected.landline && (
                <button
                  onClick={() => handleNumberClick(selected.landline!)}
                  className="w-full flex items-center gap-4 p-4 rounded-xl border border-gray-100 dark:border-gray-800 hover:border-primary hover:bg-primary/5 transition-all active:scale-98 text-left"
                >
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium">Landline</p>
                    <p className="font-bold text-gray-900 dark:text-white">{selected.landline}</p>
                    <p className="text-xs text-gray-400 mt-0.5">Tap to dial</p>
                  </div>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Safe area spacer for iOS */}
        <div className="h-safe-bottom shrink-0 pb-6" />
      </motion.div>
    </AnimatePresence>
  );
}
