import React from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Building2, Truck, Store, User, ShieldCheck, Box, ActivitySquare, BadgeCheck, Stethoscope, Microscope, Beaker, BriefcaseMedical, ChevronRight } from 'lucide-react';

const AnimatedSupplyChain = () => {
  return (
    <div className="w-full h-full min-h-[300px] relative flex items-center justify-center p-8 bg-gradient-to-br from-white to-blue-50/50 rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="flex flex-col md:flex-row items-center justify-between w-full h-full relative z-10 space-y-8 md:space-y-0">
        
        {/* Step 1 */}
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white shadow-lg z-20">
            <Building2 size={28} />
          </div>
          <span className="mt-4 font-semibold text-sm text-gray-800">Manufacturer</span>
        </div>

        {/* Step 2 */}
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white shadow-lg z-20">
            <Truck size={28} />
          </div>
          <span className="mt-4 font-semibold text-sm text-gray-800">Distribution</span>
        </div>

        {/* Step 3 */}
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white shadow-lg z-20">
            <Store size={28} />
          </div>
          <span className="mt-4 font-semibold text-sm text-gray-800">Pharmacy</span>
        </div>

        {/* Step 4 */}
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-white shadow-lg z-20">
            <User size={28} />
          </div>
          <span className="mt-4 font-semibold text-sm text-gray-800">Customer</span>
        </div>
        
        {/* Connecting Lines & Dots SVG */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none hidden md:block" style={{ zIndex: 10 }}>
          <path d="M 120 150 L 300 150 L 480 150 L 660 150" fill="none" stroke="#E5E7EB" strokeWidth="3" />
          
          <circle r="4" fill="#1CA7A6">
            <animateMotion dur="3s" repeatCount="indefinite" path="M 120 150 L 300 150 L 480 150 L 660 150" />
          </circle>
          <circle r="4" fill="#1CA7A6">
            <animateMotion dur="3s" begin="1s" repeatCount="indefinite" path="M 120 150 L 300 150 L 480 150 L 660 150" />
          </circle>
          <circle r="4" fill="#1CA7A6">
            <animateMotion dur="3s" begin="2s" repeatCount="indefinite" path="M 120 150 L 300 150 L 480 150 L 660 150" />
          </circle>
        </svg>

      </div>
    </div>
  );
};

export default function Home() {
  return (
    <div className="w-full">
      {/* 2. Hero Section */}
      <section className="py-20 md:py-32 px-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-[60%] space-y-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-heading font-bold text-gray-900 leading-tight"
          >
            Engineered for Availability. <br />
            <span className="text-primary">Built on Trust.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 max-w-xl leading-relaxed"
          >
            Supervalue Pharmacy integrates intelligent retail systems with a strong distribution backbone—ensuring uninterrupted access to authentic medicines.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-4"
          >
            <Link href="/order" className="bg-primary text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary/90 hover:-translate-y-1 transition-all">
              Order Medicines
            </Link>
            <button 
              onClick={() => document.getElementById('technology-section')?.scrollIntoView({ behavior: 'smooth' })} 
              className="border-2 border-primary text-primary px-8 py-4 rounded-lg font-semibold hover:bg-primary/5 hover:-translate-y-1 transition-all"
            >
              Explore Our System
            </button>
          </motion.div>
        </div>
        <div className="md:w-[40%] w-full h-[400px]">
          <AnimatedSupplyChain />
        </div>
      </section>

      {/* 3. Trust Bar */}
      <section className="bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-gray-100">
          {[
            { icon: ShieldCheck, title: "Direct Pharma Sourcing" },
            { icon: Box, title: "35,000+ SKUs Managed" },
            { icon: ActivitySquare, title: "Intelligent Inventory" },
            { icon: BadgeCheck, title: "Assured Availability" }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center justify-center p-8 group hover:bg-gray-50/50 transition-colors cursor-pointer relative overflow-hidden">
              <item.icon className="w-10 h-10 text-primary mb-4 group-hover:text-accent transition-colors relative z-10" />
              <h3 className="font-semibold text-gray-900 text-center relative z-10">{item.title}</h3>
              <div className="absolute bottom-0 left-0 h-1 bg-accent w-0 group-hover:w-full transition-all duration-300"></div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Differentiator Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2 space-y-6">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900">Not Just a Pharmacy. <br />A Complete Supply System.</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Backed by our distribution arm, Supervalue Pharmacy Pvt. Ltd., we bypass traditional fragmented supply chains. By sourcing directly from leading pharmaceutical companies, we guarantee authenticity, optimize availability, and maintain strict quality control from the manufacturer's facility to your hands.
            </p>
          </div>
          <div className="md:w-1/2 w-full flex justify-center bg-gray-50 rounded-2xl p-12 relative overflow-hidden">
            <div className="flex flex-col items-center space-y-8 relative z-10">
              <div className="bg-white px-8 py-4 rounded-lg shadow-sm font-semibold text-primary border border-gray-100 z-20">Pharma Companies</div>
              <div className="w-px h-8 bg-gray-300"></div>
              <div className="bg-primary text-white px-8 py-4 rounded-lg shadow-md font-bold z-20">Supervalue Pharmacy Pvt. Ltd.</div>
              <div className="w-px h-8 bg-gray-300"></div>
              <div className="bg-white px-8 py-4 rounded-lg shadow-sm font-semibold text-primary border border-gray-100 z-20">Retail Pharmacy</div>
              <div className="w-px h-8 bg-gray-300"></div>
              <div className="bg-accent text-white px-8 py-4 rounded-lg shadow-sm font-semibold z-20">Customer</div>
            </div>
            {/* Background subtle flow line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-200 pointer-events-none" style={{ zIndex: 5 }} />
          </div>
        </div>
      </section>

      {/* 5. Technology Section */}
      <section id="technology-section" className="py-24 px-6 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgwek0yMCAyMGMwLTExLjA0Ni04Ljk1NC0yMC0yMC0yMHY0MGMxMS4wNDYgMCAyMC04Ljk1NCAyMC0yMHoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjAyNSIvPjwvc3ZnPg==')] opacity-20"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Powered by Intelligent Systems</h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">Data-driven operations that anticipate needs and eliminate stockouts.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Demand Prediction", desc: "Algorithmic forecasting of local medicine requirements.", icon: ActivitySquare },
              { title: "Smart Procurement", desc: "Automated direct ordering based on real-time stock levels.", icon: Box },
              { title: "Expiry Optimization", desc: "Strict FEFO (First Expire First Out) protocol management.", icon: ShieldCheck },
              { title: "Stock Intelligence", desc: "Live visibility across our entire distribution network.", icon: Microscope }
            ].map((item, i) => (
              <div key={i} className="bg-white/5 border border-white/10 backdrop-blur-sm p-8 rounded-xl hover:bg-white/10 transition-colors group cursor-pointer">
                <item.icon className="w-10 h-10 text-accent mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-primary-foreground/70 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Services Section */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">Comprehensive Healthcare Delivery</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { icon: Stethoscope, title: "Precision Dispensing", desc: "Accurate, verification-led dispensing of prescription medications." },
              { icon: BriefcaseMedical, title: "Chronic Care Support", desc: "Uninterrupted supply cycles for long-term health management." },
              { icon: Beaker, title: "Special Medicine Procurement", desc: "Rapid sourcing for rare or highly specialized pharmaceutical needs." },
              { icon: Building2, title: "Institutional Supply", desc: "Bulk fulfillment for local clinics and healthcare facilities." }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex gap-6 hover:shadow-md transition-shadow">
                <div className="w-14 h-14 bg-primary/5 rounded-xl flex items-center justify-center shrink-0">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <div className="flex flex-col">
                  <h3 className="font-semibold text-xl text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 mb-4 flex-grow">{item.desc}</p>
                  <Link href="/services" className="text-accent font-semibold text-sm hover:underline mt-auto inline-flex items-center">
                    Learn More &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Supply Network Authority Section */}
      <section className="py-24 px-6 text-center max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-6">Backed by a Strong Distribution Network</h2>
        <p className="text-lg text-gray-600 mb-10 leading-relaxed">
          Through Supervalue Pharmacy Pvt. Ltd., we maintain direct partnerships with leading national and global pharmaceutical manufacturers. This institutional strength allows us to provide unmatched reliability at the retail level.
        </p>
        <Link href="/supply-network" className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary/90 transition-colors shadow-sm">
          Explore Supply Network <ChevronRight size={20} />
        </Link>
      </section>

      {/* 8. Final Trust Statement */}
      <section className="py-24 px-6 border-t border-gray-200">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-16 h-1 bg-accent mx-auto mb-10"></div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-gray-900 leading-tight">
            From Source to Shelf— <br/>
            <span className="text-primary">Engineered for Reliability.</span>
          </h2>
        </div>
      </section>
    </div>
  );
}
