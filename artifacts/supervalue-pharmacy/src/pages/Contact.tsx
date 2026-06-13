import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, ChevronDown, ChevronLeft, ChevronRight, ExternalLink, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const CONTACT_EMAIL = 'supervaluepharmacypl@gmail.com';

const locations = [
  {
    id: 1,
    name: "Vikas Nagar",
    tag: "Main Branch",
    address: "Shop No 2/2A LGF, Sector 2, Vikas Nagar, Lucknow, UP 226021",
    mapUrl: "https://maps.app.goo.gl/vqhtumg4V3vXpR8u7",
    isMain: true,
  },
  {
    id: 2,
    name: "Narhi, Hazratganj",
    tag: "Central Lucknow",
    address: "41/14 Business Centre, Narhi, Hazratganj, Lucknow, UP 226001",
    mapUrl: "https://maps.app.goo.gl/d7NxnaFpXAA6syT57",
    isMain: false,
  },
  {
    id: 3,
    name: "Gokhale Marg",
    tag: "Central Lucknow",
    address: "6 Way Road, Wazir Hasan Road, Gokhale Marg, Lucknow, UP 226001",
    mapUrl: "https://maps.app.goo.gl/3jAC8rWkUmJ42Gc87",
    isMain: false,
  },
  {
    id: 4,
    name: "Mahanagar",
    tag: "Nishat Ganj",
    address: "Near Wineless Chauraha, Gole Market, Mahanagar, Lucknow, UP 226006",
    mapUrl: "https://maps.app.goo.gl/mJ5PuaAnLuAkm6rB6",
    isMain: false,
  },
  {
    id: 5,
    name: "Gomti Nagar",
    tag: "Vivek Khand",
    address: "3/22, near Brijwasi Bakery, Vivek Khand 3, Gomti Nagar, Lucknow, UP 226010",
    mapUrl: "https://maps.app.goo.gl/sHnNpWYpiNtC3qhZ6",
    isMain: false,
  },
  {
    id: 6,
    name: "Khurram Nagar",
    tag: "Picnic Spot Area",
    address: "Shop 16-17 Saba Complex, Near Police Chowki Picnic Spot, Khurram Nagar, Lucknow, UP 226022",
    mapUrl: "https://maps.app.goo.gl/5NgVzXzHZdvK3rJy7",
    isMain: false,
  },
];

const storePhotos = [
  { src: "/store1.jpg", caption: "Thousands of medicines — always in stock" },
  { src: "/store2.jpg", caption: "Supervalue Pharmacy Retail — organised, clean, professional" },
  { src: "/store3.jpg", caption: "Serving the community across Lucknow" },
];

function PhotoSlider() {
  const [current, setCurrent] = useState(0);
  const next = useCallback(() => setCurrent(c => (c + 1) % storePhotos.length), []);
  const prev = useCallback(() => setCurrent(c => (c - 1 + storePhotos.length) % storePhotos.length), []);
  useEffect(() => { const t = setInterval(next, 4000); return () => clearInterval(t); }, [next]);

  return (
    <div className="relative w-full rounded-2xl overflow-hidden shadow-md" style={{ height: 320 }}>
      <AnimatePresence mode="wait">
        <motion.img
          key={current}
          src={storePhotos[current].src}
          alt={storePhotos[current].caption}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
        <p className="text-white text-sm font-medium">{storePhotos[current].caption}</p>
      </div>
      <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow" aria-label="Previous">
        <ChevronLeft size={18} className="text-gray-800" />
      </button>
      <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow" aria-label="Next">
        <ChevronRight size={18} className="text-gray-800" />
      </button>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2">
        {storePhotos.map((_, i) => (
          <button key={i} onClick={() => setCurrent(i)} className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-white scale-125' : 'bg-white/50'}`} aria-label={`Slide ${i + 1}`} />
        ))}
      </div>
    </div>
  );
}

function LocationAccordion() {
  const [openId, setOpenId] = useState<number | null>(1);
  return (
    <div className="space-y-2">
      {locations.map(loc => (
        <div key={loc.id} className={`rounded-xl border transition-all overflow-hidden ${openId === loc.id ? 'border-accent shadow-sm' : 'border-gray-200'}`}>
          <button
            className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition-colors"
            onClick={() => setOpenId(openId === loc.id ? null : loc.id)}
          >
            <div className="flex items-center gap-3">
              <MapPin className={`w-4 h-4 shrink-0 ${openId === loc.id ? 'text-accent' : 'text-gray-400'}`} />
              <div>
                <span className="font-semibold text-gray-900 text-sm">{loc.name}</span>
                {loc.isMain && <span className="ml-2 text-xs bg-accent/10 text-accent font-bold px-2 py-0.5 rounded-full">Main</span>}
                <span className="ml-2 text-xs text-gray-400">{loc.tag}</span>
              </div>
            </div>
            <ChevronDown size={16} className={`text-gray-400 transition-transform duration-200 ${openId === loc.id ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence initial={false}>
            {openId === loc.id && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} style={{ overflow: 'hidden' }}>
                <div className="px-5 pb-5 pt-1 border-t border-gray-100">
                  <p className="text-sm text-gray-600 mb-3 leading-relaxed">{loc.address}</p>
                  <a href={loc.mapUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline">
                    <ExternalLink size={12} /> Open in Google Maps
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '+91 ', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          _subject: `Website Inquiry from ${formData.name}`,
          Name: formData.name,
          Phone: formData.phone,
          Email: formData.email || 'Not provided',
          Message: formData.message,
        }),
      });
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '+91 ', message: '' });
    } catch {
      toast({ title: "Submission failed", description: "Please try WhatsApp or call us directly.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-gray-50 py-20 px-6 border-b border-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4">
            Connect With Us
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-primary font-semibold">
            We don't just respond—we resolve with precision.
          </motion.p>
        </div>
      </section>

      {/* Photo Slider + Locations */}
      <section className="py-16 px-6 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            <div className="lg:w-1/2 w-full">
              <h2 className="text-2xl font-heading font-bold text-gray-900 mb-5">Our Stores</h2>
              <PhotoSlider />
            </div>
            <div className="lg:w-1/2 w-full">
              <h2 className="text-2xl font-heading font-bold text-gray-900 mb-5">Our Locations <span className="text-sm font-normal text-gray-400 ml-1">— Lucknow, UP</span></h2>
              <LocationAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16">

          {/* Contact Details */}
          <div className="lg:w-1/3 space-y-6">
            <h2 className="text-2xl font-heading font-bold text-gray-900">Get in Touch</h2>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">Call Us Directly</h4>
                  <a href="tel:+918726085555" className="text-gray-600 text-sm mt-1 hover:text-accent transition-colors block font-medium">+91 87260 85555</a>
                  <p className="text-xs text-gray-400 mt-0.5">Tap to call — number opens in your dialer</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <svg className="w-5 h-5 mt-0.5 shrink-0 text-[#25D366]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">WhatsApp Inquiry</h4>
                  <a href="https://wa.me/918726085555?text=Hi%2C%20I%27d%20like%20to%20enquire%20about%20medicines%20at%20Supervalue%20Pharmacy" target="_blank" rel="noreferrer" className="text-[#25D366] text-sm mt-1 hover:opacity-80 transition-opacity block font-medium">+91 87260 85555</a>
                  <p className="text-xs text-gray-400 mt-0.5">Tap to open WhatsApp chat</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">Email</h4>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-gray-600 text-sm mt-1 hover:text-accent transition-colors block">{CONTACT_EMAIL}</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">Operating Hours</h4>
                  <p className="text-gray-600 text-sm mt-1">Retail: 8 AM – 10 PM (All Days)<br />Supply Network: 24/7</p>
                </div>
              </div>
            </div>

            {/* Prescription Disclaimer */}
            <div className="mt-6 p-4 rounded-xl bg-amber-50 border border-amber-200 flex gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-amber-800">Prescription Medicines</p>
                <p className="text-xs text-amber-700 mt-1 leading-relaxed">
                  For medicines that require a valid doctor's prescription, please contact us directly via{' '}
                  <a href="https://wa.me/918726085555?text=Hi%2C%20I%20need%20a%20prescription%20medicine%20from%20Supervalue%20Pharmacy" target="_blank" rel="noreferrer" className="font-bold underline">WhatsApp</a>{' '}
                  or phone. We are legally required to verify prescriptions before dispensing such medicines.
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:w-2/3 bg-white p-8 md:p-12 rounded-2xl border border-gray-100 shadow-sm">
            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center h-full py-16 text-center space-y-4">
                <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-gray-900">Message Sent!</h3>
                <p className="text-gray-600 max-w-sm">Your inquiry has been received and sent to our team. We'll get back to you within 24 hours.</p>
                <button onClick={() => setSubmitted(false)} className="mt-4 text-sm text-accent underline">Send another message</button>
              </motion.div>
            ) : (
              <>
                <h2 className="text-2xl font-heading font-bold text-gray-900 mb-2">Send an Inquiry</h2>
                <p className="text-sm text-gray-500 mb-8">Your message is sent directly to our team at {CONTACT_EMAIL}</p>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Full Name</label>
                      <Input required placeholder="Your full name" className="w-full" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Email Address <span className="text-gray-400 font-normal">(Optional)</span></label>
                      <Input type="email" placeholder="you@example.com" className="w-full" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Phone Number</label>
                    <Input required type="tel" className="w-full" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Message / Requirement</label>
                    <Textarea required placeholder="Please detail your requirement..." className="w-full min-h-[150px]" value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} />
                  </div>

                  {/* Prescription notice above submit */}
                  <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-50 border border-amber-100">
                    <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-700">
                      <span className="font-semibold">Note:</span> If your requirement includes prescription medicines, please contact us via{' '}
                      <a href="https://wa.me/918726085555?text=Hi%2C%20I%20need%20a%20prescription%20medicine" target="_blank" rel="noreferrer" className="font-bold underline">WhatsApp</a>{' '}
                      or call, as a valid prescription must be verified before dispensing.
                    </p>
                  </div>

                  <Button type="submit" disabled={submitting} className="w-full md:w-auto px-8 bg-primary hover:bg-primary/90 text-white">
                    {submitting ? 'Sending...' : 'Submit Request'}
                  </Button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
