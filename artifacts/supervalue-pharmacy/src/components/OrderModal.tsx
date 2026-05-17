import { useState, createContext, useContext, useCallback } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { CheckCircle2 } from "lucide-react";

interface OrderModalContextType {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

const OrderModalContext = createContext<OrderModalContextType>({
  isOpen: false,
  open: () => {},
  close: () => {},
});

export function useOrderModal() {
  return useContext(OrderModalContext);
}

export function OrderModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  return (
    <OrderModalContext.Provider value={{ isOpen, open, close }}>
      {children}
      <OrderModalInner isOpen={isOpen} close={close} />
    </OrderModalContext.Provider>
  );
}

function OrderModalInner({ isOpen, close }: { isOpen: boolean; close: () => void }) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', medicine: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      close();
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', phone: '', medicine: '' });
      }, 500);
    }, 3000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && close()}>
      <DialogContent className="sm:max-w-md">
        {!isSubmitted ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl font-heading text-primary">Quick Inquiry</DialogTitle>
              <DialogDescription>
                Need something specific? Drop your details and we'll get back to you within 2 hours.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Name</Label>
                <Input required placeholder="Your name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input required type="tel" placeholder="+91 98765 43210" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Medicine Required</Label>
                <Input required placeholder="Medicine name or requirement" value={formData.medicine} onChange={e => setFormData({ ...formData, medicine: e.target.value })} />
              </div>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white mt-4">
                Submit Inquiry
              </Button>
            </form>
          </>
        ) : (
          <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 bg-green-50 text-green-500 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Request Received!</h3>
            <p className="text-gray-600">Our team will call you within 2 hours to confirm your requirement.</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
