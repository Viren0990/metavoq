'use client';

import { erpFaqs } from '@/lib/content/erpHome';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = erpFaqs;

const FAQAccordion = ({ item, index }: { item: FAQItem; index: number }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="border-b border-gray-200 last:border-b-0"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-6 text-left group cursor-pointer"
        aria-expanded={isOpen}
      >
        <h3 className="text-base md:text-lg font-semibold text-[#16130F] group-hover:text-[#715522] transition-colors duration-300 pr-4">
          {item.question}
        </h3>
        <ChevronDown
          className={`w-5 h-5 text-[#715522] flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-400 ease-in-out ${isOpen ? 'max-h-96 pb-6' : 'max-h-0'}`}
      >
        <p className="text-[#665E52] text-sm md:text-base leading-relaxed pr-8">
          {item.answer}
        </p>
      </div>
    </motion.div>
  );
};

export default function FAQ() {
  return (
    <section className="w-full bg-[#ECE6DA] py-24 px-6 md:px-12 relative z-30">

      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 space-y-4"
        >
          <h2 className="text-[#715522] text-xs font-bold tracking-[0.3em] uppercase flex items-center justify-center space-x-4">
            <span className="w-8 h-[1px] bg-[#C6A87C]/50"></span>
            <span>Frequently Asked Questions</span>
            <span className="w-8 h-[1px] bg-[#C6A87C]/50"></span>
          </h2>
          <h3 className="text-3xl md:text-4xl font-serif text-[#16130F]">
            Everything About <span className="text-[#715522]">Metavoq ERP</span> Jewellery Software
          </h3>
          <p className="text-[#665E52] max-w-xl mx-auto text-base leading-relaxed">
            Have questions about Metavoq ERP jewellery software? Find your answers below.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="bg-[#F5F1E8] rounded-3xl border border-gray-100 shadow-sm px-6 md:px-10 divide-y divide-gray-100">
          {faqData.map((item, index) => (
            <FAQAccordion key={index} item={item} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mt-10"
        >
          <p className="text-[#665E52] text-sm">
            Still have questions?{' '}
            <a
              href="https://api.whatsapp.com/send?phone=919371123699&text=Hello%20Metavoq%2C%20I%20have%20a%20question."
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#715522] font-bold hover:underline"
            >
              Chat with us on WhatsApp
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
