import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Message Received", description: "Our team will contact you within 24 hours." });
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-gray-50 py-24 px-6 border-b border-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6"
          >
            Connect With Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-primary font-semibold"
          >
            We don't just respond—we resolve with precision.
          </motion.p>
        </div>
      </section>

      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Contact Info */}
          <div className="lg:w-1/3 space-y-8">
            <h2 className="text-2xl font-heading font-bold text-gray-900">Institutional Contact</h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-accent mt-1 mr-4 shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Headquarters</h4>
                  <p className="text-gray-600 text-sm mt-1">Supervalue Pharmacy Pvt. Ltd.<br />Business District, Sector 4<br />Metropolis Center</p>
                </div>
              </div>
              <div className="flex items-start">
                <Phone className="w-6 h-6 text-accent mt-1 mr-4 shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Phone</h4>
                  <a href="tel:+918726085555" className="text-gray-600 text-sm mt-1 hover:text-accent transition-colors">+91 87260 85555</a>
                </div>
              </div>
              <div className="flex items-start">
                <Mail className="w-6 h-6 text-accent mt-1 mr-4 shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Email</h4>
                  <p className="text-gray-600 text-sm mt-1">procurement@supervalue.com</p>
                </div>
              </div>
              <div className="flex items-start">
                <Clock className="w-6 h-6 text-accent mt-1 mr-4 shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-900">Operating Hours</h4>
                  <p className="text-gray-600 text-sm mt-1">24/7 Supply Network<br />Retail: 8 AM - 10 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:w-2/3 bg-white p-8 md:p-12 rounded-2xl border border-gray-100 shadow-sm">
            <h2 className="text-2xl font-heading font-bold text-gray-900 mb-8">Send an Inquiry</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Full Name</label>
                  <Input required placeholder="John Doe" className="w-full" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Email Address</label>
                  <Input required type="email" placeholder="john@company.com" className="w-full" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Phone Number</label>
                <Input required type="tel" placeholder="+1 (555) 000-0000" className="w-full" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Message / Requirement</label>
                <Textarea required placeholder="Please detail your institutional or personal requirement..." className="w-full min-h-[150px]" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} />
              </div>
              <Button type="submit" className="w-full md:w-auto px-8 bg-primary hover:bg-primary/90 text-white">
                Submit Request
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
