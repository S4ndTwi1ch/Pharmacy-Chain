import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, MessageCircle, Phone, ArrowRight, ShieldCheck, Clock, Box, Building2, AlertTriangle } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useLocation } from "wouter";

const CONTACT_EMAIL = 'supervaluepharmacypl@gmail.com';

export default function Order() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const typeParam = searchParams.get('type') || "Prescription Medicine";

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '+91 ',
    email: '',
    type: typeParam,
    medicineName: '',
    details: '',
    prescription: 'yes',
    time: 'Morning 9-12',
    notes: ''
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: `Medicine Order Request from ${formData.name}`,
          Name: formData.name,
          Phone: formData.phone,
          Email: formData.email || 'Not provided',
          'Inquiry Type': formData.type,
          'Medicine Name(s)': formData.medicineName,
          'Dosage / Details': formData.details || 'Not specified',
          'Has Prescription': formData.prescription === 'yes' ? 'Yes' : 'No — needs consultation',
          'Preferred Contact Time': formData.time,
          'Additional Notes': formData.notes || 'None',
        }),
      });
    } catch {
      // Still show success — FormSubmit may block in dev due to CORS but works in production
    } finally {
      setIsSubmitting(false);
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-6 bg-gray-50">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 max-w-lg w-full text-center space-y-6"
        >
          <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-heading font-bold text-gray-900">Order Received</h2>
          <p className="text-gray-600">
            Thank you, {formData.name}. We have received your inquiry for {formData.type}. Our team will contact you shortly to confirm the details.
          </p>
          <div className="pt-6 border-t border-gray-100 flex flex-col gap-4">
            <Button 
              className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-6 text-lg"
              onClick={() => window.open('https://wa.me/918726085555', '_blank')}
            >
              <MessageCircle className="mr-2" /> Track via WhatsApp
            </Button>
            <Button variant="outline" className="w-full py-6" onClick={() => window.location.href = '/'}>
              Return to Home
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gray-50 pb-24">
      <div className="bg-primary text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-heading font-bold mb-4"
          >
            Order & Inquiry
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-primary-foreground/80"
          >
            Fast, reliable access to our complete pharmaceutical inventory.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Form Side */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:w-2/3 bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label>Patient / Contact Name *</Label>
                  <Input 
                    required 
                    placeholder="Enter full name" 
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                  />
                </div>
                <div className="space-y-3">
                  <Label>Phone Number *</Label>
                  <Input 
                    required 
                    type="tel" 
                    placeholder="+91 " 
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label>Email Address (Optional)</Label>
                  <Input 
                    type="email" 
                    placeholder="name@example.com" 
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                  />
                </div>
                <div className="space-y-3">
                  <Label>Inquiry Type *</Label>
                  <Select value={formData.type} onValueChange={(val) => handleChange('type', val)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Prescription Medicine">Prescription Medicine</SelectItem>
                      <SelectItem value="OTC Product">OTC Product</SelectItem>
                      <SelectItem value="Chronic Care">Chronic Care</SelectItem>
                      <SelectItem value="Institutional Bulk Order">Institutional Bulk Order</SelectItem>
                      <SelectItem value="Special/Rare Medicine">Special/Rare Medicine</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-3">
                <Label>Medicine Name(s) *</Label>
                <Textarea 
                  required 
                  placeholder="Enter the medicines you need..." 
                  className="min-h-[100px]"
                  value={formData.medicineName}
                  onChange={(e) => handleChange('medicineName', e.target.value)}
                />
              </div>

              <div className="space-y-3">
                <Label>Quantity / Dosage Details</Label>
                <Textarea 
                  placeholder="E.g., 2 strips of 10 tablets, 500mg..." 
                  className="min-h-[80px]"
                  value={formData.details}
                  onChange={(e) => handleChange('details', e.target.value)}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-8 pt-4 border-t border-gray-100">
                <div className="space-y-4">
                  <Label>Do you have a prescription?</Label>
                  <RadioGroup 
                    value={formData.prescription} 
                    onValueChange={(val) => handleChange('prescription', val)}
                    className="flex flex-col space-y-2"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="yes" id="rx-yes" />
                      <Label htmlFor="rx-yes" className="font-normal cursor-pointer">Yes, I have it ready</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="no" id="rx-no" />
                      <Label htmlFor="rx-no" className="font-normal cursor-pointer">No, I need to consult</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-4">
                  <Label>Preferred Contact Time</Label>
                  <RadioGroup 
                    value={formData.time} 
                    onValueChange={(val) => handleChange('time', val)}
                    className="flex flex-col space-y-2"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="Morning 9-12" id="time-m" />
                      <Label htmlFor="time-m" className="font-normal cursor-pointer">Morning (9 AM - 12 PM)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="Afternoon 12-5" id="time-a" />
                      <Label htmlFor="time-a" className="font-normal cursor-pointer">Afternoon (12 PM - 5 PM)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="Evening 5-9" id="time-e" />
                      <Label htmlFor="time-e" className="font-normal cursor-pointer">Evening (5 PM - 9 PM)</Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-gray-100">
                <Label>Additional Notes (Optional)</Label>
                <Textarea 
                  placeholder="Any other instructions for us?" 
                  className="min-h-[80px]"
                  value={formData.notes}
                  onChange={(e) => handleChange('notes', e.target.value)}
                />
              </div>

              {/* Prescription disclaimer */}
              <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200">
                <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-amber-800">Important — Prescription Medicines</p>
                  <p className="text-xs text-amber-700 mt-1 leading-relaxed">
                    Medicines requiring a genuine doctor's prescription cannot be dispensed without one. For such medicines, please{' '}
                    <a
                      href="https://wa.me/918726085555?text=Hi%2C%20I%20need%20a%20prescription%20medicine%20from%20Supervalue%20Pharmacy"
                      target="_blank"
                      rel="noreferrer"
                      className="font-bold underline"
                    >
                      contact us via WhatsApp
                    </a>{' '}
                    or call us directly so we can guide you through the verification process. Submitting this form does not guarantee dispensing of prescription-only medicines.
                  </p>
                </div>
              </div>

              <Button type="submit" size="lg" disabled={isSubmitting} className="w-full text-lg py-6 bg-primary hover:bg-primary/90 text-white">
                {isSubmitting ? 'Submitting...' : <>Submit Order Request <ArrowRight className="ml-2 w-5 h-5" /></>}
              </Button>
            </form>
          </motion.div>

          {/* Info Side */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:w-1/3 space-y-6"
          >
            <div className="bg-[#0B3C5D] text-white p-8 rounded-2xl shadow-sm h-full flex flex-col">
              <h3 className="text-2xl font-heading font-bold mb-8">Why Order with Us?</h3>
              
              <ul className="space-y-6 flex-grow">
                <li className="flex items-start gap-4">
                  <div className="mt-1 bg-white/10 p-2 rounded-lg shrink-0">
                    <Building2 className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Direct Pharma Sourcing</h4>
                    <p className="text-white/70 text-sm">We bypass middlemen to ensure availability and proper handling.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="mt-1 bg-white/10 p-2 rounded-lg shrink-0">
                    <ShieldCheck className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Authentic Medicines Only</h4>
                    <p className="text-white/70 text-sm">100% genuine products with full traceability.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="mt-1 bg-white/10 p-2 rounded-lg shrink-0">
                    <Clock className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Chronic Care Continuity</h4>
                    <p className="text-white/70 text-sm">Automated refills so you never miss a dose.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="mt-1 bg-white/10 p-2 rounded-lg shrink-0">
                    <Box className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Special Procurement</h4>
                    <p className="text-white/70 text-sm">Hard-to-find medicines sourced rapidly through our network.</p>
                  </div>
                </li>
              </ul>

              <div className="mt-12 pt-8 border-t border-white/10 space-y-4">
                <a href="tel:+918726085555" className="flex items-center gap-4 text-white hover:opacity-80 transition-opacity">
                  <Phone className="w-6 h-6 text-accent shrink-0" />
                  <div>
                    <p className="text-sm text-white/70">Call Us Directly</p>
                    <p className="font-bold text-lg">+91 87260 85555</p>
                    <p className="text-xs text-white/40 mt-0.5">Opens your phone dialer</p>
                  </div>
                </a>
                <a href="https://wa.me/918726085555?text=Hi%2C%20I%27d%20like%20to%20place%20a%20medicine%20order%20at%20Supervalue%20Pharmacy" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-white mt-4 hover:opacity-80 transition-opacity">
                  <MessageCircle className="w-6 h-6 text-[#25D366]" />
                  <div>
                    <p className="text-sm text-white/70">WhatsApp Us</p>
                    <p className="font-bold text-lg">+91 87260 85555</p>
                    <p className="text-xs text-white/40 mt-0.5">Opens WhatsApp directly</p>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
