import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Target, Users, Zap, CheckCircle2 } from 'lucide-react';

export default function About() {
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
            Engineered for Health
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed"
          >
            Supervalue Pharmacy is a modern, integrated pharmacy ecosystem designed to deliver precision, availability, and trust at every touchpoint.
          </motion.p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="md:w-1/2 space-y-6">
            <h2 className="text-3xl font-heading font-bold text-gray-900">Who We Are</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              We are not just a local chemist. Supervalue Pharmacy operates at the intersection of retail convenience and institutional distribution. Backed by Supervalue Pharmacy Pvt. Ltd., we possess end-to-end control over our supply chain, ensuring that every medicine you receive is authentic, properly handled, and immediately available.
            </p>
          </div>
          <div className="md:w-1/2 grid grid-cols-2 gap-6">
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100 flex flex-col items-center text-center">
              <span className="text-4xl font-bold text-primary mb-2">10+</span>
              <span className="text-sm font-medium text-gray-600">Years Experience</span>
            </div>
            <div className="bg-gray-50 p-8 rounded-xl border border-gray-100 flex flex-col items-center text-center mt-8">
              <span className="text-4xl font-bold text-primary mb-2">1M+</span>
              <span className="text-sm font-medium text-gray-600">Patients Served</span>
            </div>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">What Sets Us Apart</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">The differentiators that make us the most reliable healthcare partner.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "Direct Sourcing", desc: "Procuring directly from leading manufacturers to eliminate counterfeits." },
              { icon: Zap, title: "Intelligent Systems", desc: "Data-driven inventory forecasting that prevents stockouts." },
              { icon: Users, title: "Expert Care", desc: "Highly trained pharmacists managing every prescription." },
              { icon: Target, title: "Precision", desc: "Rigorous quality checks before any medication is dispensed." }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <item.icon className="w-10 h-10 text-accent mb-6" />
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-heading font-bold text-gray-900">Our Approach</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-12">
          {[
            { title: "Transparency", text: "Clear origin tracing for every product." },
            { title: "Efficiency", text: "Optimized stock flow utilizing FEFO methodology." },
            { title: "Accessibility", text: "Ensuring life-saving drugs are always within reach." }
          ].map((pillar, i) => (
            <div key={i} className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 bg-primary/5 text-primary rounded-full flex items-center justify-center">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="text-xl font-bold">{pillar.title}</h3>
              <p className="text-gray-600">{pillar.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
