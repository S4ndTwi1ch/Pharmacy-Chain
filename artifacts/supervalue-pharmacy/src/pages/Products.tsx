import React from 'react';
import { motion } from 'framer-motion';
import { HeartPulse, TestTube, Cross, Activity, Bandage, ShieldAlert } from 'lucide-react';
import { Link } from 'wouter';

const categories = [
  {
    icon: Cross,
    title: "Prescription Medicines",
    desc: "Complete spectrum of Rx medications across all therapeutic segments, sourced directly from manufacturers."
  },
  {
    icon: Activity,
    title: "Chronic Care",
    desc: "Dedicated supply chains for diabetes, hypertension, cardiac, and respiratory long-term medications."
  },
  {
    icon: Bandage,
    title: "OTC Products",
    desc: "Over-the-counter remedies, pain management, first aid, and daily healthcare necessities."
  },
  {
    icon: HeartPulse,
    title: "Health & Wellness",
    desc: "Premium vitamins, nutritional supplements, immunity boosters, and specialized dietary products."
  },
  {
    icon: TestTube,
    title: "Medical Essentials",
    desc: "Diagnostics kits, monitoring devices, surgical disposables, and personal protective equipment."
  }
];

export default function Products() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-primary text-white py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-heading font-bold mb-6"
          >
            Comprehensive Inventory
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed"
          >
            Managing over 35,000 SKUs with engineered precision.
          </motion.p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <div key={i} className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
              <div className="w-12 h-12 bg-primary/5 text-primary rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <cat.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{cat.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">{cat.desc}</p>
              <Link href={`/order?type=${encodeURIComponent(cat.title)}`} className="inline-flex items-center justify-center text-sm font-semibold bg-accent text-white px-4 py-2 rounded-md hover:bg-accent/90 transition-colors">
                Inquire
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="py-24 px-6 bg-gray-50 border-t border-gray-100">
        <div className="max-w-5xl mx-auto text-center">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
            <ShieldAlert className="w-8 h-8 text-accent" />
          </div>
          <h2 className="text-3xl font-heading font-bold text-gray-900 mb-6">Quality Assurance Protocol</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-10 max-w-3xl mx-auto">
            Our products undergo rigorous digital and physical verification. We guarantee that every item on our shelves conforms to strict pharmacological standards. By utilizing intelligent expiry optimization (FEFO), we ensure maximum efficacy for every dispensed medicine.
          </p>
          <Link href="/contact" className="inline-block bg-primary text-white font-semibold px-8 py-4 rounded-lg hover:bg-primary/90 transition-colors">
            Request Specific Medication
          </Link>
        </div>
      </section>
    </div>
  );
}
