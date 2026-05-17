import React from 'react';
import { motion } from 'framer-motion';
import { Database, Network, Cpu, BarChart3, LineChart, Lock } from 'lucide-react';

export default function Technology() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-primary text-white py-24 px-6 relative overflow-hidden">
        {/* Abstract Data Background */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-heading font-bold mb-6"
          >
            Built on Data. <br />
            <span className="text-accent">Driven by Precision.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed"
          >
            We deploy intelligent algorithms and enterprise-grade inventory systems to maintain perfect operational equilibrium.
          </motion.p>
        </div>
      </section>

      {/* Metrics Bar */}
      <section className="bg-[#07263b] text-white py-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/10 text-center">
          <div>
            <div className="text-4xl font-bold text-accent mb-2">99.9%</div>
            <div className="text-sm text-gray-400 font-medium">Inventory Accuracy</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-accent mb-2">35k+</div>
            <div className="text-sm text-gray-400 font-medium">SKUs Tracked Live</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-accent mb-2">&lt;24h</div>
            <div className="text-sm text-gray-400 font-medium">Restock Cycle</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-accent mb-2">Zero</div>
            <div className="text-sm text-gray-400 font-medium">Counterfeit Risk</div>
          </div>
        </div>
      </section>

      {/* Deep Dive */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900">Intelligent Inventory Management</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Our shelves are not stocked by guesswork. We utilize advanced predictive models that analyze historical data, seasonal trends, and local health patterns to optimize inventory levels in real-time.
            </p>
            <ul className="space-y-4">
              {[
                "Automated FEFO (First Expire, First Out) enforcement",
                "Dynamic safety stock calculations",
                "Real-time integration with distribution nodes"
              ].map((item, i) => (
                <li key={i} className="flex items-center text-gray-700 font-medium">
                  <CheckCircle className="w-5 h-5 text-accent mr-3" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100 shadow-inner">
            <div className="flex flex-col space-y-4">
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex items-center justify-between">
                <span className="font-semibold text-gray-700">Stock Level</span>
                <div className="flex gap-1">
                  <div className="w-2 h-8 bg-accent rounded-sm"></div>
                  <div className="w-2 h-8 bg-accent rounded-sm"></div>
                  <div className="w-2 h-8 bg-accent rounded-sm"></div>
                  <div className="w-2 h-8 bg-accent rounded-sm"></div>
                  <div className="w-2 h-8 bg-gray-200 rounded-sm"></div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex items-center justify-between">
                <span className="font-semibold text-gray-700">Demand Forecast</span>
                <LineChart className="text-primary w-8 h-8" />
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex items-center justify-between">
                <span className="font-semibold text-gray-700">Auto-Replenishment</span>
                <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full">ACTIVE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Features */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-bold text-gray-900">System Architecture</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Database, title: "Centralized Data Hub", desc: "Single source of truth for all inventory, pricing, and expiry data across the network." },
              { icon: Cpu, title: "Smart Procurement Logic", desc: "Algorithms that trigger purchase orders directly to manufacturers exactly when needed." },
              { icon: Lock, title: "Traceability Protocol", desc: "End-to-end digital tracking from the pharmaceutical factory to the retail shelf." }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-xl border border-gray-100">
                <item.icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

const CheckCircle = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);
