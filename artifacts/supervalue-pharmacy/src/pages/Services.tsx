import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, Pill, BriefcaseMedical, ActivitySquare, Beaker, Building2, ArrowRight } from 'lucide-react';
import { Link } from 'wouter';

const services = [
  {
    icon: Stethoscope,
    title: "Precision Medicine Dispensing",
    description: "Multi-layered verification protocols ensure exact dosage, proper form, and correct medication matching for every prescription we fill."
  },
  {
    icon: Pill,
    title: "Direct Sourced Medicines",
    description: "Medications procured exclusively from authorized manufacturers and primary distributors, guaranteeing 100% authenticity and efficacy."
  },
  {
    icon: BriefcaseMedical,
    title: "Chronic Care Continuity",
    description: "Automated refill tracking and proactive stock management to ensure patients with long-term conditions never face an interrupted supply."
  },
  {
    icon: ActivitySquare,
    title: "Intelligent Stock Management",
    description: "Algorithmic forecasting models predict local healthcare demands, keeping essential and seasonal medicines perpetually in stock."
  },
  {
    icon: Beaker,
    title: "Special Procurement",
    description: "Rapid, targeted sourcing protocols for rare, high-value, or highly specialized pharmaceuticals not typically held in standard inventory."
  },
  {
    icon: Building2,
    title: "Institutional Supply",
    description: "Bulk fulfillment operations structured to support local clinics, nursing homes, and small healthcare facilities with reliable inventory."
  }
];

export default function Services() {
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
            Services Engineered for Reliability
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-600 leading-relaxed"
          >
            Comprehensive healthcare delivery powered by a robust distribution backbone.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-lg hover:border-primary/20 transition-all"
            >
              <div className="w-14 h-14 bg-primary/5 text-primary rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <service.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
              <Link href="/contact" className="inline-flex items-center text-sm font-semibold text-primary group-hover:text-accent transition-colors">
                Inquire about this service <ArrowRight size={16} className="ml-1" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-white py-20 px-6">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <h2 className="text-3xl font-heading font-bold mb-6">Require Specialized Healthcare Supply?</h2>
          <p className="text-primary-foreground/80 mb-8 max-w-2xl">
            Our distribution network is equipped to handle complex requirements and high-volume institutional needs.
          </p>
          <Link href="/contact" className="bg-accent hover:bg-accent/90 text-white px-8 py-4 rounded-lg font-semibold transition-all">
            Contact Our Procurement Team
          </Link>
        </div>
      </section>
    </div>
  );
}
