import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Truck, Anchor, Handshake, Link as LinkIcon, Building } from 'lucide-react';

export default function SupplyNetwork() {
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
            The Distribution Advantage
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 leading-relaxed"
          >
            Supervalue Pharmacy is powered by Supervalue Pharmacy Pvt. Ltd.—a robust distribution entity that redefines the pharmaceutical supply chain.
          </motion.p>
        </div>
      </section>

      {/* Why it Matters */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-heading font-bold text-gray-900 mb-6">Direct Pharma Partnerships</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Traditional retail pharmacies rely on layers of middlemen, wholesalers, and sub-distributors. This fragmented approach increases costs, raises the risk of counterfeits, and leads to unpredictable stockouts.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We eliminate the intermediaries. Through our distribution arm, we establish direct procurement lines with top national and international pharmaceutical companies.
            </p>
          </div>
          <div className="md:w-1/2 bg-primary text-white p-10 rounded-2xl">
            <h3 className="text-2xl font-bold mb-8">End-to-End Control</h3>
            <div className="space-y-6">
              {[
                { icon: Handshake, title: "Manufacturer Alignment" },
                { icon: Truck, title: "Secure Logistics" },
                { icon: Building, title: "Central Warehousing" },
                { icon: LinkIcon, title: "Retail Integration" }
              ].map((item, i) => (
                <div key={i} className="flex items-center">
                  <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center mr-4">
                    <item.icon className="w-6 h-6 text-accent" />
                  </div>
                  <span className="font-semibold text-lg">{item.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-24 px-6 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-heading font-bold text-gray-900 mb-16">Why Direct Sourcing Matters</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe size={24} />
              </div>
              <h3 className="font-bold text-xl mb-2">Authenticity Guaranteed</h3>
              <p className="text-gray-600 text-sm">Every batch is tracked directly from the factory floor, ensuring zero exposure to grey markets.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-blue-50 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Anchor size={24} />
              </div>
              <h3 className="font-bold text-xl mb-2">Unmatched Availability</h3>
              <p className="text-gray-600 text-sm">Direct supply lines mean we are often immune to local market shortages and distribution bottlenecks.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-teal-50 text-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck size={24} />
              </div>
              <h3 className="font-bold text-xl mb-2">Cold Chain Integrity</h3>
              <p className="text-gray-600 text-sm">Strict temperature controls are maintained without interruption from manufacturer to retail.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
